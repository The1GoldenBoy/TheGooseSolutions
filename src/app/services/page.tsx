import Link from "next/link";
import { Footer, MarketingHeader, SectionHeader } from "@/components/brand";
import { services } from "@/lib/data";

export default function ServicesPage() {
  return (
    <div className="page">
      <MarketingHeader />
      <main className="marketing-main">
        <SectionHeader
          eyebrow="Services"
          title="Nos services IA pour entreprises."
          text="Des automatisations simples, élégantes et utiles pour améliorer votre service client et alléger vos opérations."
        />
        <div className="grid grid-3">
          {services.map((service) => (
            <article className="service-card" key={service.title}>
              <div className="icon">⌁</div>
              <small>{service.metric}</small>
              <h3>{service.title}</h3>
              <p>{service.text}</p>
            </article>
          ))}
        </div>
        <section className="cta-band" style={{ marginInline: 0 }}>
          <div>
            <p className="eyebrow">Audit rapide</p>
            <h2>Voyons ce que Goose peut automatiser cette semaine.</h2>
          </div>
          <Link className="btn btn-primary" href="/demo">Réserver une démo</Link>
        </section>
      </main>
      <Footer />
    </div>
  );
}
