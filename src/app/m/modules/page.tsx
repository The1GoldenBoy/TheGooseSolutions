import Link from "next/link";

// Modules Goose Mobile — le Masterplan en arbre d'upsell.
// Réceptionniste IA = module actif ; les autres sont « à débloquer ».
// AUCUN prix affiché : la conversation se fait avec Goose.

export const metadata = {
  title: "Modules | Goose Mobile"
};

const modules = [
  {
    name: "Réceptionniste IA",
    status: "active" as const,
    pitch: "Le module de fer. Quelqu'un répond à chaque appel, chaque message, chaque formulaire — même fermé, même occupé.",
    includes: ["Réponse aux appels manqués en moins de 60 secondes", "Prise et déplacement de rendez-vous", "Résumé de chaque conversation dans votre poche"]
  },
  {
    name: "Starter Presence",
    status: "locked" as const,
    pitch: "Pour la PME qu'on ne trouve pas (ou qu'on trouve mal) sur le web.",
    includes: ["Site web simple et rapide", "Base SEO locale (Google, fiches, avis)", "Formulaires branchés sur la réceptionniste"]
  },
  {
    name: "Growth System",
    status: "locked" as const,
    pitch: "Quand les appels rentrent, il faut un système qui les transforme en clients fidèles.",
    includes: ["CRM organisé pour votre équipe", "Séquences de suivi par courriel et texto", "Relance des clients inactifs"]
  },
  {
    name: "AI Operating System",
    status: "locked" as const,
    pitch: "Le niveau où la business roule avec vous — pas juste grâce à vous.",
    includes: ["Automatisations des tâches répétitives", "Assistant IA interne pour l'équipe", "Tableau de bord unifié de la business"]
  }
];

export default function ModulesPage() {
  return (
    <main className="gm-main">
      <p className="gm-eyebrow">Le Masterplan</p>
      <h1 className="gm-title">Des modules qui s&apos;activent au rythme de votre croissance.</h1>
      <p className="gm-sub">
        On commence presque toujours par la réceptionniste IA. Les autres modules se débloquent
        quand votre business est prête — pas avant.
      </p>

      {modules.map((m) => (
        <article key={m.name} className={`gm-module${m.status === "locked" ? " gm-locked" : ""}`}>
          <div className="gm-module-top">
            <strong>{m.name}</strong>
            {m.status === "active" ? (
              <span className="gm-module-status gm-active">Actif</span>
            ) : (
              <span className="gm-module-status gm-lock">🔒 À débloquer</span>
            )}
          </div>
          <p>{m.pitch}</p>
          <ul>
            {m.includes.map((line) => (
              <li key={line}>{line}</li>
            ))}
          </ul>
        </article>
      ))}

      <Link href="/m/scan" className="gm-btn gm-btn-primary">
        Parles-en à Goose — commence par le scan
      </Link>
      <p className="gm-note">
        Chaque module est configuré sur mesure. On en jase en démo — pas de catalogue, pas de
        forfait imposé.
      </p>
    </main>
  );
}
