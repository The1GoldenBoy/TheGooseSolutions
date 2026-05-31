import Link from "next/link";
import { DemoDashboard, Footer, GooseMascot, MarketingHeader, SectionHeader } from "@/components/brand";
import { benefits, brand, method, services } from "@/lib/data";

export default function HomePage() {
  return (
    <div className="page">
      <MarketingHeader />
      <main>
        <section className="hero">
          <div className="hero-copy">
            <p className="eyebrow">Agence IA pour PME de services</p>
            <h1>{brand.slogan}</h1>
            <p className="lead">{brand.subSlogan}</p>
            <p>{brand.positioning}</p>
            <div className="hero-actions">
              <Link className="btn btn-primary" href="/demo">Réserver une démo</Link>
              <Link className="btn btn-secondary" href="/solutions">Voir les solutions</Link>
            </div>
          </div>
          <div className="hero-visual">
            <GooseMascot />
            <DemoDashboard />
          </div>
        </section>

        <section className="section">
          <SectionHeader eyebrow="Ce que Goose automatise" title="Des suivis simples, visibles et fiables." />
          <div className="grid grid-4">
            {services.slice(0, 4).map((service) => (
              <article className="service-card" key={service.title}>
                <div className="icon">⌁</div>
                <h3>{service.title}</h3>
                <p>{service.text}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="section split">
          <SectionHeader
            eyebrow="Pourquoi c’est utile"
            title="Répondez mieux sans ajouter de pression à votre équipe."
            text="Goose aide à transformer les demandes entrantes en prochaines actions claires."
          />
          <div className="grid grid-2">
            {benefits.map((benefit) => (
              <article className="card" key={benefit}>
                <small>Bénéfice</small>
                <h3>{benefit}</h3>
                <p>Un flux plus clair pour les entrepreneurs qui veulent servir leurs clients au lieu de courir après les suivis.</p>
              </article>
            ))}
          </div>
        </section>

        <section className="section">
          <SectionHeader eyebrow="Comment ça fonctionne" title="Une méthode simple, sans complexité technique." />
          <div className="timeline">
            {method.map((step) => (
              <div key={step}>
                <h3>{step}</h3>
                <p>Une étape courte, concrète et orientée résultat pour votre PME.</p>
              </div>
            ))}
          </div>
        </section>

        <section className="cta-band">
          <div>
            <p className="eyebrow">Prochaine étape</p>
            <h2>Prêt à faire travailler l’IA pour vous ?</h2>
          </div>
          <Link className="btn btn-primary" href="/demo">Planifier une démo</Link>
        </section>
      </main>
      <Footer />
    </div>
  );
}
