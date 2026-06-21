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
    text: "Répond à chaque appel manqué et message en moins de 60 secondes, 24/7, et qualifie la demande.",
    metric: "Réponse en < 60 s"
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

export const brandVisuals = Array.from({ length: 24 }, (_, index) => ({
  src: `/the-goose-solutions/goose-visual-${String(index + 1).padStart(2, "0")}.png`,
  alt: `Visuel de marque The Goose Solutions ${index + 1}`
}));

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
    title: "Services à rendez-vous",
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
    summary: "Un assistant et les automatisations essentielles pour ne plus manquer de demandes.",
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
    badge: "Le plus populaire",
    featured: true,
    summary: "Plus de suivis, d’avis et d’intégrations pour les PME établies.",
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
    badge: "Pour aller plus loin",
    summary: "Une solution sur mesure pour les organisations avec plusieurs services.",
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
    company: "Commerce Luma",
    channel: "Site web",
    status: "Nouveau",
    priority: "Élevé",
    need: "Demande de service",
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
  ["Marie Tremblay", "Commerce Luma", "Site web", "Demande de service", "88", "Nouveau", "8 min", "Répondre maintenant"],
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
  ["Lun 9:30", "Commerce Luma", "Démo automatisation", "Confirmé"],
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
  ["Commerce Luma", "Goose Growth", "En installation", "Demande forte", "Sur mesure", "Connecter Google Calendar"],
  ["Toiture Nord", "Goose Starter", "Live", "À surveiller", "Sur mesure", "Optimiser relances"],
  ["Spa Boréal", "Goose Growth", "Live", "Demande forte", "Sur mesure", "Proposer avis avancés"],
  ["Garage Central", "Goose Starter", "Pilote", "Risque faible", "Sur mesure", "Finaliser FAQ"]
] as const;

export const adminTemplates = [
  ["Services à domicile", "Réponse rapide + estimation + rappel", "Starter/Growth"],
  ["Services à rendez-vous", "Préqualification + rappel RDV + avis", "Growth"],
  ["Immobilier", "Lead scoring + suivi acheteur/vendeur", "Growth/Scale"],
  ["Cabinet professionnel", "FAQ + rendez-vous + documents", "Starter/Growth"]
] as const;

// --- Offre signature : Réceptionniste IA / appels manqués ---
// Copy de première passe — optimisée ensuite via le tournoi de copy.
export const offer = {
  eyebrow: "Réceptionniste IA en français du Québec — pour PME locales et services à rendez-vous",
  headline: "Chaque appel manqué peut devenir une occasion perdue.",
  subhead:
    "Goose répond à chaque appel manqué, message et formulaire en moins de 60 secondes, en français du Québec — 24/7, même quand votre équipe est occupée.",
  paragraph:
    "Le téléphone sonne pendant que vous avez les mains pleines, et une demande sans réponse rapide se refroidit vite. Goose s’installe sur vos outils actuels et répond à votre place en moins de 60 secondes, qualifie la demande et l’amène jusqu’au rendez-vous. Et si la personne préfère parler à un humain, le système vous la signale comme prioritaire au lieu de la laisser tomber.",
  proofLine:
    "On vous montre le système répondre en direct, sur votre propre numéro de démo, avant que vous payiez quoi que ce soit. Vous voyez la vraie conversation — en français du Québec, pas une traduction automatique d’un outil américain.",
  primaryCta: "Réserver une démo de 30 min",
  secondaryCta: "Estimer votre potentiel"
};

export const offerBenefits = [
  {
    title: "Répond en moins de 60 secondes, à chaque fois",
    text: "Appel manqué, message web, texto ou formulaire : le système répond en moins de 60 secondes, 24/7. La personne se sent prise en charge tout de suite — et quand quelqu’un veut parler à une vraie personne, le système vous le passe au lieu de l’esquiver."
  },
  {
    title: "Relance ceux qui hésitent, sans que vous y pensiez",
    text: "Pas de réponse après 24 h ? Le système fait un suivi poli, dans votre ton. La plupart des gens ne répondent pas du premier coup parce qu’ils sont occupés — c’est souvent là que se cache le revenu qu’on laisse sur la table."
  },
  {
    title: "Moins de rendez-vous manqués, plus d’avis Google",
    text: "Le système confirme et rappelle les rendez-vous automatiquement, ce qui réduit les oublis et les trous de dernière minute. Après la visite, il demande un avis Google au bon moment — pendant que le client est encore content."
  },
  {
    title: "Installé pour vous, pas un logiciel de plus à gérer",
    text: "On bâtit tout, on branche vos canaux et on vous le livre en marche, configuré dans votre ton. Vous validez chaque message avant la mise en ligne et vous gardez la main pour ajuster en tout temps."
  }
];

export const howItWorks = [
  {
    title: "Appel ou message manqué",
    text: "Un client tente de vous joindre — par téléphone, formulaire, SMS ou réseaux sociaux."
  },
  {
    title: "Goose répond en 60 secondes",
    text: "Un message personnalisé, dans votre ton, part automatiquement et engage la conversation."
  },
  {
    title: "La demande est qualifiée",
    text: "Goose pose les bonnes questions, comprend le besoin et identifie les demandes prioritaires."
  },
  {
    title: "Le rendez-vous est pris",
    text: "Goose propose des disponibilités, confirme et envoie les rappels avant la rencontre."
  }
];

export const proofPoints = [
  ["< 60 s", "Délai de réponse cible"],
  ["24/7", "Disponibilité"],
  ["FR-QC", "Français du Québec par défaut"],
  ["0", "Migration d’outils"]
] as const;

export const reactivation = {
  eyebrow: "Commencez sans risque",
  title: "On vous prouve notre travail avant que vous payiez l’installation.",
  text: "Avant de parler d’abonnement, on le démontre avec ce que vous avez déjà : votre liste d’anciens clients. On lance une campagne de réactivation payable au résultat — vous payez seulement quand ça génère des rendez-vous, définis clairement et par écrit à l’avance. Le risque est de notre bord. Et si votre liste n’est pas structurée, on vous aide à la bâtir d’abord.",
  cta: "En parler en démo"
};

// --- Pourquoi Goose vs un outil de réceptionniste IA américain générique ---
// On ne nomme pas de concurrent. On expose ce qu’on fait différemment, point.
export const whyGoose = [
  {
    title: "Français du Québec par défaut, pas une traduction",
    text: "Les messages sont écrits dans votre ton, en français d’ici, et validés par vous avant la mise en ligne. Pas d’accent neutre US plaqué sur du « bonjour » formel — on parle comme votre clientèle parle."
  },
  {
    title: "Données client traitées avec prudence, pas comme une liste marketing",
    text: "Vos données servent à faire fonctionner l’assistant et le suivi que vous avez approuvé. Pas de revente, pas d’usage marketing externe, et des messages de consentement clairs dans la langue de vos clients."
  },
  {
    title: "Installé sur vos outils, pas une migration",
    text: "Goose se branche sur votre téléphone, votre agenda et vos canaux actuels. Pas de nouveau CRM à apprendre, pas de logiciel mensuel de plus à gérer — on bouche le trou par où votre clientèle s’échappe."
  },
  {
    title: "Une vraie personne reprend la main quand il le faut",
    text: "L’assistant qualifie et propose, mais il ne s’engage jamais sur un prix ou une date que vous ne pouvez pas honorer. Quand un humain doit décider, le système vous le passe — il n’invente rien et il ne fait pas semblant."
  }
];

// --- Tableau de comparaison honnête : Goose vs « outil US générique » ---
// Pas de nom de concurrent. Pas de logo. Pas d’attaque diffamatoire.
// Chaque ligne est une réalité observable sur le site public d’un outil moyen du marché.
export const compareTable = [
  {
    criterion: "Langue d’accueil",
    goose: "Français du Québec, écrit dans votre ton, validé par vous",
    generic: "Anglais d’abord, français traduit automatiquement si offert"
  },
  {
    criterion: "Protection des renseignements",
    goose: "Ancrée dans l’offre : consentement clair, pas de revente, retrait simple",
    generic: "Souvent renvoyée à une politique générique difficile à lire"
  },
  {
    criterion: "Mise en marche",
    goose: "Installé pour vous sur vos outils actuels en ~7 jours",
    generic: "Self-serve : vous configurez, vous branchez, vous testez"
  },
  {
    criterion: "Garantie / preuve avant abonnement",
    goose: "Campagne de réactivation payable au résultat sur vos propres clients",
    generic: "Essai gratuit limité ou démo, sans preuve sur vos propres données"
  },
  {
    criterion: "Quand un humain est requis",
    goose: "Lead marqué prioritaire et passé à votre équipe, jamais esquivé",
    generic: "Réponse automatique répétée jusqu’à ce que le client abandonne"
  },
  {
    criterion: "Honnêteté sur les limites",
    goose: "On dit ce qu’on ne garantit pas (revenus, taux de conversion)",
    generic: "Promesses de ROI et taux affichés en gros sans méthode publique"
  }
];

// --- Renversement de risque ---
// Trois portes d’entrée selon le niveau d’engagement du prospect.
export const riskReversal = {
  eyebrow: "Trois façons de commencer sans s’engager",
  title: "Choisissez votre niveau de risque — il est toujours de notre bord.",
  options: [
    {
      title: "Démo de 30 minutes sur vos chiffres",
      text: "On regarde vos appels manqués, votre volume actuel et on vous dit honnêtement si Goose change quelque chose pour vous. Si non, on vous le dit."
    },
    {
      title: "Démo en direct sur un numéro de test",
      text: "Vous appelez un numéro à nous, vous entendez le système répondre en français du Québec, qualifier, et vous proposer un rendez-vous. La conversation reste — pas une vidéo."
    },
    {
      title: "Campagne de réactivation payable au résultat",
      text: "On démarre par vos anciens clients. Vous payez seulement quand ça génère des rendez-vous, définis par écrit avant le départ. Aucune installation tant que vous n’avez pas vu le résultat."
    }
  ]
};

// --- Ce qu’on ne promet pas (transparence assumée) ---
// Affiché publiquement pour neutraliser les promesses gonflées des concurrents.
export const honestDisclaimers = [
  "Aucun chiffre garanti de revenus, de leads ou de taux de conversion.",
  "Le système ne remplace pas votre équipe — il prend le premier contact et passe la main quand ça compte.",
  "Si une intégration n’existe pas encore, on vous le dit avant de signer, pas après.",
  "Le manuel reste possible : si un automatisme n’est pas branché, on capture le lead et on vous l’envoie à la main pour ne rien échapper."
];

export const faqs = [
  {
    q: "On commence par quoi ? C’est quoi le risque pour moi ?",
    a: "Presque toujours par la campagne de réactivation de vos anciens clients, payable au résultat : le risque est de notre bord. On réveille votre liste dormante avec le bon message, et vous voyez concrètement combien de vieilles conversations redeviennent des rendez-vous — avant de vous engager dans l’abonnement. On définit ensemble, par écrit et à l’avance, ce qu’est un « résultat » et combien vous payez par résultat. Aucune facture surprise."
  },
  {
    q: "Qu’arrive-t-il avec mes données ?",
    a: "Vos données restent utilisées seulement pour faire fonctionner l’assistant et les automatisations nécessaires. Rien de compliqué : on s’en sert pour répondre à vos clients, prendre les rendez-vous et faire les suivis, point."
  },
  {
    q: "Est-ce un robot qui va mal parler à mes clients ?",
    a: "Non. On écrit les messages dans votre ton, en français d’ici, et vous les approuvez avant la mise en ligne. Le système répond vite et pose les bonnes questions, mais il ne s’engage jamais sur un prix ou une date que vous ne pouvez pas honorer : il vous passe la demande quand ça prend une vraie décision de votre part."
  },
  {
    q: "Comment ça fonctionne pour le prix ?",
    a: "On garde ça simple : l’offre est adaptée selon vos besoins, vos canaux et votre volume. On vous propose une solution claire après une courte démo — installation et accompagnement inclus. Pas de grille rigide, pas de surprise."
  },
  {
    q: "Vous garantissez combien de revenus en plus ?",
    a: "Aucun chiffre garanti — et méfiez-vous de quiconque vous en promet un. Ce qu’on assure, c’est que chaque appel manqué, message et formulaire reçoit une réponse en moins de 60 secondes au lieu de tomber dans le vide. Pour une vraie idée de ce que ça vaut pour vous, faites le calcul une minute avec vos chiffres dans la section plus haut."
  },
  {
    q: "Je ne suis pas technique. Vais-je être capable ?",
    a: "Oui, parce que vous ne gérez rien. On installe et configure tout, et on vous le livre en marche. Vous recevez les notifications et les rendez-vous, c’est tout. Si quelque chose doit changer, vous nous le dites et on s’en occupe."
  },
  {
    q: "En quoi êtes-vous différents des autres qui vendent une « réception IA » ?",
    a: "Trois choses. Un : on parle français du Québec par défaut, écrit dans votre ton, pas une traduction automatique d’un outil américain. Deux : on ne vend pas de trafic, on rattrape les gens qui vous contactent déjà — on bouche le trou par où votre clientèle s’échappe. Trois : on vous le prouve sur vos propres clients, payable au résultat, avant que vous risquiez un sou."
  },
  {
    q: "Et la protection des renseignements personnels ?",
    a: "Vos données et celles de vos clients servent uniquement à faire fonctionner l’assistant et les automatisations qu’on configure pour vous. Pas de revente, pas de marketing externe, pas de transfert vers des outils tiers sans qu’on vous le dise. Le consentement est demandé clairement et le retrait est simple. On documente quel système contient quelle donnée et on vous le remet par écrit avant la mise en ligne."
  },
  {
    q: "Et si une automatisation n’est pas encore branchée ?",
    a: "On vous le dit avant de signer, pas après. Pendant la période où une intégration n’est pas encore prête, votre demande est capturée et envoyée à la main à votre adresse — vous ne perdez rien. On préfère vous le dire d’avance que de prétendre qu’un canal est branché alors qu’il ne l’est pas."
  },
  {
    q: "C’est quoi le délai pour qu’on me revienne après une demande ?",
    a: "Pour une demande de démo, on revient dans la journée ouvrable, par courriel. On n’automatise pas le premier contact avec vous : un humain de notre équipe lit votre demande et répond. Pour vos clients, par contre, l’assistant répond en moins de 60 secondes — c’est exactement ça qu’on installe."
  }
];

// Hypothèses par défaut du calculateur d’appels manqués (modifiables par l’utilisateur).
export const calculatorDefaults = {
  missedPerWeek: 10, // demandes/appels manqués par semaine
  clientValue: 250, // valeur moyenne d’un nouveau client ($)
  conversionRate: 0.3, // % d’appels qui deviendraient des clients
  recaptureRate: 0.6 // % des pertes récupérables avec une réponse rapide
};
