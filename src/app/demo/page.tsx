import { Footer, GooseMascot, MarketingHeader, SectionHeader } from "@/components/brand";

const fields = [
  "Prénom",
  "Nom",
  "Courriel professionnel",
  "Téléphone",
  "Entreprise",
  "Site web",
  "Secteur d’activité",
  "Nombre d’employés"
];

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
          <form className="form-card">
            <div className="form-grid">
              {fields.map((field) => (
                <label key={field}>
                  <span className="field-label">{field}</span>
                  <input placeholder={field} />
                </label>
              ))}
              <label className="span-2">
                <span className="field-label">Objectif principal</span>
                <select defaultValue="">
                  <option value="" disabled>Choisir un objectif</option>
                  <option>Répondre plus vite aux prospects</option>
                  <option>Automatiser les relances</option>
                  <option>Réserver plus de rendez-vous</option>
                  <option>Centraliser les conversations</option>
                </select>
              </label>
              <label className="span-2">
                <span className="field-label">Message</span>
                <textarea placeholder="Décrivez vos suivis, rendez-vous ou outils actuels." />
              </label>
              <label className="span-2">
                <span className="field-label">Consentement</span>
                <input placeholder="J’accepte d’être contacté par The Goose Solutions." />
              </label>
            </div>
            <button className="btn btn-primary" type="button" style={{ marginTop: 22 }}>Réserver une démo</button>
          </form>
          <aside className="form-card">
            <GooseMascot />
            <h3>Choix de date</h3>
            <div className="calendar" aria-label="Calendrier démo">
              {Array.from({ length: 28 }, (_, i) => (
                <span className={i === 16 ? "selected" : ""} key={i}>{i + 1}</span>
              ))}
            </div>
            <h3 style={{ marginTop: 24 }}>Choix d’heure</h3>
            <div className="button-row">
              {["9:30", "11:00", "13:30", "15:00"].map((time) => (
                <button className="btn btn-secondary" key={time}>{time}</button>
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
