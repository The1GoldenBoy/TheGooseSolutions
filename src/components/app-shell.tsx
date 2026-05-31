import Link from "next/link";
import { Logo } from "@/components/brand";

const clientNav = [
  ["Tableau de bord", "/app"],
  ["Leads", "/app/leads"],
  ["Conversations", "/app/conversations"],
  ["Rendez-vous", "/app/rendez-vous"],
  ["Automatisations", "/app/automatisations"],
  ["Avis & réputation", "/app/avis"],
  ["Rapports", "/app/rapports"],
  ["Intégrations", "/app/integrations"],
  ["Paramètres", "/app/parametres"],
  ["Support", "/app/support"]
];

const adminNav = [
  ["Clients", "/admin#clients"],
  ["Projets", "/admin#projets"],
  ["Templates", "/admin#templates"],
  ["Automatisations", "/admin#automatisations"],
  ["Conversations supervisées", "/admin#conversations"],
  ["Rapports clients", "/admin#rapports"],
  ["Facturation", "/admin#facturation"],
  ["Support", "/admin#support"]
];

export function AppShell({
  children,
  active = "Tableau de bord",
  admin = false
}: {
  children: React.ReactNode;
  active?: string;
  admin?: boolean;
}) {
  const nav = admin ? adminNav : clientNav;
  return (
    <div className="app-shell">
      <aside className="sidebar">
        <Logo compact />
        <nav aria-label={admin ? "Navigation admin" : "Navigation client"}>
          {nav.map(([label, href]) => (
            <Link className={active === label ? "active" : ""} key={label} href={href}>
              <span>{label}</span>
            </Link>
          ))}
        </nav>
      </aside>
      <main className="app-main">
        <header className="app-header">
          <div>
            <p className="eyebrow">{admin ? "Portail admin interne" : "Portail client"}</p>
            <strong>{admin ? "The Goose Solutions HQ" : "Clinique Luma"}</strong>
          </div>
          <div className="app-actions">
            <input aria-label="Recherche" placeholder="Rechercher..." />
            <button className="btn btn-secondary">{admin ? "Nouveau client" : "Contacter support"}</button>
          </div>
        </header>
        {children}
      </main>
    </div>
  );
}

export function StatCard({ label, value, detail }: { label: string; value: string; detail: string }) {
  return (
    <article className="stat-card">
      <span>{label}</span>
      <strong>{value}</strong>
      <small>{detail}</small>
    </article>
  );
}

export function StatusBadge({ children }: { children: React.ReactNode }) {
  const value = String(children).toLowerCase();
  const positive = value.includes("actif") || value.includes("confirm") || value.includes("forte") || value.includes("gagn");
  return <span className={positive ? "status positive" : "status"}>{children}</span>;
}
