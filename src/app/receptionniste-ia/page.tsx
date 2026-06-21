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
import { howItWorks, offer, offerBenefits, riskReversal } from "@/lib/data";

const included = [
  "Réponse automatique à chaque appel manqué (texto en moins de 60 secondes)",
  "Réponse 24/7 aux messages web, SMS et réseaux sociaux",
  "Qualification des demandes et priorisation des urgences",
  "Prise et confirmation de rendez-vous",
  "Rappels automatiques avant chaque rendez-vous",
  "Relance après 24 h sans réponse",
  "Demande d’avis Google après le service",
  "Installation sur votre téléphone, votre site et votre agenda actuels",
  "Messages rédigés dans votre ton et validés par vous avant la mise en ligne"
];

export default function ReceptionistPage() {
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
          </div>
          <div className="hero-visual">
            <GooseMascot />
            <DemoDashboard />
          </div>
        </section>

        <section className="section proof-section">
          <ProofStrip />
        </section>

        <section className="section">
          <SectionHeader
            eyebrow="Ce que Goose fait pour vous"
            title="Une réceptionniste qui ne dort jamais."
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
            eyebrow="Ce qui est inclus"
            title="Un système complet, installé pour vous."
            text="Tout le suivi des demandes entrantes, configuré sur vos outils actuels et prêt à fonctionner."
          />
          <div className="panel">
            <ul className="check-list">
              {included.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <p style={{ marginTop: 18 }}>
              <strong>Installation simple et accompagnement inclus.</strong> On vous propose une
              solution claire et adaptée à vos besoins après une courte démo.{" "}
              <Link href="/tarifs" style={{ color: "var(--bronze-dark)", fontWeight: 700 }}>
                Voir nos forfaits
              </Link>
              .
            </p>
          </div>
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
            eyebrow="Pourquoi Goose"
            title="Pourquoi un outil québécois plutôt qu’une réceptionniste IA américaine traduite."
          />
          <WhyGoose />
        </section>

        <section className="section">
          <SectionHeader
            eyebrow="Comparaison honnête"
            title="Goose vs un outil IA générique du marché."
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
          />
          <HonestDisclaimers />
        </section>

        <section className="section">
          <SectionHeader eyebrow="Questions fréquentes" title="Vos questions, nos réponses." />
          <FaqList />
        </section>

        <section className="cta-band">
          <div>
            <p className="eyebrow">Prochaine étape</p>
            <h2>Voyons votre cas en 30 minutes.</h2>
          </div>
          <Link className="btn btn-primary" href="/demo">{offer.primaryCta}</Link>
        </section>
      </main>
      <Footer />
    </div>
  );
}
