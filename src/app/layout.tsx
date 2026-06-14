import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "The Goose Solutions | Réceptionniste IA pour PME québécoises",
  description:
    "Ne manquez plus jamais un client. Goose répond à chaque appel manqué, message et formulaire en moins de 60 secondes, 24/7 — pour les cliniques, medspas et services à domicile du Québec."
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="fr-CA">
      <body>{children}</body>
    </html>
  );
}
