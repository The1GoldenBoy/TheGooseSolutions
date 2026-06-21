import Link from "next/link";
import {
  CompareTable,
  DemoDashboard,
  FaqList,
  Footer,
  GooseMascot,
  HonestDisclaimers,
  MarketingHeader,
  ProofStrip,
  RiskReversal,
  SectionHeader,
  WhyGoose
} from "@/components/brand";
import { MissedCallCalculator } from "@/components/calculator";
import { howItWorks, offer, offerBenefits, reactivation, riskReversal, services } from "@/lib/data";

export default function HomePage() {
  return (
    <div className="page">
      <MarketingHeader />
      <main>
        <section className="hero">
          <div className="hero-copy">
            <p className="eyebrow">{offer.eyebrow}</p>
            <h1>{offer.headline}</h1>
            <p className="lead">{offer.subhead}</p>
            <p>{offer.paragraph}</p>
            <div className="hero-actions">
              <Link className="btn btn-primary" href="/demo">{offer.primaryCta}</Link>
              <Link className="btn btn-secondary" href="#calculateur">{offer.secondaryCta}</Link>
            </div>
            <p className="hero-trust">{offer.proofLine}</p>
          </div>
          <div className="hero-visual">
            <GooseMascot />
            <DemoDashboard />
          </div>
        </section>

        <section className="section proof-section">
          <ProofStrip />
        </section>

        <section className="cta-band reactivation-band">
          <div>
            <p className="eyebrow">{reactivation.eyebrow}</p>
            <h2>{reactivation.title}</h2>
            <p>{reactivation.text}</p>
          </div>
          <Link className="btn btn-primary" href="/demo">{reactivation.cta}</Link>
        </section>

        <section className="section" id="calculateur">
          <SectionHeader
            eyebrow="Votre potentiel"
            title="Estimez ce que vous pourriez récupérer."
            text="Ajustez les curseurs avec vos chiffres pour voir le revenu qu’une réponse rapide peut vous aider à rattraper chaque année."
          />
          <MissedCallCalculator />
        </section>

        <section className="section">
          <SectionHeader
            eyebrow="Ce que Goose fait pour vous"
            title="Une réponse rapide, à chaque fois, sans effort de votre part."
          />
          <div className="grid grid-4">
            {offerBenefits.map((benefit) => (
              <article className="card" key={benefit.title}>
                <small>Avantage</small>
                <h3>{benefit.title}</h3>
                <p>{benefit.text}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="section">
          <SectionHeader
            eyebrow="Comment ça fonctionne"
            title="De l’appel manqué au rendez-vous confirmé."
            text="Quatre étapes automatisées qui se déroulent pendant que vous servez vos clients."
          />
          <div className="timeline">
            {howItWorks.map((step) => (
              <div key={step.title}>
                <h3>{step.title}</h3>
                <p>{step.text}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="section split">
          <SectionHeader
            eyebrow="Et tout ce qui suit"
            title="Goose ne s’arrête pas à la première réponse."
            text="Relances, rappels, avis : le suivi complet est pris en charge automatiquement."
          />
          <div className="grid grid-2">
            {services.slice(0, 4).map((service) => (
              <article className="service-card" key={service.title}>
                <small>{service.metric}</small>
                <h3>{service.title}</h3>
                <p>{service.text}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="section">
          <SectionHeader
            eyebrow="Pourquoi Goose"
            title="Pourquoi un outil québécois plutôt qu’une réceptionniste IA américaine traduite."
            text="On ne nomme personne. On vous dit simplement ce qu’on fait différemment, et vous jugez."
          />
          <WhyGoose />
        </section>

        <section className="section">
          <SectionHeader
            eyebrow="Comparaison honnête"
            title="Goose vs un outil IA générique du marché."
            text="Ce que vous trouvez ailleurs sur les pages publiques, et ce qu’on fait à la place."
          />
          <CompareTable />
        </section>

        <section className="section">
          <SectionHeader
            eyebrow={riskReversal.eyebrow}
            title={riskReversal.title}
          />
          <RiskReversal />
        </section>

        <section className="section">
          <SectionHeader
            eyebrow="Ce qu’on ne promet pas"
            title="Transparence assumée."
            text="Plutôt que d’afficher des chiffres impossibles à vérifier, on vous dit ce qu’on refuse de garantir."
          />
          <HonestDisclaimers />
        </section>

        <section className="section">
          <SectionHeader
            eyebrow="Questions fréquentes"
            title="Ce que les propriétaires nous demandent."
          />
          <FaqList />
        </section>

        <section className="cta-band">
          <div>
            <p className="eyebrow">Prochaine étape</p>
            <h2>Prêt à ne plus jamais manquer un client ?</h2>
          </div>
          <Link className="btn btn-primary" href="/demo">{offer.primaryCta}</Link>
        </section>
      </main>
      <Footer />
    </div>
  );
}
