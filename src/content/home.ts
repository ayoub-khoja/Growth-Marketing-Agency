/**
 * Textes de la page d'accueil.
 * ⚠️ Les chiffres, les réalisations et les témoignages sont des EXEMPLES.
 *    Remplacez-les par les vrais résultats et les vrais avis de vos clients avant la mise en ligne.
 */

/**
 * Haut de page.
 * ➜ Pour mettre une photo de shooting en fond, déposez-la dans public/ (ex. public/hero.jpg)
 *    et renseignez image: "/hero.jpg". Sans image, un dégradé aux couleurs de growth s'affiche.
 */
export const hero: { image?: string } = {};

export const heroStats = [
  { value: "20+", label: "clients accompagnés" },
  { value: "+120", label: "campagnes lancées" },
  { value: "7", label: "pôles d'expertise" },
  { value: "2", label: "marchés : Tunisie & international" },
];

/** Présentation officielle de l'agence */
export const manifesto = {
  lead: "Chez Growth, nous pensons que les grandes marques ne sont pas faites pour être vues. Elles sont faites pour qu'on s'en souvienne.",
  paragraphs: [
    "Nous sommes une agence créative et stratégique qui aide les entreprises à bâtir des identités fortes, à renforcer leur présence digitale et à transformer leurs ambitions en résultats mesurables.",
    "En réunissant réflexion stratégique, direction artistique, technologies innovantes et marketing piloté par la donnée, nous créons des expériences qui relient les marques aux gens et transforment l'attention en action.",
    "De la stratégie de marque à la production artistique, de la performance digitale au développement web, nous proposons des solutions intégrées pour que les marques se démarquent, créent du lien et grandissent.",
  ],
  signature: "We don't just market brands. We build their next chapter.",
};

/** Les 7 pôles d'expertise */
export const services: { title: string; text: string; points: string[] }[] = [
  {
    title: "Branding & Brand Strategy",
    text: "Construire une marque avec une identité forte et une vraie personnalité.",
    points: [
      "Positionnement & étude de marché",
      "Identité visuelle & logo",
      "Storytelling & ton de marque",
      "Architecture de marque",
      "Rebranding & charte graphique",
      "Naming & création de marque",
    ],
  },
  {
    title: "Creative Production & Art Direction",
    text: "Créer du contenu visuel qui donne une signature à chaque marque.",
    points: [
      "Shootings artistiques",
      "Photographie produit & mode",
      "Direction artistique",
      "Production vidéo publicitaire",
      "Reels & formats courts",
      "Contenus UGC & influence",
      "Concepts de campagne & storytelling visuel",
      "Montage vidéo & motion design",
    ],
  },
  {
    title: "Digital Marketing & Social Media",
    text: "Développer une présence digitale cohérente et engageante.",
    points: [
      "Gestion des réseaux sociaux",
      "Stratégie & planning de contenu",
      "Community management",
      "Audit social media",
      "Marketing d'influence",
      "Stratégie de communication digitale",
      "E-réputation",
    ],
  },
  {
    title: "Performance Marketing & Data",
    text: "Transformer les données en décisions et les campagnes en résultats.",
    points: [
      "Meta Ads & Google Ads",
      "Media buying",
      "Optimisation des campagnes",
      "Suivi des conversions",
      "Pixel & API de conversion",
      "Analyse de données & reporting",
      "CRO : optimisation du taux de conversion",
      "Attribution marketing",
    ],
  },
  {
    title: "Web Development & E-commerce",
    text: "Créer des plateformes digitales pensées pour l'expérience et la conversion.",
    points: [
      "Sites vitrines & corporate",
      "Sites e-commerce",
      "WordPress & WooCommerce",
      "Landing pages",
      "Design UI/UX",
      "Optimisation de site",
      "Stratégie e-commerce",
    ],
  },
  {
    title: "SEO & Digital Visibility",
    text: "Améliorer la visibilité des marques sur les moteurs de recherche.",
    points: [
      "Stratégie SEO",
      "SEO technique",
      "SEO on-page & off-page",
      "Recherche de mots-clés",
      "SEO de contenu",
      "SEO local",
      "Optimisation Google Business Profile",
    ],
  },
  {
    title: "Consulting, CRM & Automation",
    text: "Optimiser les processus marketing et améliorer la relation client.",
    points: [
      "Conseil marketing",
      "Mise en place de CRM",
      "E-mail marketing",
      "Marketing automation",
      "Génération de leads",
      "Tunnels de vente",
      "Parcours client",
      "Stratégies de fidélisation",
    ],
  },
];

/** Les 3 entités signature de l'agence */
export const divisions = [
  {
    name: "Growth Lab",
    role: "Innovation, stratégie, data et expérimentation.",
    text: "Le laboratoire où naissent les stratégies : études, tests, analyse et nouvelles approches pour garder une longueur d'avance.",
  },
  {
    name: "Growth Studio",
    role: "Shootings, vidéos, branding et production.",
    text: "Le studio créatif qui donne une signature visuelle aux marques, de l'identité à la dernière image de campagne.",
  },
  {
    name: "Growth Performance",
    role: "Acquisition, SEO, media buying et conversion.",
    text: "L'équipe qui transforme l'attention en chiffre d'affaires, avec des campagnes pilotées et mesurées en continu.",
  },
];

/** Les 4 offres (ordre demandé par le client) */
export const offers: { name: string; for: string; text: string; content: string[]; featured?: boolean }[] = [
  {
    name: "Lancement de brand",
    for: "Lancer une nouvelle marque",
    text: "De l'idée à la mise sur le marché : une marque prête à exister, avec une identité forte et un plan de lancement.",
    content: ["Naming & positionnement", "Identité visuelle & logo", "Charte graphique", "Stratégie de lancement"],
  },
  {
    name: "Marketing digital",
    for: "Exister, engager et vendre en ligne",
    text: "Une présence digitale pilotée de bout en bout, du contenu jusqu'aux campagnes publicitaires.",
    content: ["Social media & community management", "Création de contenu", "Meta Ads & Google Ads", "Reporting mensuel"],
    featured: true,
  },
  {
    name: "Creative strategy",
    for: "Des idées qui marquent les esprits",
    text: "Des concepts de campagne et un storytelling qui donnent une voix et une direction claire à votre marque.",
    content: ["Concepts de campagne", "Storytelling & ton de marque", "Planning éditorial", "Direction artistique"],
  },
  {
    name: "Shooting artistique",
    for: "Des images à la hauteur de votre marque",
    text: "Des shootings photo et vidéo pensés comme des œuvres, pour vos réseaux, votre site et vos campagnes.",
    content: ["Shooting produit & mode", "Direction artistique", "Vidéos & Reels", "Retouche & montage"],
  },
];

/**
 * Logos des clients (ancienne partie 6).
 * ➜ Déposez chaque logo dans public/clients/ (PNG transparent ou SVG) et indiquez son chemin dans « logo ».
 *    Tant qu'il n'y a pas de logo, le nom du client s'affiche à la place.
 */
export const clientLogos: { name: string; logo?: string }[] = [
  { name: "Gloria Vector" },
  { name: "Client 2" },
  { name: "Client 3" },
  { name: "Client 4" },
  { name: "Client 5" },
  { name: "Client 6" },
];

/**
 * Exemples de réalisations : sites web et shootings.
 * ➜ Déposez les photos de shooting dans public/realisations/ et indiquez leur chemin dans « image ».
 *    Sans image, un emplacement « photo à ajouter » s'affiche.
 */
export const projects: { kind: string; client: string; title: string; image?: string; href?: string; wide?: boolean }[] = [
  {
    kind: "Design de site e-commerce",
    client: "Gloria Vector",
    title: "Boutique en ligne de chaussures femme & homme",
    image: "/realisations/gloria-vector-site.jpg",
    href: "https://gloriavector.com",
    wide: true,
  },
  { kind: "Shooting artistique", client: "Nom du client", title: "Shooting produit" },
  { kind: "Shooting artistique", client: "Nom du client", title: "Shooting mode" },
  { kind: "Shooting artistique", client: "Nom du client", title: "Campagne visuelle" },
];

/**
 * Le fondateur.
 * ➜ Déposez la photo dans public/equipe/fondateur.jpg puis renseignez « photo: "/equipe/fondateur.jpg" ».
 */
export const founder: { name: string; role: string; photo?: string; quote: string } = {
  name: "Hiba Ktari",
  role: "CEO & Founder",
  photo: "/equipe/fondateur.jpg",
  quote:
    "J'ai créé Growth pour offrir aux marques une agence qui allie vraie créativité et résultats mesurables. Chaque projet est pour nous une nouvelle histoire à écrire avec vous.",
};

export const steps = [
  { title: "Diagnostic", text: "Audit de la marque, du marché et de vos chiffres pour identifier les vrais leviers de croissance." },
  { title: "Stratégie", text: "Positionnement, cibles, messages, canaux et budget : une feuille de route claire, validée ensemble." },
  { title: "Création", text: "Identité, contenus, campagnes et plateformes produits par nos équipes Studio et Performance." },
  { title: "Croissance", text: "Lancement, mesure et optimisation continue, avec un reporting transparent chaque mois." },
];

export const testimonials = [
  {
    quote:
      "Growth a repensé notre image de A à Z. Le nouveau branding et les campagnes ont changé la perception de notre restaurant, et les réservations ont suivi.",
    name: "Sami B.",
    role: "Gérant de restaurant, Tunis",
  },
  {
    quote:
      "Une agence qui allie vraie créativité et rigueur des chiffres. Chaque mois, nous savons exactement ce que rapporte chaque dinar investi.",
    name: "Ines K.",
    role: "Fondatrice d'une marque e-commerce",
  },
  {
    quote:
      "Les shootings et les vidéos réalisés par le studio ont donné à notre clinique une image haut de gamme. Nos patients nous le disent directement.",
    name: "Dr Mehdi T.",
    role: "Directeur de clinique, Sousse",
  },
];

export const faqs = [
  {
    q: "Quel type d'entreprises accompagnez-vous ?",
    a: "Des marques ambitieuses de toutes tailles : startups, PME, enseignes et groupes, dans la mode, la beauté, la restauration, la santé, l'immobilier ou le B2B. Ce qui compte : la volonté de grandir.",
  },
  {
    q: "Travaillez-vous uniquement en Tunisie ?",
    a: "Non. Nous sommes basés à Tunis et accompagnons des marques en Tunisie comme à l'international. Les échanges se font sur place, en visio ou sur WhatsApp.",
  },
  {
    q: "Peut-on choisir un seul service plutôt qu'une offre complète ?",
    a: "Oui. Nos offres packagées couvrent les besoins les plus courants, mais toutes nos prestations sont aussi disponibles à la carte, notamment pour les entreprises qui ont déjà une équipe marketing.",
  },
  {
    q: "En combien de temps voit-on des résultats ?",
    a: "Les campagnes publicitaires produisent leurs premiers résultats en quelques jours. Un travail de marque, de contenu ou de référencement se construit sur deux à trois mois.",
  },
  {
    q: "Est-ce que je garde la propriété de mes comptes et contenus ?",
    a: "Toujours. Vos pages, vos comptes publicitaires, vos fichiers et vos contenus vous appartiennent. Vous y gardez un accès complet à tout moment.",
  },
  {
    q: "Comment se passe le premier rendez-vous ?",
    a: "Un échange de 30 minutes, gratuit et sans engagement, pour comprendre vos objectifs. Vous repartez avec un premier diagnostic et des pistes concrètes.",
  },
];
