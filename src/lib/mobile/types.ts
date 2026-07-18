// Types partagés de Goose Mobile (PWA V1).
// Tout est local et scripté : aucune IA live, aucune donnée client réelle.

export type IndustryId =
  | "garage"
  | "salon"
  | "plomberie"
  | "resto"
  | "clinique"
  | "services-pro";

export interface Industry {
  id: IndustryId;
  label: string;
  /** Nom d'exemple utilisé si le vendeur n'entre pas le nom de la business. */
  placeholderBusiness: string;
}

export interface ScanInput {
  industry: IndustryId;
  businessName: string;
  employees: number;
  missedCallsPerWeek: number;
  clientValue: number;
}

export interface ScanEstimate {
  /** Pertes estimées par mois, arrondies. TOUJOURS présentée comme une estimation. */
  monthlyLoss: number;
  /** Portion estimée récupérable avec une réponse rapide. */
  recoverable: number;
  missedPerMonth: number;
}

export type SimSpeaker = "client" | "goose";

export interface SimMessage {
  speaker: SimSpeaker;
  /** Peut contenir {business}, remplacé par le nom de la business scannée. */
  text: string;
}

export interface SimScenario {
  industry: IndustryId;
  clientName: string;
  intro: string;
  messages: SimMessage[];
  outcome: string;
}

export interface CockpitActivity {
  time: string;
  summary: string;
  result: string;
  positive: boolean;
}

export interface CockpitDemoData {
  recoveredThisMonth: number;
  callsCaptured: number;
  appointmentsBooked: number;
  missedBeforeGoose: number;
  activity: CockpitActivity[];
}
