import Link from "next/link";

// Accueil Goose Mobile — deux portes : Scanner (vente terrain) et Cockpit (client).

export default function MobileHomePage() {
  return (
    <main className="gm-main">
      <p className="gm-eyebrow">The Goose Solutions</p>
      <h1 className="gm-title">Chaque appel manqué peut devenir une occasion perdue.</h1>
      <p className="gm-sub">
        Goose Mobile, c&apos;est deux outils dans votre poche : un scanner qui estime ce que les
        appels manqués coûtent à une PME, et un cockpit qui montre ce que la réceptionniste IA
        fait pour vous.
      </p>

      <Link href="/m/scan" className="gm-door">
        <span className="gm-door-go">Pour un pitch ou une curiosité</span>
        <strong>Scanner une business</strong>
        <p>
          4 questions, une estimation en direct de ce qui se perd chaque mois, puis une simulation
          de la réceptionniste IA dans votre industrie.
        </p>
      </Link>

      <Link href="/m/cockpit" className="gm-door gm-door-dark">
        <span className="gm-door-go">Pour les clients Goose</span>
        <strong>Ouvrir le cockpit</strong>
        <p>
          Appels captés, rendez-vous bookés et fil d&apos;activité de votre réceptionniste IA.
          (Aperçu démo pour l&apos;instant.)
        </p>
      </Link>

      <Link href="/m/modules" className="gm-door">
        <span className="gm-door-go">Le plan complet</span>
        <strong>Voir les modules</strong>
        <p>De la réceptionniste IA jusqu&apos;au système d&apos;opération complet de votre PME.</p>
      </Link>

      <p className="gm-note">
        Fait au Québec, pour les PME d&apos;ici. Aucune donnée n&apos;est collectée par le scanner :
        le calcul se fait sur votre appareil.
      </p>
    </main>
  );
}
