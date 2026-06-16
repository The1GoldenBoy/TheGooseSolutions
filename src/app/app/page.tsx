import { AppShell, StatCard, StatusBadge } from "@/components/app-shell";
import { GoosePortrait } from "@/components/brand";
import { appointments, automations, clientStats, conversations } from "@/lib/data";

export default function ClientDashboardPage() {
  return (
    <AppShell active="Tableau de bord">
      <section className="app-title">
        <h1>Bonjour, Commerce Luma</h1>
        <p>Voici ce que Goose a suivi pour vous aujourd’hui.</p>
      </section>
      <div className="stats-grid">
        {clientStats.map(([label, value, detail]) => (
          <StatCard key={label} label={label} value={value} detail={detail} />
        ))}
      </div>
      <div className="dashboard-grid">
        <article className="panel">
          <h3>Conversations récentes</h3>
          <div className="list">
            {conversations.slice(0, 3).map((item) => (
              <div className="list-row" key={item.name}>
                <strong>{item.name}</strong>
                <span>{item.channel}</span>
                <StatusBadge>{item.status}</StatusBadge>
                <small>{item.last}</small>
              </div>
            ))}
          </div>
        </article>
        <article className="panel assistant-card">
          <GoosePortrait />
          <div>
            <p className="eyebrow">Assistant IA Goose</p>
            <h3>Bonjour ! Je suis Goose, votre assistant IA.</h3>
            <p>Je surveille vos performances, réponds à vos questions et vous aide à optimiser vos suivis.</p>
            <div className="quick-actions">
              <button className="btn btn-primary">Voir mes leads à relancer</button>
              <button className="btn btn-secondary">Générer un rapport</button>
            </div>
          </div>
        </article>
        <article className="panel">
          <h3>Rendez-vous à venir</h3>
          <div className="list">
            {appointments.slice(0, 3).map(([time, client, type, status]) => (
              <div className="list-row" key={time}>
                <strong>{time}</strong>
                <span>{client}</span>
                <span>{type}</span>
                <StatusBadge>{status}</StatusBadge>
              </div>
            ))}
          </div>
        </article>
        <article className="panel">
          <h3>Automatisations actives</h3>
          <div className="list">
            {automations.slice(0, 4).map(([name, status, trigger]) => (
              <div className="list-row" key={name}>
                <strong>{name}</strong>
                <StatusBadge>{status}</StatusBadge>
                <span>{trigger}</span>
                <small>OK</small>
              </div>
            ))}
          </div>
        </article>
      </div>
    </AppShell>
  );
}
