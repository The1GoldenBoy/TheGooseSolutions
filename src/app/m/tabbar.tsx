"use client";

// Barre de navigation basse de Goose Mobile (client : état actif via pathname).

import Link from "next/link";
import { usePathname } from "next/navigation";

const tabs = [
  {
    href: "/m",
    label: "Accueil",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
        <path d="M3 11.5 12 4l9 7.5" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M5.5 10v9h13v-9" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    )
  },
  {
    href: "/m/scan",
    label: "Scanner",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
        <circle cx="11" cy="11" r="6.5" />
        <path d="m16 16 4.5 4.5" strokeLinecap="round" />
      </svg>
    )
  },
  {
    href: "/m/cockpit",
    label: "Cockpit",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
        <path d="M4 19V9m5.5 10V5m5.5 14v-7m5 7V8" strokeLinecap="round" />
      </svg>
    )
  },
  {
    href: "/m/modules",
    label: "Modules",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
        <rect x="4" y="4" width="7" height="7" rx="2" />
        <rect x="13" y="4" width="7" height="7" rx="2" />
        <rect x="4" y="13" width="7" height="7" rx="2" />
        <rect x="13" y="13" width="7" height="7" rx="2" />
      </svg>
    )
  }
];

export function TabBar() {
  const pathname = usePathname();

  return (
    <nav className="gm-tabbar" aria-label="Navigation Goose Mobile">
      {tabs.map((tab) => {
        const active = tab.href === "/m" ? pathname === "/m" : pathname.startsWith(tab.href);
        return (
          <Link
            key={tab.href}
            href={tab.href}
            className={`gm-tab${active ? " gm-tab-active" : ""}`}
            aria-current={active ? "page" : undefined}
          >
            {tab.icon}
            {tab.label}
          </Link>
        );
      })}
    </nav>
  );
}
