import { AppShell, StatusBadge } from "@/components/app-shell";
import { integrations } from "@/lib/data";

export default function IntegrationsPage() {
  return (
    <AppShell active="Intégrations">
      <section className="app-title">
        <h1>Intégrations</h1>
        <p>Connectez les outils déjà utilisés par votre équipe.</p>
      </section>
      <div className="grid grid-4">
        {integrations.map((name, index) => (
          <article className="card" key={name}>
            <StatusBadge>{index < 4 ? "Connecté" : "Disponible"}</StatusBadge>
            <h3>{name}</h3>
            <p>{index < 4 ? "Synchronisation active avec Goose." : "Peut être activé pendant l’installation."}</p>
            <button className="btn btn-secondary">{index < 4 ? "Configurer" : "Connecter"}</button>
          </article>
        ))}
      </div>
    </AppShell>
  );
}
