"use client";

// Scanner Goose Mobile — flow en 4 étapes sur un seul écran :
// 1) formulaire (4 champs), 2) résultat (estimation calculée localement),
// 3) simulation scriptée par industrie (badge « Simulation » permanent),
// 4) demande de démo → POST /api/lead existant (honeypot conservé).

import { useEffect, useMemo, useRef, useState } from "react";
import {
  estimateLoss,
  formatMoney,
  getIndustry,
  getScenario,
  industries
} from "@/lib/mobile/scan";
import type { IndustryId, ScanEstimate, SimScenario } from "@/lib/mobile/types";

type Step = "form" | "calcul" | "resultat" | "simulation" | "demo";

const STEP_INDEX: Record<Step, number> = {
  form: 0,
  calcul: 1,
  resultat: 1,
  simulation: 2,
  demo: 3
};

// --- Compteur animé (easing out, sans lib externe) ---
function useCountUp(target: number, active: boolean, durationMs = 1600) {
  const [value, setValue] = useState(0);
  useEffect(() => {
    if (!active) return;
    if (typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setValue(target);
      return;
    }
    let raf = 0;
    const start = performance.now();
    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / durationMs);
      const eased = 1 - Math.pow(1 - t, 3);
      setValue(Math.round(target * eased));
      if (t < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [target, active, durationMs]);
  return value;
}

export default function ScanPage() {
  const [step, setStep] = useState<Step>("form");

  // Étape 1 — champs du scan
  const [industry, setIndustry] = useState<IndustryId>("garage");
  const [businessName, setBusinessName] = useState("");
  const [employees, setEmployees] = useState("3");
  const [missedCalls, setMissedCalls] = useState("10");
  const [clientValue, setClientValue] = useState("250");
  const [formError, setFormError] = useState<string | null>(null);

  const [estimate, setEstimate] = useState<ScanEstimate | null>(null);
  const [scenario, setScenario] = useState<SimScenario | null>(null);

  const displayName = businessName.trim() || getIndustry(industry).placeholderBusiness;

  function launchScan(e: React.FormEvent) {
    e.preventDefault();
    const missed = Number(missedCalls);
    const value = Number(clientValue);
    const emp = Number(employees);
    if (!Number.isFinite(missed) || missed <= 0 || !Number.isFinite(value) || value <= 0 || !Number.isFinite(emp) || emp <= 0) {
      setFormError("Entrez des nombres plus grands que zéro pour les trois champs chiffrés.");
      return;
    }
    setFormError(null);
    setEstimate(estimateLoss({ missedCallsPerWeek: missed, clientValue: value }));
    setScenario(getScenario(industry, businessName));
    setStep("calcul");
    window.setTimeout(() => setStep("resultat"), 1400);
    window.scrollTo({ top: 0 });
  }

  return (
    <main className="gm-main">
      <div className="gm-steps" aria-hidden="true">
        {[0, 1, 2, 3].map((i) => (
          <i key={i} className={i <= STEP_INDEX[step] ? "gm-on" : ""} />
        ))}
      </div>

      {step === "form" && (
        <ScanForm
          industry={industry}
          setIndustry={setIndustry}
          businessName={businessName}
          setBusinessName={setBusinessName}
          employees={employees}
          setEmployees={setEmployees}
          missedCalls={missedCalls}
          setMissedCalls={setMissedCalls}
          clientValue={clientValue}
          setClientValue={setClientValue}
          error={formError}
          onSubmit={launchScan}
        />
      )}

      {step === "calcul" && (
        <div className="gm-loading-block" role="status">
          <div className="gm-spinner" aria-hidden="true" />
          <p className="gm-sub">On calcule l&apos;estimation pour {displayName}…</p>
        </div>
      )}

      {step === "resultat" && estimate && (
        <ScanResult
          businessName={displayName}
          estimate={estimate}
          onNext={() => {
            setStep("simulation");
            window.scrollTo({ top: 0 });
          }}
          onRestart={() => setStep("form")}
        />
      )}

      {step === "simulation" && scenario && (
        <Simulation
          scenario={scenario}
          onNext={() => {
            setStep("demo");
            window.scrollTo({ top: 0 });
          }}
        />
      )}

      {step === "demo" && (
        <DemoForm
          businessName={businessName.trim()}
          industryLabel={getIndustry(industry).label}
          estimate={estimate}
        />
      )}
    </main>
  );
}

// ---------- Étape 1 : formulaire du scan ----------

function ScanForm(props: {
  industry: IndustryId;
  setIndustry: (v: IndustryId) => void;
  businessName: string;
  setBusinessName: (v: string) => void;
  employees: string;
  setEmployees: (v: string) => void;
  missedCalls: string;
  setMissedCalls: (v: string) => void;
  clientValue: string;
  setClientValue: (v: string) => void;
  error: string | null;
  onSubmit: (e: React.FormEvent) => void;
}) {
  return (
    <>
      <p className="gm-eyebrow">Scanner</p>
      <h1 className="gm-title">Combien d&apos;argent glisse entre les appels manqués?</h1>
      <p className="gm-sub">
        4 réponses, 30 secondes. Le calcul se fait ici, sur l&apos;appareil — rien n&apos;est envoyé.
      </p>

      <form className="gm-card" onSubmit={props.onSubmit} noValidate>
        <label className="gm-field">
          <span>Industrie</span>
          <select value={props.industry} onChange={(e) => props.setIndustry(e.target.value as IndustryId)}>
            {industries.map((i) => (
              <option key={i.id} value={i.id}>
                {i.label}
              </option>
            ))}
          </select>
        </label>

        <label className="gm-field">
          <span>Nom de la business (optionnel)</span>
          <input
            type="text"
            value={props.businessName}
            onChange={(e) => props.setBusinessName(e.target.value)}
            placeholder={getIndustry(props.industry).placeholderBusiness}
            maxLength={80}
          />
        </label>

        <label className="gm-field">
          <span>Nombre d&apos;employés</span>
          <input
            type="number"
            inputMode="numeric"
            min={1}
            value={props.employees}
            onChange={(e) => props.setEmployees(e.target.value)}
            aria-invalid={props.error ? true : undefined}
          />
        </label>

        <label className="gm-field">
          <span>Appels manqués par semaine (estimé)</span>
          <input
            type="number"
            inputMode="numeric"
            min={1}
            value={props.missedCalls}
            onChange={(e) => props.setMissedCalls(e.target.value)}
            aria-invalid={props.error ? true : undefined}
          />
        </label>

        <label className="gm-field">
          <span>Valeur moyenne d&apos;un client ($)</span>
          <input
            type="number"
            inputMode="numeric"
            min={1}
            value={props.clientValue}
            onChange={(e) => props.setClientValue(e.target.value)}
            aria-invalid={props.error ? true : undefined}
          />
        </label>

        {props.error && <p className="gm-field-error">{props.error}</p>}

        <button type="submit" className="gm-btn gm-btn-primary">
          Lancer le scan
        </button>
        <p className="gm-note">
          Résultat = estimation basée sur vos réponses et des hypothèses prudentes. Pas une promesse.
        </p>
      </form>
    </>
  );
}

// ---------- Étape 2 : résultat ----------

function ScanResult(props: {
  businessName: string;
  estimate: ScanEstimate;
  onNext: () => void;
  onRestart: () => void;
}) {
  const amount = useCountUp(props.estimate.monthlyLoss, true);
  const [gauge, setGauge] = useState(0);
  useEffect(() => {
    const t = window.setTimeout(() => setGauge(72), 80);
    return () => window.clearTimeout(t);
  }, []);

  return (
    <>
      <p className="gm-eyebrow">Résultat du scan</p>
      <h1 className="gm-title">{props.businessName}</h1>

      <div className="gm-result-hero">
        <small>Estimation — pertes potentielles</small>
        <span className="gm-result-amount">{formatMoney(amount)}</span>
        <p>
          par mois qui pourrait vous glisser entre les doigts en appels manqués, selon vos réponses.
          C&apos;est une estimation, pas une garantie — mais c&apos;est le bon ordre de grandeur.
        </p>
        <div className="gm-gauge" aria-hidden="true">
          <i style={{ width: `${gauge}%` }} />
        </div>
      </div>

      <div className="gm-mini-stats">
        <div className="gm-mini-stat">
          <small>Appels manqués / mois</small>
          <strong>≈ {props.estimate.missedPerMonth}</strong>
        </div>
        <div className="gm-mini-stat">
          <small>Estimé récupérable</small>
          <strong>{formatMoney(props.estimate.recoverable)}</strong>
        </div>
      </div>

      <p className="gm-sub">
        Chaque appel sans réponse, c&apos;est quelqu&apos;un qui voulait vous donner de l&apos;argent
        et qui est peut-être allé le donner ailleurs. Regardez ce que ça donne quand quelqu&apos;un
        répond à chaque fois.
      </p>

      <button type="button" className="gm-btn gm-btn-primary" onClick={props.onNext}>
        Voir la réceptionniste IA en action
      </button>
      <button type="button" className="gm-btn gm-btn-secondary" onClick={props.onRestart}>
        Refaire le scan
      </button>
      <p className="gm-note">
        Hypothèses : environ 30 % des appels manqués seraient devenus des clients, et environ 60 %
        des pertes sont récupérables avec une réponse rapide. Ajustez les chiffres si votre réalité diffère.
      </p>
    </>
  );
}

// ---------- Étape 3 : simulation scriptée ----------

function Simulation(props: { scenario: SimScenario; onNext: () => void }) {
  const { scenario } = props;
  const [shown, setShown] = useState(0);
  const [typing, setTyping] = useState(false);
  const timers = useRef<number[]>([]);
  const done = shown >= scenario.messages.length;

  function play() {
    timers.current.forEach((t) => window.clearTimeout(t));
    timers.current = [];
    setShown(0);
    let delay = 600;
    scenario.messages.forEach((msg, i) => {
      if (msg.speaker === "goose") {
        timers.current.push(window.setTimeout(() => setTyping(true), delay));
        delay += 900;
      }
      timers.current.push(
        window.setTimeout(() => {
          setTyping(false);
          setShown(i + 1);
        }, delay)
      );
      delay += 1100;
    });
  }

  useEffect(() => {
    play();
    return () => timers.current.forEach((t) => window.clearTimeout(t));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [scenario]);

  return (
    <>
      <span className="gm-badge">
        <i className="gm-badge-dot" aria-hidden="true" />
        Simulation — conversation scriptée
      </span>
      <h1 className="gm-title">Un de vos clients appelle. Personne n&apos;est libre.</h1>
      <p className="gm-sim-intro">{scenario.intro}</p>

      <div className="gm-chat" aria-live="polite">
        {scenario.messages.slice(0, shown).map((msg, i) => (
          <div key={i} className={`gm-bubble ${msg.speaker === "client" ? "gm-client" : "gm-goose"}`}>
            <span className="gm-bubble-name">
              {msg.speaker === "client" ? scenario.clientName : "Réceptionniste IA"}
            </span>
            {msg.text}
          </div>
        ))}
        {typing && (
          <div className="gm-bubble gm-goose gm-typing" aria-label="La réceptionniste écrit…">
            <i />
            <i />
            <i />
          </div>
        )}
      </div>

      {done && (
        <>
          <p className="gm-sim-outcome">{scenario.outcome}</p>
          <button type="button" className="gm-btn gm-btn-primary" onClick={props.onNext}>
            Réserve ta démo
          </button>
          <button type="button" className="gm-btn gm-btn-secondary" onClick={play}>
            Revoir la simulation
          </button>
        </>
      )}
      <p className="gm-note">
        Ceci est une simulation à but démonstratif : la conversation est scriptée, pas générée en
        direct. En vrai, la réceptionniste IA est configurée pour votre business avant la mise en service.
      </p>
    </>
  );
}

// ---------- Étape 4 : demande de démo → /api/lead ----------

type SendState = "idle" | "sending" | "success" | "error";

function DemoForm(props: { businessName: string; industryLabel: string; estimate: ScanEstimate | null }) {
  const [prenom, setPrenom] = useState("");
  const [nom, setNom] = useState("");
  const [courriel, setCourriel] = useState("");
  const [telephone, setTelephone] = useState("");
  const [entreprise, setEntreprise] = useState(props.businessName);
  const [consent, setConsent] = useState(false);
  const [hp, setHp] = useState(""); // honeypot — laissé vide par les humains
  const [state, setState] = useState<SendState>("idle");
  const [error, setError] = useState<string | null>(null);
  const [fallbackEmail, setFallbackEmail] = useState<string | null>(null);

  const message = useMemo(() => {
    const parts = [`Demande de démo via Goose Mobile (scanner).`, `Industrie : ${props.industryLabel}.`];
    if (props.estimate) {
      parts.push(
        `Estimation du scan : ~${props.estimate.monthlyLoss} $/mois en pertes potentielles (estimation locale, hypothèses du calculateur du site).`
      );
    }
    return parts.join(" ");
  }, [props.industryLabel, props.estimate]);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!prenom.trim() || !nom.trim()) {
      setError("Prénom et nom sont requis.");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(courriel)) {
      setError("Entrez un courriel valide.");
      return;
    }
    if (!consent) {
      setError("Cochez le consentement pour qu'on puisse vous recontacter.");
      return;
    }
    setError(null);
    setState("sending");
    try {
      const res = await fetch("/api/lead", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          prenom: prenom.trim(),
          nom: nom.trim(),
          courriel: courriel.trim(),
          telephone: telephone.trim(),
          entreprise: entreprise.trim(),
          secteur: props.industryLabel,
          objectif: "Démo réceptionniste IA (Goose Mobile)",
          message,
          consent: true,
          hp_company: hp
        })
      });
      const data = (await res.json().catch(() => null)) as
        | { ok?: boolean; manualFallback?: boolean; fallbackEmail?: string; error?: string }
        | null;
      if (res.ok && data?.ok) {
        if (data.manualFallback && data.fallbackEmail) setFallbackEmail(data.fallbackEmail);
        setState("success");
      } else {
        setState("error");
        setError(
          data?.error === "rate_limited"
            ? "Trop de tentatives rapprochées. Réessayez dans une minute."
            : "L'envoi n'a pas fonctionné. Vérifiez les champs et réessayez."
        );
      }
    } catch {
      setState("error");
      setError("Pas de connexion. Réessayez quand le réseau revient.");
    }
  }

  if (state === "success") {
    return (
      <div className="gm-success">
        <span className="gm-success-check" aria-hidden="true">
          ✓
        </span>
        <h1 className="gm-title">Demande reçue.</h1>
        <p className="gm-sub">
          On vous recontacte rapidement pour planifier la démo
          {entreprise.trim() ? ` pour ${entreprise.trim()}` : ""}.
        </p>
        {fallbackEmail && (
          <p className="gm-note">
            Si vous n&apos;avez pas de nouvelles sous 24 h ouvrables, écrivez-nous directement à {fallbackEmail}.
          </p>
        )}
      </div>
    );
  }

  return (
    <>
      <p className="gm-eyebrow">Dernière étape</p>
      <h1 className="gm-title">Réserve ta démo.</h1>
      <p className="gm-sub">
        On configure la réceptionniste IA pour votre business et on vous la fait entendre. Sans engagement.
      </p>

      <form className="gm-card" onSubmit={submit} noValidate>
        <label className="gm-field">
          <span>Prénom</span>
          <input type="text" value={prenom} onChange={(e) => setPrenom(e.target.value)} autoComplete="given-name" maxLength={80} />
        </label>
        <label className="gm-field">
          <span>Nom</span>
          <input type="text" value={nom} onChange={(e) => setNom(e.target.value)} autoComplete="family-name" maxLength={80} />
        </label>
        <label className="gm-field">
          <span>Courriel</span>
          <input
            type="email"
            value={courriel}
            onChange={(e) => setCourriel(e.target.value)}
            autoComplete="email"
            inputMode="email"
            maxLength={160}
          />
        </label>
        <label className="gm-field">
          <span>Téléphone (optionnel)</span>
          <input type="tel" value={telephone} onChange={(e) => setTelephone(e.target.value)} autoComplete="tel" inputMode="tel" maxLength={40} />
        </label>
        <label className="gm-field">
          <span>Entreprise (optionnel)</span>
          <input type="text" value={entreprise} onChange={(e) => setEntreprise(e.target.value)} autoComplete="organization" maxLength={120} />
        </label>

        {/* Honeypot anti-bot : caché des humains, conservé pour /api/lead */}
        <label style={{ position: "absolute", left: "-9999px" }} aria-hidden="true">
          Ne pas remplir
          <input type="text" tabIndex={-1} autoComplete="off" value={hp} onChange={(e) => setHp(e.target.value)} name="hp_company" />
        </label>

        <label className="gm-consent">
          <input type="checkbox" checked={consent} onChange={(e) => setConsent(e.target.checked)} />
          <span>J&apos;accepte que The Goose Solutions me recontacte au sujet de ma demande de démo.</span>
        </label>

        {error && <p className="gm-field-error">{error}</p>}

        <button type="submit" className="gm-btn gm-btn-primary" disabled={state === "sending"}>
          {state === "sending" ? "Envoi en cours…" : "Réserver ma démo"}
        </button>
      </form>
    </>
  );
}
