import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "The Goose Solutions | Assistants IA simples pour PME",
  description:
    "The Goose Solutions installe des assistants IA simples, élégants et automatisés pour aider les PME à répondre plus vite et mieux suivre leurs prospects."
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="fr-CA">
      <body>{children}</body>
    </html>
  );
}
