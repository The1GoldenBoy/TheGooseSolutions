// Données DÉMO du cockpit Goose Mobile.
// V1 : tout est fictif et clairement étiqueté « Données démo » dans l'interface.
// On ne présente JAMAIS ces chiffres comme du temps réel à un client payant.

import type { CockpitDemoData } from "./types";

export const cockpitDemo: CockpitDemoData = {
  recoveredThisMonth: 4870,
  callsCaptured: 63,
  appointmentsBooked: 27,
  missedBeforeGoose: 41,
  activity: [
    {
      time: "Aujourd'hui · 16 h 12",
      summary: "Appel capté — demande de rendez-vous pour un changement de pneus",
      result: "RDV booké demain 9 h",
      positive: true
    },
    {
      time: "Aujourd'hui · 12 h 47",
      summary: "Appel capté pendant l'heure du dîner — question sur les heures d'ouverture",
      result: "Info donnée, client rappelé au calme",
      positive: true
    },
    {
      time: "Aujourd'hui · 8 h 03",
      summary: "Appel avant l'ouverture — déplacement d'un rendez-vous existant",
      result: "RDV déplacé à jeudi 16 h 30",
      positive: true
    },
    {
      time: "Hier · 19 h 21",
      summary: "Appel après la fermeture — nouvelle cliente référée par une amie",
      result: "RDV booké vendredi 10 h",
      positive: true
    },
    {
      time: "Hier · 14 h 05",
      summary: "Appel capté — demande de soumission, coordonnées prises",
      result: "Transféré à l'équipe pour suivi",
      positive: false
    },
    {
      time: "Hier · 9 h 38",
      summary: "Appel capté pendant que la ligne principale était occupée",
      result: "RDV booké lundi 13 h",
      positive: true
    }
  ]
};
