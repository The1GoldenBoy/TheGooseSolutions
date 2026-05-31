import Link from "next/link";
import { Footer, MarketingHeader, SectionHeader } from "@/components/brand";
import { pricing } from "@/lib/data";

export default function PricingPage() {
  return (
    <div className="page">
      <MarketingHeader />
      <main className="marketing-main">
        <SectionHeader
          eyebrow="Tarifs"
          title="Des forfaits simples, élégants et évolutifs."
          text="Choisissez la formule qui correspond à vos besoins et avancez à votre rythme."
        />
        <div className="grid grid-3">
          {pricing.map((plan) => (
            <article className={plan.featured ? "pricing-card featured" : "pricing-card"} key={plan.name}>
              <small>{plan.badge}</small>
              <h3>{plan.name}</h3>
              <p>Frais d’installation</p>
              <div className="price">{plan.setup}</div>
              <p>Abonnement mensuel</p>
              <div className="price">{plan.monthly}</div>
              <ul>
                {plan.items.map((item) => <li key={item}>{item}</li>)}
              </ul>
              <Link className={plan.featured ? "btn btn-primary" : "btn btn-secondary"} href="/demo">
                {plan.featured ? "Réserver une démo" : "Commencer"}
              </Link>
            </article>
          ))}
        </div>
        <p style={{ color: "var(--muted)", marginTop: 24 }}>
          Les prix peuvent varier selon les outils, le volume d’automatisation et les intégrations nécessaires.
        </p>
      </main>
      <Footer />
    </div>
  );
}
