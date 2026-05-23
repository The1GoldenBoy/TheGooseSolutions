import { AppShell, StatCard, StatusBadge } from "@/components/app-shell";
import { appointments } from "@/lib/data";

export default function AppointmentsPage() {
  const days = ["Lundi", "Mardi", "Mercredi", "Jeudi", "Vendredi"];
  return (
    <AppShell active="Rendez-vous">
      <section className="app-title">
        <h1>Rendez-vous</h1>
        <p>Gérez les disponibilités, confirmations et rappels.</p>
      </section>
      <div className="stats-grid" style={{ gridTemplateColumns: "repeat(4, minmax(0, 1fr))" }}>
        <StatCard label="À venir" value="18" detail="7 jours" />
        <StatCard label="Confirmés" value="14" detail="rappels actifs" />
        <StatCard label="Rappels envoyés" value="31" detail="ce mois" />
        <StatCard label="No-shows" value="2" detail="à surveiller" />
      </div>
      <section className="panel" style={{ marginTop: 18 }}>
        <div className="button-row" style={{ marginTop: 0 }}>
          <button className="btn btn-primary">Vue semaine</button>
          <button className="btn btn-secondary">Vue mois</button>
          <button className="btn btn-secondary">Envoyer rappel</button>
        </div>
        <div className="calendar-week" style={{ marginTop: 18 }}>
          {days.map((day, i) => (
            <div className="day-column" key={day}>
              <strong>{day}</strong>
              {appointments[i] ? (
                <div className="appointment">
                  <small>{appointments[i][0]}</small>
                  <p>{appointments[i][1]}</p>
                  <StatusBadge>{appointments[i][3]}</StatusBadge>
                </div>
              ) : null}
            </div>
          ))}
        </div>
      </section>
    </AppShell>
  );
}
