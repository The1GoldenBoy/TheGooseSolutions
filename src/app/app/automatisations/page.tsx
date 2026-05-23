import { AppShell, StatusBadge } from "@/components/app-shell";
import { GoosePortrait } from "@/components/brand";
import { automations } from "@/lib/data";

export default function AutomationsPage() {
  return (
    <AppShell active="Automatisations">
      <section className="app-title">
        <h1>Automatisations</h1>
        <p>Comprenez facilement ce que Goose fait pour vous.</p>
      </section>
      <div className="button-row">
        <button className="btn btn-primary">Toutes</button>
        <button className="btn btn-secondary">Actives</button>
        <button className="btn btn-secondary">En pause</button>
        <button className="btn btn-secondary">Demander une optimisation</button>
      </div>
      <section className="automation-grid" style={{ marginTop: 22 }}>
        {automations.map(([name, status, trigger, action, last, result]) => (
          <article className="panel" key={name}>
            <StatusBadge>{status}</StatusBadge>
            <h3 style={{ marginTop: 12 }}>{name}</h3>
            <p><strong>Déclencheur :</strong> {trigger}</p>
            <p><strong>Action :</strong> {action}</p>
            <p><strong>Dernière exécution :</strong> {last}</p>
            <p><strong>Résultat :</strong> {result}</p>
          </article>
        ))}
      </section>
      <article className="panel assistant-card" style={{ marginTop: 18 }}>
        <GoosePortrait />
        <div>
          <p className="eyebrow">Conseil de Goose</p>
          <h3>Vos relances après 24h génèrent le plus de réponses cette semaine.</h3>
          <button className="btn btn-primary">Voir les détails</button>
        </div>
      </article>
    </AppShell>
  );
}
