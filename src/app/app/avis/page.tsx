import { AppShell, StatCard, StatusBadge } from "@/components/app-shell";

const reviews = [
  ["Clinique Luma", "5.0", "Google", "Réponse suggérée prête"],
  ["Spa Boréal", "4.8", "Google", "Demande envoyée"],
  ["Garage Central", "4.6", "Facebook", "À répondre"],
  ["Toiture Nord", "4.9", "Google", "Publié"]
] as const;

export default function ReviewsPage() {
  return (
    <AppShell active="Avis & réputation">
      <section className="app-title">
        <h1>Avis & réputation</h1>
        <p>Gérez les demandes d’avis et les réponses suggérées par IA.</p>
      </section>
      <div className="stats-grid" style={{ gridTemplateColumns: "repeat(4, minmax(0, 1fr))" }}>
        <StatCard label="Moyenne" value="4.8" detail="avis récents" />
        <StatCard label="Avis reçus" value="18" detail="30 jours" />
        <StatCard label="Demandes envoyées" value="42" detail="ce mois" />
        <StatCard label="Conversion" value="31%" detail="demandes vers avis" />
      </div>
      <section className="panel" style={{ marginTop: 18 }}>
        <h3>Avis récents</h3>
        <div className="list">
          {reviews.map(([client, rating, channel, status]) => (
            <div className="list-row" key={client}>
              <strong>{client}</strong>
              <span>{rating} / 5</span>
              <span>{channel}</span>
              <StatusBadge>{status}</StatusBadge>
            </div>
          ))}
        </div>
      </section>
      <section className="panel" style={{ marginTop: 18 }}>
        <h3>Campagne de demande d’avis</h3>
        <p>Envoyer une demande douce après chaque service complété, puis relancer une fois si le client n’a pas répondu.</p>
        <button className="btn btn-primary">Activer la campagne</button>
      </section>
    </AppShell>
  );
}
