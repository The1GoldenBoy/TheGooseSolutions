// Endpoint de capture des demandes de démo.
// Pour brancher GoHighLevel (ou autre CRM/courriel) : définir LEAD_WEBHOOK_URL
// dans les variables d'environnement (URL de webhook entrant). Sans webhook,
// la demande est journalisée côté serveur pour ne rien perdre pendant le MVP.

export async function POST(req: Request) {
  let data: Record<string, unknown>;
  try {
    data = (await req.json()) as Record<string, unknown>;
  } catch {
    return Response.json({ ok: false, error: "invalid_json" }, { status: 400 });
  }

  if (!data || !data.courriel || !data.consent) {
    return Response.json({ ok: false, error: "missing_fields" }, { status: 400 });
  }

  const lead = {
    ...data,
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
      console.error("[lead] échec du webhook", err);
      // On ne bloque pas la réponse au client : la demande est tout de même journalisée.
    }
  }

  console.log("[lead]", JSON.stringify(lead));
  return Response.json({ ok: true });
}
