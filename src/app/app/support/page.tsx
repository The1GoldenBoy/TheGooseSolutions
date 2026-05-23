import { AppShell } from "@/components/app-shell";

export default function SupportPage() {
  return (
    <AppShell active="Support">
      <section className="app-title">
        <h1>Support</h1>
        <p>Demandez de l’aide, une optimisation ou une nouvelle automatisation.</p>
      </section>
      <div className="split">
        <article className="form-card">
          <h3>Nouvelle demande</h3>
          <div className="form-grid">
            <label className="span-2"><span className="field-label">Sujet</span><input placeholder="Ex. Ajouter une relance après 7 jours" /></label>
            <label className="span-2"><span className="field-label">Priorité</span><select><option>Normal</option><option>Prioritaire</option></select></label>
            <label className="span-2"><span className="field-label">Message</span><textarea placeholder="Décrivez ce que vous voulez améliorer." /></label>
          </div>
          <button className="btn btn-primary" type="button" style={{ marginTop: 20 }}>Envoyer la demande</button>
        </article>
        <article className="panel">
          <h3>Demandes récentes</h3>
          <div className="list">
            {["Optimiser les suivis SMS", "Ajouter FAQ stationnement", "Connecter calendrier équipe"].map((item) => (
              <div className="list-row" key={item}>
                <strong>{item}</strong>
                <span>En cours</span>
                <span>Support</span>
                <small>Cette semaine</small>
              </div>
            ))}
          </div>
        </article>
      </div>
    </AppShell>
  );
}
