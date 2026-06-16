import { AppShell, StatCard, StatusBadge } from "@/components/app-shell";
import { adminClients, adminTemplates, automations } from "@/lib/data";

export default function AdminPage() {
  return (
    <AppShell admin active="Clients">
      <section className="app-title">
        <h1>The Goose Solutions HQ</h1>
        <p>Gérez les clients, projets, templates, automatisations et opportunités d’expansion.</p>
      </section>

      <div className="stats-grid" style={{ gridTemplateColumns: "repeat(4, minmax(0, 1fr))" }}>
        <StatCard label="Clients actifs" value="4" detail="2 pilotes" />
        <StatCard label="MRR actuel" value="2 360 $" detail="simulation MVP" />
        <StatCard label="Automatisations" value="24" detail="18 actives" />
        <StatCard label="Upsells" value="3" detail="à proposer" />
      </div>

      <section id="clients" className="panel" style={{ marginTop: 18 }}>
        <h3>Clients</h3>
        <div className="data-table">
          <div className="table-row heading">
            {["Client", "Forfait", "Projet", "Santé", "MRR", "Prochaine action", "", ""].map((head) => <span key={head}>{head}</span>)}
          </div>
          {adminClients.map((row) => (
            <div className="table-row" key={row[0]}>
              <strong>{row[0]}</strong>
              <span>{row[1]}</span>
              <span>{row[2]}</span>
              <StatusBadge>{row[3]}</StatusBadge>
              <span>{row[4]}</span>
              <span>{row[5]}</span>
              <button className="btn btn-secondary">Rapport</button>
              <button className="btn btn-primary">Upsell</button>
            </div>
          ))}
        </div>
      </section>

      <section id="templates" className="section" style={{ paddingInline: 0 }}>
        <div className="grid grid-4">
          {adminTemplates.map(([name, scope, plan]) => (
            <article className="card" key={name}>
              <small>Template industrie</small>
              <h3>{name}</h3>
              <p>{scope}</p>
              <StatusBadge>{plan}</StatusBadge>
            </article>
          ))}
        </div>
      </section>

      <section id="automatisations" className="automation-grid">
        {automations.slice(0, 6).map(([name, status, trigger, action, last, result]) => (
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

      <section id="projets" className="dashboard-grid" style={{ marginTop: 18 }}>
        <article className="panel">
          <h3>Checklist installation</h3>
          <ul className="check-list">
            <li>Créer client et choisir template industrie</li>
            <li>Connecter calendrier, courriel et formulaire</li>
            <li>Configurer assistant IA et ton de marque</li>
            <li>Tester relances, rendez-vous et avis</li>
            <li>Former le client et activer le rapport mensuel</li>
          </ul>
        </article>
        <article className="panel">
          <h3>Opportunités d’upsell</h3>
          <div className="list">
            {["Spa Boréal: avis avancés", "Toiture Nord: Growth", "Commerce Luma: intégration SMS"].map((item) => (
              <div className="list-row" key={item}>
                <strong>{item}</strong>
                <StatusBadge>Prioritaire</StatusBadge>
                <span>Action admin</span>
                <button className="btn btn-secondary">Créer tâche</button>
              </div>
            ))}
          </div>
        </article>
      </section>
    </AppShell>
  );
}
