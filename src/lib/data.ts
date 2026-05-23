export const brand = {
  name: "The Goose Solutions",
  visualName: "GOOSE",
  slogan: "Simple. Élégant. Automatisé.",
  subSlogan: "Des assistants IA qui travaillent pendant que vous servez vos clients.",
  positioning:
    "The Goose Solutions aide les PME à répondre plus vite, automatiser leurs suivis et transformer plus de demandes en rendez-vous — sans complexité technique."
};

export const services = [
  {
    title: "Réceptionniste IA",
    text: "Répond aux messages 24/7, qualifie les demandes et capture chaque opportunité.",
    metric: "Réponse instantanée"
  },
  {
    title: "Relances automatiques",
    text: "Relance les prospects au bon moment par courriel, SMS ou WhatsApp.",
    metric: "Suivis réguliers"
  },
  {
    title: "Prise de rendez-vous",
    text: "Propose, confirme et rappelle les rendez-vous automatiquement.",
    metric: "Agenda plus clair"
  },
  {
    title: "Avis et réputation",
    text: "Demande des avis clients et aide à renforcer votre crédibilité en ligne.",
    metric: "Confiance accrue"
  },
  {
    title: "Réactivation clients",
    text: "Réengage les anciens clients avec des campagnes ciblées.",
    metric: "Opportunités dormantes"
  },
  {
    title: "Intégrations CRM & outils",
    text: "Connecte vos outils existants pour centraliser les conversations et les suivis.",
    metric: "Moins de friction"
  }
];

export const benefits = [
  "Répondez plus vite",
  "Moins de suivis oubliés",
  "Plus de rendez-vous qualifiés",
  "Plus de temps pour vos clients"
];

export const method = ["Audit", "Installation", "Automatisation", "Optimisation"];

export const values = [
  ["Simple", "L’IA doit être claire, accessible et utile."],
  ["Élégant", "Des solutions bien pensées, propres et faciles à utiliser."],
  ["Automatisé", "Moins de tâches répétitives, plus de temps pour les clients."],
  ["Humain", "L’IA assiste votre équipe, elle ne la remplace pas."],
  ["Mesurable", "Chaque solution doit produire un résultat concret."]
] as const;

export const sectors = [
  {
    title: "Services à domicile",
    challenge: "Beaucoup de demandes, peu de temps pour répondre.",
    automation: "Réponse instantanée, qualification du besoin et prise de rendez-vous.",
    result: "Plus de rendez-vous, moins d’appels manqués."
  },
  {
    title: "Cliniques et bien-être",
    challenge: "Clients exigeants, planning chargé.",
    automation: "Réponse 24/7, préqualification, rappels automatiques.",
    result: "Meilleure expérience client, moins d’annulations."
  },
  {
    title: "Immobilier",
    challenge: "Les leads arrivent vite et exigent une réponse rapide.",
    automation: "Qualification des acheteurs/vendeurs, suivi et réservation d’appel.",
    result: "Des prospects mieux priorisés et plus de suivis complétés."
  },
  {
    title: "Cabinets professionnels",
    challenge: "Trop de questions répétitives et de suivis administratifs.",
    automation: "Préqualification, prise de rendez-vous, FAQ et rappel documentaire.",
    result: "Une première réponse professionnelle et moins de tâches manuelles."
  },
  {
    title: "PME locales",
    challenge: "Les demandes passent par trop de canaux différents.",
    automation: "Centralisation des conversations et notification équipe.",
    result: "Un suivi plus simple et moins d’occasions perdues."
  },
  {
    title: "Autres industries",
    challenge: "Chaque entreprise a ses propres processus répétitifs.",
    automation: "Audit rapide, workflow adapté et tableau de bord clair.",
    result: "Des gains concrets sans construire un système compliqué."
  }
];

export const pricing = [
  {
    name: "Goose Starter",
    badge: "Pour démarrer",
    setup: "à partir de 490 $",
    monthly: "à partir de 390 $ / mois",
    items: [
      "1 assistant IA personnalisé",
      "Automatisations essentielles",
      "Formulaire et capture de leads",
      "Prise de rendez-vous",
      "Support par courriel",
      "Tableau de bord standard"
    ]
  },
  {
    name: "Goose Growth",
    badge: "Le meilleur équilibre",
    setup: "à partir de 990 $",
    monthly: "à partir de 790 $ / mois",
    featured: true,
    items: [
      "3 assistants IA personnalisés",
      "Relances automatiques avancées",
      "Avis et réputation",
      "Intégrations standards",
      "Tableau de bord avancé",
      "Support prioritaire"
    ]
  },
  {
    name: "Goose Scale",
    badge: "Pour croître",
    setup: "à partir de 1 990 $",
    monthly: "à partir de 1 490 $ / mois",
    items: [
      "Assistants IA illimités",
      "Automatisations sur mesure",
      "Intégrations avancées & API",
      "Tableau de bord personnalisé",
      "Support dédié",
      "Optimisation mensuelle"
    ]
  }
];

export const clientStats = [
  ["Conversations", "124", "+14 cette semaine"],
  ["Rendez-vous confirmés", "32", "6 à venir"],
  ["Leads qualifiés", "47", "12 à relancer"],
  ["Taux de réponse", "91%", "délai moyen réduit"],
  ["Avis obtenus", "18", "4 demandes en attente"],
  ["Temps économisé", "22 h", "estimation mensuelle"]
] as const;

export const conversations = [
  {
    name: "Marie Tremblay",
    company: "Clinique Luma",
    channel: "Site web",
    status: "Nouveau",
    priority: "Élevé",
    need: "Consultation bien-être",
    last: "il y a 8 min"
  },
  {
    name: "David Caron",
    company: "Toiture Nord",
    channel: "SMS",
    status: "Qualifié",
    priority: "Moyen",
    need: "Estimation urgente",
    last: "il y a 24 min"
  },
  {
    name: "Sophie Lavoie",
    company: "Courtier local",
    channel: "Instagram",
    status: "Rendez-vous proposé",
    priority: "Élevé",
    need: "Acheteur premier condo",
    last: "il y a 41 min"
  },
  {
    name: "Marc Gagnon",
    company: "Garage Central",
    channel: "Courriel",
    status: "En attente",
    priority: "Bas",
    need: "Rappel entretien",
    last: "hier"
  }
];

export const leads = [
  ["Marie Tremblay", "Clinique Luma", "Site web", "Consultation bien-être", "88", "Nouveau", "8 min", "Répondre maintenant"],
  ["David Caron", "Toiture Nord", "SMS", "Estimation toiture", "76", "Qualifié", "24 min", "Proposer un rendez-vous"],
  ["Sophie Lavoie", "Lavoie Immobilier", "Instagram", "Achat condo", "81", "Rendez-vous proposé", "41 min", "Confirmer disponibilité"],
  ["Marc Gagnon", "Garage Central", "Courriel", "Entretien véhicule", "54", "Contacté", "hier", "Relancer demain"],
  ["Nadia Pelletier", "Spa Boréal", "Formulaire", "Forfait corporatif", "72", "Qualifié", "2 jours", "Envoyer détails"]
] as const;

export const pipeline = [
  "Nouveau",
  "Contacté",
  "Qualifié",
  "Rendez-vous proposé",
  "Rendez-vous confirmé",
  "Gagné",
  "Perdu"
];

export const automations = [
  ["Réponse aux nouveaux leads", "Actif", "Nouveau formulaire", "Répondre + qualifier", "il y a 12 min", "3 leads traités"],
  ["Relance après 24h sans réponse", "Actif", "Aucune réponse", "Courriel + SMS", "il y a 1 h", "2 relances"],
  ["Rappel de rendez-vous", "Actif", "24h avant RDV", "SMS de rappel", "ce matin", "6 rappels"],
  ["Demande d’avis après service", "Actif", "Service terminé", "Lien avis Google", "hier", "4 demandes"],
  ["Réactivation anciens clients", "Pause", "90 jours inactif", "Campagne ciblée", "vendredi", "En révision"],
  ["Notification équipe", "Actif", "Lead prioritaire", "Alerte interne", "il y a 8 min", "1 alerte"]
] as const;

export const appointments = [
  ["Lun 9:30", "Clinique Luma", "Démo automatisation", "Confirmé"],
  ["Mar 13:00", "Toiture Nord", "Qualification besoin", "Rappel envoyé"],
  ["Mer 10:15", "Spa Boréal", "Présentation Growth", "À confirmer"],
  ["Jeu 15:45", "Garage Central", "Suivi avis", "Confirmé"]
] as const;

export const integrations = [
  "GoHighLevel",
  "Google Calendar",
  "Gmail",
  "Outlook",
  "Facebook",
  "Instagram",
  "WhatsApp",
  "Stripe",
  "Zapier",
  "Make",
  "CRM externe",
  "Formulaires web"
];

export const adminClients = [
  ["Clinique Luma", "Goose Growth", "En installation", "Santé forte", "790 $", "Connecter Google Calendar"],
  ["Toiture Nord", "Goose Starter", "Live", "À surveiller", "390 $", "Optimiser relances"],
  ["Spa Boréal", "Goose Growth", "Live", "Santé forte", "790 $", "Proposer avis avancés"],
  ["Garage Central", "Goose Starter", "Pilote", "Risque faible", "390 $", "Finaliser FAQ"]
] as const;

export const adminTemplates = [
  ["Services à domicile", "Réponse rapide + estimation + rappel", "Starter/Growth"],
  ["Clinique", "Préqualification + rappel RDV + avis", "Growth"],
  ["Immobilier", "Lead scoring + suivi acheteur/vendeur", "Growth/Scale"],
  ["Cabinet professionnel", "FAQ + rendez-vous + documents", "Starter/Growth"]
] as const;
