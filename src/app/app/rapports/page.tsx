import { AppShell, StatCard } from "@/components/app-shell";
import { GoosePortrait } from "@/components/brand";

export default function ReportsPage() {
  return (
    <AppShell active="Rapports">
      <section className="app-title">
        <h1>Rapports</h1>
        <p>Des résultats simples à comprendre, sans complexité technique.</p>
      </section>
      <div className="stats-grid" style={{ gridTemplateColumns: "repeat(4, minmax(0, 1fr))" }}>
        <StatCard label="Leads capturés" value="124" detail="30 jours" />
        <StatCard label="RDV générés" value="32" detail="confirmés" />
        <StatCard label="Temps économisé" value="22 h" detail="estimation" />
        <StatCard label="Taux de réponse" value="91%" detail="moyenne" />
      </div>
      <section className="report-grid" style={{ marginTop: 18 }}>
        <article className="panel">
          <h3>Sources des leads</h3>
          <div className="line-chart">
            <svg viewBox="0 0 500 200" aria-hidden="true">
              <path d="M35 148 C110 95 170 122 238 78 C310 32 360 72 462 42" stroke="#A88642" strokeWidth="8" fill="none" strokeLinecap="round" />
            </svg>
          </div>
        </article>
        <article className="panel">
          <h3>Performance par canal</h3>
          <div className="bars">
            {[70, 44, 88, 52, 63].map((height) => <span key={height} style={{ height: `${height}%` }} />)}
          </div>
        </article>
        <article className="panel">
          <h3>Automatisations les plus utiles</h3>
          <ul className="check-list">
            <li>Relance après 24h sans réponse</li>
            <li>Réponse aux nouveaux leads</li>
            <li>Rappel de rendez-vous</li>
          </ul>
        </article>
        <article className="panel assistant-card">
          <GoosePortrait />
          <div>
            <p className="eyebrow">Recommandations de Goose</p>
            <h3>Priorisez les nouveaux leads dans les 15 premières minutes.</h3>
            <p>Les relances rapides donnent les meilleurs résultats dans vos canaux actuels.</p>
            <button className="btn btn-primary">Générer un rapport</button>
          </div>
        </article>
      </section>
    </AppShell>
  );
}
