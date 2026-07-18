// Logique du Scanner Goose Mobile : calcul local + scénarios de simulation scriptés.
// Réutilise calculatorDefaults de src/lib/data.ts (même logique que le site).
// AUCUN appel réseau, AUCUNE IA live : tout est déterministe et étiqueté « estimation » / « Simulation ».

import { calculatorDefaults } from "@/lib/data";
import type { Industry, IndustryId, ScanEstimate, ScanInput, SimScenario } from "./types";

export const WEEKS_PER_MONTH = 4.33;

export const industries: Industry[] = [
  { id: "garage", label: "Garage / mécanique", placeholderBusiness: "Garage Tremblay" },
  { id: "salon", label: "Salon / esthétique", placeholderBusiness: "Studio Éclat" },
  { id: "plomberie", label: "Plomberie / électricité", placeholderBusiness: "Plomberie Nord-Sud" },
  { id: "resto", label: "Restaurant", placeholderBusiness: "Bistro du Coin" },
  { id: "clinique", label: "Clinique de services", placeholderBusiness: "Clinique Harmonie" },
  { id: "services-pro", label: "Services professionnels", placeholderBusiness: "Groupe Conseil Boréal" }
];

export function getIndustry(id: IndustryId): Industry {
  return industries.find((i) => i.id === id) ?? industries[0];
}

/**
 * Estimation locale des pertes mensuelles liées aux appels manqués.
 * Mêmes hypothèses que le calculateur du site (conversionRate, recaptureRate).
 * Le résultat est une ESTIMATION, jamais une promesse.
 */
export function estimateLoss(input: Pick<ScanInput, "missedCallsPerWeek" | "clientValue">): ScanEstimate {
  const missedPerMonth = Math.round(input.missedCallsPerWeek * WEEKS_PER_MONTH);
  const monthlyLoss = Math.round(
    missedPerMonth * calculatorDefaults.conversionRate * input.clientValue
  );
  const recoverable = Math.round(monthlyLoss * calculatorDefaults.recaptureRate);
  return { monthlyLoss, recoverable, missedPerMonth };
}

export function formatMoney(value: number): string {
  return new Intl.NumberFormat("fr-CA", {
    style: "currency",
    currency: "CAD",
    maximumFractionDigits: 0
  }).format(value);
}

// --- Scénarios de simulation scriptés par industrie ---
// {business} est remplacé par le nom entré au scan.
// Ton : concret, quotidien, zéro langage médical/légal, zéro promesse chiffrée.

const scenarios: Record<IndustryId, SimScenario> = {
  garage: {
    industry: "garage",
    clientName: "Marc",
    intro: "Vendredi 17 h 42 — le garage vient de fermer, un client appelle.",
    messages: [
      { speaker: "client", text: "Bonjour, mon char fait un bruit bizarre en avant, êtes-vous ouverts demain?" },
      { speaker: "goose", text: "Bonjour! Ici l'assistante de {business}. On est fermés là, mais je peux vous réserver une place demain matin. C'est quel genre de bruit — au freinage ou tout le temps?" },
      { speaker: "client", text: "Surtout quand je freine. Demain matin ça marcherait." },
      { speaker: "goose", text: "Parfait. J'ai une place à 8 h 30 ou à 10 h. Laquelle vous convient?" },
      { speaker: "client", text: "8 h 30." },
      { speaker: "goose", text: "C'est noté, Marc : demain 8 h 30 chez {business}, inspection des freins. Vous allez recevoir une confirmation par texto. À demain!" }
    ],
    outcome: "Rendez-vous pris pendant que le garage était fermé. Sans réponse, ce client appelait le prochain garage sur Google."
  },
  salon: {
    industry: "salon",
    clientName: "Julie",
    intro: "Mardi 12 h 15 — la styliste est en pleine coloration, le téléphone sonne.",
    messages: [
      { speaker: "client", text: "Allo! J'aimerais un rendez-vous coupe + coloration cette semaine, c'est possible?" },
      { speaker: "goose", text: "Bonjour! Ici l'assistante de {business}. Oui, certainement. Vous préférez en journée ou en soirée?" },
      { speaker: "client", text: "En soirée idéalement, après 17 h." },
      { speaker: "goose", text: "J'ai jeudi 17 h 30 ou vendredi 18 h pour coupe + coloration. Laquelle vous va?" },
      { speaker: "client", text: "Jeudi 17 h 30!" },
      { speaker: "goose", text: "Réservé, Julie : jeudi 17 h 30 chez {business}. Confirmation par texto dans une minute. Au plaisir!" }
    ],
    outcome: "Le rendez-vous s'est booké pendant que la styliste travaillait — sans interrompre la cliente en chaise."
  },
  plomberie: {
    industry: "plomberie",
    clientName: "Sylvain",
    intro: "Samedi 7 h 55 — l'équipe est sur la route, un appel entre.",
    messages: [
      { speaker: "client", text: "Bonjour, j'ai une fuite sous l'évier de la cuisine, ça coule pas mal. Vous pouvez venir aujourd'hui?" },
      { speaker: "goose", text: "Bonjour! Ici l'assistante de {business}. On va s'en occuper. D'abord : est-ce que vous êtes capable de fermer la valve sous l'évier pour limiter l'eau?" },
      { speaker: "client", text: "Oui, c'est fait, ça coule presque plus." },
      { speaker: "goose", text: "Parfait réflexe. Je peux vous mettre sur la tournée d'aujourd'hui : un technicien entre 13 h et 15 h. Quelle est votre adresse?" },
      { speaker: "client", text: "1225 rue des Érables, à Terrebonne." },
      { speaker: "goose", text: "C'est noté, Sylvain : passage entre 13 h et 15 h aujourd'hui. {business} vous texte quand le technicien est en route." }
    ],
    outcome: "Urgence qualifiée, adresse prise, client calmé — pendant que l'équipe restait concentrée sur le chantier."
  },
  resto: {
    industry: "resto",
    clientName: "Mélanie",
    intro: "Vendredi 18 h 20 — coup de feu en cuisine, le téléphone sonne dans le vide.",
    messages: [
      { speaker: "client", text: "Bonsoir, avez-vous une table pour 6 personnes ce soir vers 19 h 30?" },
      { speaker: "goose", text: "Bonsoir! Ici l'assistante de {business}. Pour 6 personnes, j'ai 19 h 45 ou 20 h 15 ce soir. Est-ce que 19 h 45 vous irait?" },
      { speaker: "client", text: "19 h 45 c'est parfait. C'est au nom de Mélanie." },
      { speaker: "goose", text: "Excellent, Mélanie : table pour 6 ce soir 19 h 45 chez {business}. Une occasion spéciale?" },
      { speaker: "client", text: "Oui, une fête d'anniversaire!" },
      { speaker: "goose", text: "C'est noté pour l'équipe — on prépare la table. À ce soir!" }
    ],
    outcome: "Une table de 6 réservée pendant le coup de feu, avec le détail qui fait la différence en salle."
  },
  clinique: {
    industry: "clinique",
    clientName: "Nathalie",
    intro: "Lundi 8 h 02 — la réception n'ouvre qu'à 9 h, une cliente appelle déjà.",
    messages: [
      { speaker: "client", text: "Bonjour, j'aimerais déplacer mon rendez-vous de mercredi, un imprévu au travail." },
      { speaker: "goose", text: "Bonjour! Ici l'assistante de {business}. Pas de souci, on regarde ça. Vous préférez plus tard cette semaine ou la semaine prochaine?" },
      { speaker: "client", text: "Cette semaine si possible, en fin de journée." },
      { speaker: "goose", text: "J'ai jeudi 16 h 30 ou vendredi 17 h. Laquelle vous arrange?" },
      { speaker: "client", text: "Jeudi 16 h 30, merci!" },
      { speaker: "goose", text: "C'est fait, Nathalie : votre rendez-vous est déplacé à jeudi 16 h 30 chez {business}. Confirmation envoyée par texto." }
    ],
    outcome: "Un déplacement géré avant même l'ouverture — pas d'appel manqué, pas de case vide à l'horaire."
  },
  "services-pro": {
    industry: "services-pro",
    clientName: "François",
    intro: "Mercredi 12 h 40 — toute l'équipe est en rencontre client, un prospect appelle.",
    messages: [
      { speaker: "client", text: "Bonjour, on m'a référé à vous pour un mandat. J'aimerais parler à quelqu'un cette semaine." },
      { speaker: "goose", text: "Bonjour! Ici l'assistante de {business}. Avec plaisir. Pour bien vous diriger : c'est pour quel type de mandat?" },
      { speaker: "client", text: "Un accompagnement pour la croissance de mon entreprise, on est une dizaine d'employés." },
      { speaker: "goose", text: "Parfait, c'est exactement le genre de dossier qu'on traite. Je peux vous réserver un appel découverte de 30 minutes : jeudi 10 h ou vendredi 14 h?" },
      { speaker: "client", text: "Jeudi 10 h." },
      { speaker: "goose", text: "Réservé, François : appel découverte jeudi 10 h avec {business}. Vous recevez l'invitation par courriel à l'instant." }
    ],
    outcome: "Un prospect référé qualifié et booké en 90 secondes — au lieu d'une boîte vocale qu'il n'aurait jamais rappelée."
  }
};

export function getScenario(industry: IndustryId, businessName: string): SimScenario {
  const base = scenarios[industry] ?? scenarios.garage;
  const name = businessName.trim() || getIndustry(industry).placeholderBusiness;
  return {
    ...base,
    messages: base.messages.map((m) => ({ ...m, text: m.text.replaceAll("{business}", name) }))
  };
}
