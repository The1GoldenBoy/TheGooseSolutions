import Link from "next/link";
import { Footer, MarketingHeader, SectionHeader } from "@/components/brand";
import { pricing } from "@/lib/data";

export default function PricingPage() {
  return (
    <div className="page">
      <MarketingHeader />
      <main className="marketing-main">
        <SectionHeader
          eyebrow="Forfaits"
          title="Un accompagnement clair, adapté à vos besoins."
          text="On vous propose une solution simple après une courte démo — selon vos canaux, votre volume et vos outils. Installation et accompagnement inclus."
        />
        <div className="grid grid-3">
          {pricing.map((plan) => (
            <article className={plan.featured ? "pricing-card featured" : "pricing-card"} key={plan.name}>
              <small>{plan.badge}</small>
              <h3>{plan.name}</h3>
              <p>{plan.summary}</p>
              <ul>
                {plan.items.map((item) => <li key={item}>{item}</li>)}
              </ul>
              <Link className={plan.featured ? "btn btn-primary" : "btn btn-secondary"} href="/demo">
                Réserver une démo
              </Link>
            </article>
          ))}
        </div>
        <p style={{ color: "var(--muted)", marginTop: 24 }}>
          Pas de grille rigide : on définit ensemble la solution la plus simple et la plus utile
          pour votre entreprise après la démo.
        </p>
      </main>
      <Footer />
    </div>
  );
}
