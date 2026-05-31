import { AppShell } from "@/components/app-shell";

const sections = [
  "Profil entreprise",
  "Horaires d’ouverture",
  "Ton de l’assistant IA",
  "Questions fréquentes",
  "Services offerts",
  "Équipe",
  "Notifications",
  "Facturation",
  "Confidentialité"
];

export default function SettingsPage() {
  return (
    <AppShell active="Paramètres">
      <section className="app-title">
        <h1>Paramètres</h1>
        <p>Gardez Goose aligné avec vos services, votre ton et vos horaires.</p>
      </section>
      <div className="grid grid-3">
        {sections.map((section) => (
          <article className="card" key={section}>
            <small>Configuration</small>
            <h3>{section}</h3>
            <p>Modifier les informations utilisées par vos assistants IA.</p>
            <button className="btn btn-secondary">Ouvrir</button>
          </article>
        ))}
      </div>
    </AppShell>
  );
}
