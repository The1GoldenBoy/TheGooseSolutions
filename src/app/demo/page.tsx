import { Footer, GooseMascot, MarketingHeader, SectionHeader } from "@/components/brand";
import { DemoForm } from "@/components/demo-form";

export default function DemoPage() {
  return (
    <div className="page">
      <MarketingHeader />
      <main className="marketing-main">
        <SectionHeader
          eyebrow="Réserver une démo"
          title="Découvrez comment Goose peut transformer votre entreprise."
          text="Une rencontre de 30 minutes, sans engagement, pour identifier vos suivis à automatiser en premier."
        />
        <div className="split">
          <DemoForm />
          <aside className="form-card">
            <GooseMascot />
            <h3>Exemple de disponibilités</h3>
            <p className="calendar-note">
              Ce calendrier est un aperçu. La date exacte de la rencontre est confirmée par courriel
              après votre demande.
            </p>
            <div className="calendar" aria-label="Exemple de calendrier démo">
              {Array.from({ length: 28 }, (_, i) => (
                <span className={i === 16 ? "selected" : ""} key={i}>{i + 1}</span>
              ))}
            </div>
            <h3 style={{ marginTop: 24 }}>Exemples d’heures</h3>
            <div className="button-row">
              {["9:30", "11:00", "13:30", "15:00"].map((time) => (
                <button className="btn btn-secondary" key={time} type="button">{time}</button>
              ))}
            </div>
            <p><strong>Durée :</strong> 30 minutes. <strong>Aucun engagement.</strong></p>
          </aside>
        </div>
      </main>
      <Footer />
    </div>
  );
}
