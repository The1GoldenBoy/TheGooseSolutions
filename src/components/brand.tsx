import Link from "next/link";
import {
  brand,
  brandVisuals,
  compareTable,
  faqs,
  honestDisclaimers,
  proofPoints,
  riskReversal,
  whyGoose
} from "@/lib/data";

export function Feather({ className = "" }: { className?: string }) {
  return (
    <svg className={`feather ${className}`} viewBox="0 0 80 42" aria-hidden="true">
      <path
        d="M69 3C44 5 22 16 8 38c23-3 47-12 61-35Z"
        fill="currentColor"
        opacity="0.92"
      />
      <path d="M14 35C29 24 42 17 65 4" fill="none" stroke="#F5EBDD" strokeWidth="2" />
      <path d="M30 25l-3-10M42 20l-2-11M52 14l-1-8" stroke="#F5EBDD" strokeWidth="1.4" />
    </svg>
  );
}

export function Logo({ compact = false }: { compact?: boolean }) {
  return (
    <Link href="/" className={compact ? "logo logo-compact" : "logo"} aria-label="The Goose Solutions">
      <span className="logo-bird">
        <GoosePortrait small />
      </span>
      <span className="logo-copy">
        <span className="goose-word">GOOSE</span>
        <span className="logo-lines">
          <span />
          <Feather />
          <span />
        </span>
        <span className="logo-sub">THE GOOSE SOLUTIONS</span>
      </span>
    </Link>
  );
}

export function GoosePortrait({ small = false }: { small?: boolean }) {
  return (
    <svg className={small ? "goose-portrait small" : "goose-portrait"} viewBox="0 0 260 260" role="img" aria-label="Goose, mascotte de The Goose Solutions">
      <defs>
        <radialGradient id="gooseFeather" cx="45%" cy="30%" r="70%">
          <stop offset="0%" stopColor="#fffaf2" />
          <stop offset="58%" stopColor="#f7efe2" />
          <stop offset="100%" stopColor="#e6d6bf" />
        </radialGradient>
        <linearGradient id="beak" x1="0" x2="1">
          <stop stopColor="#F2A12B" />
          <stop offset="1" stopColor="#d98412" />
        </linearGradient>
      </defs>
      <ellipse cx="130" cy="130" rx="102" ry="116" fill="none" stroke="#A88642" strokeWidth="8" />
      <path d="M105 228C86 185 85 150 112 119c30-33 82-20 92 23 7 33-7 68-37 86Z" fill="url(#gooseFeather)" />
      <path d="M76 136c-5-46 21-85 67-89 38-3 67 21 76 58 4 19 1 36-8 51-21 34-77 31-111 4-12-10-20-18-24-24Z" fill="url(#gooseFeather)" />
      <path d="M103 49c5-22 22-35 42-42-8 12-12 22-12 33 13-18 31-25 51-27-11 12-19 25-22 39 12-9 25-12 39-11-12 8-22 18-29 31" fill="#fff8ec" />
      <path d="M143 129c34-21 83-12 99 11 9 12 3 28-13 31-31 6-69-6-94-23-12-8-9-12 8-19Z" fill="url(#beak)" />
      <path d="M165 147c22 10 45 13 68 8" stroke="#a55d09" strokeWidth="5" strokeLinecap="round" opacity="0.55" />
      <ellipse cx="119" cy="103" rx="17" ry="23" fill="#fff" />
      <ellipse cx="174" cy="100" rx="17" ry="23" fill="#fff" />
      <circle cx="121" cy="107" r="10" fill="#2b1a10" />
      <circle cx="176" cy="104" r="10" fill="#2b1a10" />
      <circle cx="124" cy="102" r="4" fill="#fff" />
      <circle cx="179" cy="99" r="4" fill="#fff" />
      <path d="M95 77c13-12 26-12 38-3M158 73c16-9 31-6 42 8" stroke="#2a1c16" strokeWidth="10" strokeLinecap="round" />
      <path d="M108 162c22 18 62 21 88 2" stroke="#bc7413" strokeWidth="5" strokeLinecap="round" fill="none" />
    </svg>
  );
}

export function GooseMascot() {
  return (
    <div className="mascot-scene" aria-label="Mascotte Goose souriante">
      <GoosePortrait />
      <div className="mascot-note">
        <span>Assistant IA Goose</span>
        <strong>Simple, humain, toujours disponible.</strong>
      </div>
    </div>
  );
}

export function MarketingHeader() {
  const nav = [
    ["Accueil", "/"],
    ["Réceptionniste IA", "/receptionniste-ia"],
    ["Services", "/services"],
    ["Forfaits", "/tarifs"],
    ["À propos", "/a-propos"]
  ];
  return (
    <header className="site-header">
      <Logo compact />
      <nav className="site-nav" aria-label="Navigation principale">
        {nav.map(([label, href]) => (
          <Link key={href} href={href}>
            {label}
          </Link>
        ))}
      </nav>
      <Link className="btn btn-primary" href="/demo">
        Réserver une démo
      </Link>
    </header>
  );
}

export function Footer() {
  return (
    <footer className="footer">
      <Logo compact />
      <p>{brand.positioning}</p>
      <div>
        <Link href="/receptionniste-ia">Réceptionniste IA</Link>
        <Link href="/services">Services</Link>
        <Link href="/tarifs">Forfaits</Link>
        <Link href="/demo">Réserver une démo</Link>
        <Link href="/politique-de-confidentialite">Confidentialité</Link>
      </div>
    </footer>
  );
}

export function SectionHeader({
  eyebrow,
  title,
  text
}: {
  eyebrow: string;
  title: string;
  text?: string;
}) {
  return (
    <div className="section-header">
      <p className="eyebrow">{eyebrow}</p>
      <h2>{title}</h2>
      {text ? <p>{text}</p> : null}
    </div>
  );
}

export function DemoDashboard() {
  return (
    <div className="demo-dashboard">
      <div className="demo-top">
        <span />
        <span />
        <span />
      </div>
      <div className="demo-grid">
        <div className="demo-card wide">
          <small>Lead prioritaire</small>
          <strong>Commerce Luma</strong>
          <p>Réponse envoyée. Rendez-vous proposé jeudi.</p>
        </div>
        <div className="demo-card">
          <small>Taux de réponse</small>
          <strong>91%</strong>
        </div>
        <div className="demo-card">
          <small>RDV confirmés</small>
          <strong>32</strong>
        </div>
        <div className="demo-card chart">
          <i />
          <i />
          <i />
          <i />
        </div>
      </div>
    </div>
  );
}

export function BrandImageStack() {
  return (
    <div className="brand-image-stack" aria-label="Aperçu des visuels Goose">
      {brandVisuals.slice(0, 3).map((visual, index) => (
        <img
          key={visual.src}
          src={visual.src}
          alt={visual.alt}
          className={`brand-stack-image image-${index + 1}`}
        />
      ))}
    </div>
  );
}

export function BrandGallery() {
  return (
    <div className="brand-gallery" aria-label="Galerie de visuels The Goose Solutions">
      {brandVisuals.map((visual, index) => (
        <figure key={visual.src} className="brand-gallery-card">
          <img src={visual.src} alt={visual.alt} loading="lazy" />
          <figcaption>Direction visuelle {String(index + 1).padStart(2, "0")}</figcaption>
        </figure>
      ))}
    </div>
  );
}

export function ProofStrip() {
  return (
    <div className="proof-strip" aria-label="Repères de l’offre">
      {proofPoints.map(([value, label]) => (
        <div className="proof-item" key={label}>
          <strong>{value}</strong>
          <span>{label}</span>
        </div>
      ))}
    </div>
  );
}

export function WhyGoose() {
  return (
    <div className="grid grid-2">
      {whyGoose.map((point) => (
        <article className="card" key={point.title}>
          <small>Pourquoi Goose</small>
          <h3>{point.title}</h3>
          <p>{point.text}</p>
        </article>
      ))}
    </div>
  );
}

export function CompareTable() {
  return (
    <div className="panel compare-panel" role="table" aria-label="Comparaison Goose et outil générique">
      <div className="compare-row compare-head" role="row">
        <span role="columnheader">Critère</span>
        <span role="columnheader">Goose</span>
        <span role="columnheader">Outil IA générique</span>
      </div>
      {compareTable.map((row) => (
        <div className="compare-row" key={row.criterion} role="row">
          <span className="compare-criterion" role="cell">{row.criterion}</span>
          <span className="compare-goose" role="cell">
            <strong aria-hidden="true">✓ </strong>
            {row.goose}
          </span>
          <span className="compare-generic" role="cell">{row.generic}</span>
        </div>
      ))}
      <p className="compare-note">
        Aucune marque concurrente nommée : on décrit ce qu’on voit publiquement sur le marché.
        Les chiffres et garanties promis ailleurs ne sont jamais transposés ici sans preuve.
      </p>
    </div>
  );
}

export function RiskReversal() {
  return (
    <div className="grid grid-3 risk-grid">
      {riskReversal.options.map((opt) => (
        <article className="card" key={opt.title}>
          <small>Sans engagement</small>
          <h3>{opt.title}</h3>
          <p>{opt.text}</p>
        </article>
      ))}
    </div>
  );
}

export function HonestDisclaimers() {
  return (
    <ul className="check-list disclaimers-list" aria-label="Ce qu’on ne promet pas">
      {honestDisclaimers.map((line) => (
        <li key={line}>{line}</li>
      ))}
    </ul>
  );
}

export function FaqList() {
  return (
    <div className="faq-list">
      {faqs.map((item) => (
        <details className="faq-item" key={item.q}>
          <summary>{item.q}</summary>
          <p>{item.a}</p>
        </details>
      ))}
    </div>
  );
}
