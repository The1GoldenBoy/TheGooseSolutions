import type { Metadata } from "next";
import { Footer, MarketingHeader, SectionHeader } from "@/components/brand";

export const metadata: Metadata = {
  title: "Politique de confidentialité | The Goose Solutions",
  description:
    "Note simple sur l’utilisation des coordonnées envoyées à The Goose Solutions pour demander une démo."
};

export default function PrivacyPage() {
  return (
    <div className="page">
      <MarketingHeader />
      <main className="marketing-main">
        <SectionHeader
          eyebrow="Confidentialité"
          title="Une utilisation simple et limitée de vos coordonnées."
          text="Cette page explique ce qui arrive aux informations envoyées lorsque vous demandez une démo de Goose."
        />

        <section className="section panel">
          <h3>Ce que nous recueillons</h3>
          <p>
            Quand vous remplissez le formulaire de démo, nous recevons les coordonnées que vous
            choisissez de partager : nom, courriel, téléphone, entreprise, site web et détails utiles
            pour comprendre votre demande.
          </p>

          <h3>Comment nous les utilisons</h3>
          <p>
            Ces informations servent uniquement à vous recontacter, préparer la rencontre et évaluer si
            Goose peut aider votre entreprise à répondre plus vite aux demandes entrantes.
          </p>

          <h3>Ce que nous ne faisons pas</h3>
          <ul className="check-list">
            <li>Nous ne revendons pas vos coordonnées.</li>
            <li>Nous ne lançons pas de séquence marketing automatisée sans votre accord.</li>
            <li>Nous ne publions pas vos informations ou vos résultats.</li>
          </ul>

          <h3>Demander une correction ou un retrait</h3>
          <p>
            Si vous voulez corriger ou retirer les informations envoyées, répondez simplement au
            courriel de suivi ou contactez The Goose Solutions directement. Nous traiterons la demande
            de façon raisonnable et rapide.
          </p>
        </section>
      </main>
      <Footer />
    </div>
  );
}
