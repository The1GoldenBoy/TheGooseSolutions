import type { Metadata, Viewport } from "next";
import Link from "next/link";
import "./mobile.css";
import { TabBar } from "./tabbar";

export const metadata: Metadata = {
  title: "Goose Mobile | The Goose Solutions",
  description:
    "Le cockpit Goose : scanner d'appels manqués, simulation de réceptionniste IA et suivi de ce que Goose récupère pour votre PME.",
  manifest: "/manifest.webmanifest",
  robots: { index: false, follow: false },
  appleWebApp: {
    capable: true,
    title: "Goose Mobile",
    statusBarStyle: "black-translucent"
  },
  icons: {
    icon: "/goose-mobile-icon.svg",
    apple: "/goose-mobile-icon.svg"
  }
};

export const viewport: Viewport = {
  themeColor: "#2b2017",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover"
};

export default function MobileLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <div className="gm-shell">
      <header className="gm-header">
        <Link href="/m" className="gm-wordmark">
          Goose
          <small>Mobile</small>
        </Link>
      </header>
      {children}
      <TabBar />
    </div>
  );
}
