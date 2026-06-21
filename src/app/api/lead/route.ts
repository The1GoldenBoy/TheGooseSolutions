// Endpoint de capture des demandes de demo.
// Pour brancher GoHighLevel (ou autre CRM/courriel) : definir LEAD_WEBHOOK_URL
// dans les variables d'environnement (URL de webhook entrant). Sans webhook,
// le serveur retourne une consigne de repli manuel au formulaire pour ne pas
// laisser croire qu'une demande a ete livree quand aucun canal n'est branche.

// Champs autorises et longueur max (en caracteres) acceptee cote serveur.
// Tout champ inconnu est ignore; tout champ trop long est tronque.
const FIELD_LIMITS: Record<string, number> = {
  prenom: 80,
  nom: 80,
  courriel: 160,
  telephone: 40,
  entreprise: 120,
  siteweb: 200,
  secteur: 80,
  objectif: 120,
  message: 2000
};

// Nom du champ pot-de-miel (rempli uniquement par les bots).
const HONEYPOT_FIELD = "hp_company";

// Validation courriel minimale : refuse les evidences invalides sans pretendre couvrir la RFC.
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

// Caracteres de controle a strip (tout sauf tab/LF/CR utiles dans un message).
const CONTROL_RE = new RegExp("[\\u0000-\\u0008\\u000B\\u000C\\u000E-\\u001F\\u007F]", "g");

// MVP anti-abus: limite en memoire par IP et par instance.
// Suffisant pour une premiere demo controlee; remplacer par KV/Redis avant trafic multi-instance.
const RATE_LIMIT_WINDOW_MS = 60_000;
const RATE_LIMIT_MAX_REQUESTS = 5;
const DEFAULT_FALLBACK_EMAIL = "thegoosesolutions@gmail.com";
const rateLimitBuckets = new Map<string, { count: number; resetAt: number }>();

function getClientIp(req: Request): string {
  const forwardedFor = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim();
  return (
    forwardedFor ||
    req.headers.get("cf-connecting-ip") ||
    req.headers.get("x-real-ip") ||
    "unknown"
  );
}

function checkRateLimit(ip: string, now = Date.now()) {
  for (const [key, bucket] of rateLimitBuckets.entries()) {
    if (bucket.resetAt <= now) rateLimitBuckets.delete(key);
  }

  const current = rateLimitBuckets.get(ip);
  if (!current || current.resetAt <= now) {
    const resetAt = now + RATE_LIMIT_WINDOW_MS;
    rateLimitBuckets.set(ip, { count: 1, resetAt });
    return { allowed: true, remaining: RATE_LIMIT_MAX_REQUESTS - 1, retryAfter: 0 };
  }

  if (current.count >= RATE_LIMIT_MAX_REQUESTS) {
    return {
      allowed: false,
      remaining: 0,
      retryAfter: Math.max(1, Math.ceil((current.resetAt - now) / 1000))
    };
  }

  current.count += 1;
  return {
    allowed: true,
    remaining: RATE_LIMIT_MAX_REQUESTS - current.count,
    retryAfter: 0
  };
}

function getEmailDomain(courriel: string): string {
  return courriel.split("@")[1]?.toLowerCase() || "unknown";
}

function leadLogSummary(lead: Record<string, unknown>) {
  return {
    source: lead.source,
    receivedAt: lead.receivedAt,
    courrielDomain: typeof lead.courriel === "string" ? getEmailDomain(lead.courriel) : "unknown",
    hasPhone: Boolean(lead.telephone),
    hasCompany: Boolean(lead.entreprise),
    secteur: lead.secteur || "unspecified",
    objectif: lead.objectif || "unspecified",
    messageLength: typeof lead.message === "string" ? lead.message.length : 0
  };
}

function cleanString(value: unknown, max: number): string {
  if (typeof value !== "string") return "";
  return value.replace(CONTROL_RE, "").trim().slice(0, max);
}

export async function POST(req: Request) {
  const clientIp = getClientIp(req);
  const rateLimit = checkRateLimit(clientIp);
  if (!rateLimit.allowed) {
    return Response.json(
      { ok: false, error: "rate_limited" },
      {
        status: 429,
        headers: {
          "retry-after": String(rateLimit.retryAfter),
          "x-ratelimit-limit": String(RATE_LIMIT_MAX_REQUESTS),
          "x-ratelimit-remaining": "0"
        }
      }
    );
  }

  let data: Record<string, unknown>;
  try {
    data = (await req.json()) as Record<string, unknown>;
  } catch {
    return Response.json({ ok: false, error: "invalid_json" }, { status: 400 });
  }

  if (!data || typeof data !== "object") {
    return Response.json({ ok: false, error: "invalid_payload" }, { status: 400 });
  }

  // Anti-spam silencieux : si le pot-de-miel est rempli, on repond OK sans rien traiter.
  // Un bot croit avoir reussi et n'essaie pas une autre strategie.
  const honeypot = cleanString(data[HONEYPOT_FIELD], 200);
  if (honeypot.length > 0) {
    return Response.json({ ok: true });
  }

  const courriel = cleanString(data.courriel, FIELD_LIMITS.courriel);
  const prenom = cleanString(data.prenom, FIELD_LIMITS.prenom);
  const nom = cleanString(data.nom, FIELD_LIMITS.nom);
  const consent = data.consent === true;

  if (!courriel || !EMAIL_RE.test(courriel)) {
    return Response.json({ ok: false, error: "invalid_email" }, { status: 400 });
  }
  if (!prenom || !nom) {
    return Response.json({ ok: false, error: "missing_fields" }, { status: 400 });
  }
  if (!consent) {
    return Response.json({ ok: false, error: "missing_consent" }, { status: 400 });
  }

  const lead: Record<string, unknown> = {
    prenom,
    nom,
    courriel,
    telephone: cleanString(data.telephone, FIELD_LIMITS.telephone),
    entreprise: cleanString(data.entreprise, FIELD_LIMITS.entreprise),
    siteweb: cleanString(data.siteweb, FIELD_LIMITS.siteweb),
    secteur: cleanString(data.secteur, FIELD_LIMITS.secteur),
    objectif: cleanString(data.objectif, FIELD_LIMITS.objectif),
    message: cleanString(data.message, FIELD_LIMITS.message),
    consent: true,
    source: "site-the-goose-solutions",
    receivedAt: new Date().toISOString()
  };

  const webhook = process.env.LEAD_WEBHOOK_URL;
  if (webhook) {
    try {
      await fetch(webhook, {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify(lead)
      });
    } catch (err) {
      console.error("[lead] echec du webhook", err);
      // On ne bloque pas la reponse au client : la demande est tout de meme journalisee.
    }
  } else {
    const fallbackEmail = process.env.LEAD_FALLBACK_EMAIL || DEFAULT_FALLBACK_EMAIL;
    const summary = leadLogSummary(lead);
    console.warn("[lead:manual-fallback]", JSON.stringify(summary));

    if (process.env.LEAD_DEBUG_LOG === "1") {
      console.log("[lead:debug]", JSON.stringify(lead));
    }

    return Response.json(
      { ok: true, manualFallback: true, fallbackEmail },
      {
        status: 202,
        headers: {
          "x-ratelimit-limit": String(RATE_LIMIT_MAX_REQUESTS),
          "x-ratelimit-remaining": String(rateLimit.remaining)
        }
      }
    );
  }

  const summary = leadLogSummary(lead);
  console.log("[lead]", JSON.stringify(summary));

  if (process.env.LEAD_DEBUG_LOG === "1") {
    console.log("[lead:debug]", JSON.stringify(lead));
  }

  return Response.json(
    { ok: true },
    {
      headers: {
        "x-ratelimit-limit": String(RATE_LIMIT_MAX_REQUESTS),
        "x-ratelimit-remaining": String(rateLimit.remaining)
      }
    }
  );
}
