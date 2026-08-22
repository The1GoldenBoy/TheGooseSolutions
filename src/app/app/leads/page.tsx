import { AppShell, StatCard, StatusBadge } from "@/components/app-shell";
import { leads, pipeline } from "@/lib/data";

export default function LeadsPage() {
  return (
    <AppShell active="Leads">
      <section className="app-title">
        <h1>Leads</h1>
        <p>Suivez les prospects capturés et les prochaines actions.</p>
      </section>
      <div className="stats-grid" style={{ gridTemplateColumns: "repeat(4, minmax(0, 1fr))" }}>
        <StatCard label="Nouveaux leads" value="14" detail="cette semaine" />
        <StatCard label="Leads qualifiés" value="47" detail="à prioriser" />
        <StatCard label="RDV proposés" value="19" detail="en attente" />
        <StatCard label="Conversion" value="28%" detail="moyenne 30 jours" />
      </div>
      <section className="panel" style={{ marginTop: 18 }}>
        <h3>Pipeline</h3>
        <div className="pipeline">
          {pipeline.map((stage, index) => (
            <div className="pipeline-card" key={stage}>
              <small>{index + 1} leads</small>
              <strong>{stage}</strong>
            </div>
          ))}
        </div>
      </section>
      <section className="panel" style={{ marginTop: 18 }}>
        <h3>Prospects capturés</h3>
        <div className="data-table">
          <div className="table-row heading">
            {["Nom", "Entreprise", "Canal", "Besoin", "Score", "Statut", "Dernier contact", "Prochaine action"].map((head) => <span key={head}>{head}</span>)}
          </div>
          {leads.map((row) => (
            <div className="table-row" key={row[0]}>
              <strong>{row[0]}</strong>
              <span>{row[1]}</span>
              <span>{row[2]}</span>
              <span>{row[3]}</span>
              <span>{row[4]}</span>
              <StatusBadge>{row[5]}</StatusBadge>
              <span>{row[6]}</span>
              <span>{row[7]}</span>
            </div>
          ))}
        </div>
      </section>
    </AppShell>
  );
}
