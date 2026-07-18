import Link from "next/link";
import { cockpitDemo } from "@/lib/mobile/cockpit";
import { formatMoney } from "@/lib/mobile/scan";

// Cockpit Goose Mobile — V1 en MODE DÉMO uniquement.
// Toutes les données sont fictives et étiquetées « Données démo ».
// Le branchement réel (webhook GoHighLevel) viendra en V1.5 — jamais de
// fausses données présentées comme du temps réel à un client payant.

export const metadata = {
  title: "Cockpit (démo) | Goose Mobile"
};

export default function CockpitPage() {
  const d = cockpitDemo;

  return (
    <main className="gm-main gm-dark">
      <span className="gm-badge">
        <i className="gm-badge-dot" aria-hidden="true" />
        Données démo — aperçu du cockpit
      </span>
      <h1 className="gm-title">Votre réceptionniste, chiffres à l&apos;appui.</h1>
      <p className="gm-sub">
        Voici à quoi ressemble le cockpit d&apos;un client Goose. Les chiffres ci-dessous sont un
        exemple fictif : votre cockpit affichera vos vraies données une fois votre réceptionniste
        IA branchée.
      </p>

      <div className="gm-cockpit-hero">
        <small>Récupéré ce mois-ci (exemple)</small>
        <span className="gm-cockpit-amount">{formatMoney(d.recoveredThisMonth)}</span>
        <p>Valeur estimée des appels captés qui ont mené à un rendez-vous ou un suivi.</p>
      </div>

      <div className="gm-mini-stats">
        <div className="gm-mini-stat">
          <small>Appels captés</small>
          <strong>{d.callsCaptured}</strong>
        </div>
        <div className="gm-mini-stat">
          <small>RDV bookés</small>
          <strong>{d.appointmentsBooked}</strong>
        </div>
      </div>

      <div className="gm-card">
        <small className="gm-eyebrow">Avant / après (exemple)</small>
        <p className="gm-sub">
          Avant Goose, cette business manquait environ {d.missedBeforeGoose} appels par mois.
          Ce mois-ci : {d.callsCaptured} appels captés, {d.appointmentsBooked} rendez-vous bookés.
        </p>
      </div>

      <p className="gm-eyebrow">Fil d&apos;activité (exemple)</p>
      <div className="gm-activity">
        {d.activity.map((a, i) => (
          <article key={i} className="gm-activity-row">
            <time>{a.time}</time>
            <p>{a.summary}</p>
            <span className={`gm-activity-result${a.positive ? " gm-positive" : ""}`}>{a.result}</span>
          </article>
        ))}
      </div>

      <Link href="/m/scan" className="gm-btn gm-btn-primary">
        Faire le scan pour votre business
      </Link>
      <p className="gm-note">
        Toutes les données de cette page sont des données de démonstration. Rien ici n&apos;est en
        temps réel.
      </p>
    </main>
  );
}
