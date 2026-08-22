import Link from "next/link";
import { Footer, MarketingHeader, SectionHeader } from "@/components/brand";
import { sectors } from "@/lib/data";

export default function SolutionsPage() {
  return (
    <div className="page">
      <MarketingHeader />
      <main className="marketing-main">
        <SectionHeader
          eyebrow="Solutions IA"
          title="Des solutions IA simples pour vos équipes."
          text="Nous aidons les entreprises à répondre plus vite, qualifier leurs demandes et générer plus de rendez-vous — sans complexité technique."
        />
        <div className="grid grid-3">
          {sectors.map((sector) => (
            <article className="sector-card" key={sector.title}>
              <h3>{sector.title}</h3>
              <p><strong>Défi.</strong> {sector.challenge}</p>
              <p><strong>Automatisation.</strong> {sector.automation}</p>
              <p><strong>Résultat attendu.</strong> {sector.result}</p>
            </article>
          ))}
        </div>
        <section className="cta-band" style={{ marginInline: 0 }}>
          <div>
            <p className="eyebrow">Adapté à votre secteur</p>
            <h2>Trouvez la solution adaptée à votre entreprise.</h2>
          </div>
          <Link className="btn btn-primary" href="/demo">Réserver une démo</Link>
        </section>
      </main>
      <Footer />
    </div>
  );
}
