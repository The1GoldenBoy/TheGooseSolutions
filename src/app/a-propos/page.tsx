import Link from "next/link";
import { Footer, MarketingHeader, SectionHeader } from "@/components/brand";
import { method, values } from "@/lib/data";

export default function AboutPage() {
  return (
    <div className="page">
      <MarketingHeader />
      <main className="marketing-main">
        <section className="split">
          <SectionHeader
            eyebrow="À propos"
            title="Pourquoi The Goose Solutions ?"
            text="Nous avons créé The Goose Solutions pour rendre l’intelligence artificielle plus simple, plus humaine et plus utile aux entreprises. Notre mission est d’aider les PME à adopter des outils IA sans se perdre dans la complexité technique."
          />
          <div className="grid">
            {values.map(([title, text]) => (
              <article className="card" key={title}>
                <h3>{title}</h3>
                <p>{text}</p>
              </article>
            ))}
          </div>
        </section>
        <section className="section" style={{ paddingInline: 0 }}>
          <SectionHeader eyebrow="Notre approche" title="Installer, former, optimiser." />
          <div className="timeline">
            {[...method, "Formation"].map((step) => (
              <div key={step}>
                <h3>{step}</h3>
                <p>Un accompagnement clair, humain et mesurable.</p>
              </div>
            ))}
          </div>
        </section>
        <section className="cta-band" style={{ marginInline: 0 }}>
          <div>
            <p className="eyebrow">Simple et humain</p>
            <h2>Rendre l’IA plus simple pour votre entreprise.</h2>
          </div>
          <Link className="btn btn-primary" href="/demo">Réserver une démo</Link>
        </section>
      </main>
      <Footer />
    </div>
  );
}
