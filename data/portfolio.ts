export const profile = {
  name: "Amy Issa Diouf",
  title: "Développeuse web & transformation digitale",
  location: "Dakar, Sénégal",
  tagline:
    "Je conçois des applications web robustes et accompagne les équipes dans leur transformation numérique.",
  about: `Basée à Dakar, j'interviens à la croisée du développement technique et de la gestion de projet. Mon profil me permet d'accompagner des startups et des organisations dans la conception de solutions numériques adaptées à leurs besoins — de la landing page au backend d'application métier.

  J'accorde autant d'importance à la qualité du code qu'à la clarté de la documentation et à la transmission des outils aux équipes qui les utilisent.`,
  email: "amyissadiouf18@gmail.com",
  github: "https://github.com/amyissadiouf18-byte",
  linkedin: "https://www.linkedin.com/in/amy-issa-diouf-753555336/",
};

export const skills = [
  {
    category: "Développement front-end",
    items: ["Next.js 15", "React", "TypeScript", "Tailwind CSS", "WordPress"],
  },
  {
    category: "Développement back-end",
    items: ["Node.js", "API REST", "NextAuth v5", "JWT", "Docker"],
  },
  {
    category: "Gestion de projet",
    items: ["Jira", "Agile / Scrum", "Documentation technique"],
  },
  {
    category: " outils",
    items: ["Swagger", "Git/Github", "Gitlab", "Figma"],
  },
];

export type ProjectStatus = "stage" | "perso" | "Professionnel" | "test";

export const projects = [
  {
    id: "ashia-tender",
    name: "ASHIA Tender",
    description:
      "Plateforme intelligente de veille et de gestion des appels d'offres, appels à projets et AMI. Développement d'une interface web permettant aux entreprises et organisations de rechercher, consulter et suivre les opportunités, avec un espace client et un tableau de bord d'administration.",
    stack: [
      "React",
      "TypeScript",
      "Vite",
      "Tailwind CSS",
      "Node.js",
      "REST API",
      "Docker",
    ],
    status: "pro" as ProjectStatus,
    statusLabel: "Projet professionnel",
    demo: "https://tender.ashia.sn/",
  },

  {
    id: "documentation-ashia",
    name: "Documentation ASHIA",
    description:
      "Plateforme centralisée de gestion et de consultation documentaire permettant aux utilisateurs d'accéder aux ressources, procédures et documents de l'entreprise. Intégration de Google Drive, authentification Google, gestion des liens utiles et assistant conversationnel documentaire.",
    stack: [
      "React",
      "TypeScript",
      "Node.js",
      "Express",
      "Prisma",
      "PostgreSQL",
      "Google Drive API",
      "Docker",
    ],
    status: "pro" as ProjectStatus,
    statusLabel: "Projet professionnel",
    demo: "https://documentation.ashia.sn/",
  },

  {
    id: "article-hub",
    name: "ArticleHub",
    description:
      "Plateforme full-stack de publication d'articles avec workflow de validation, double tableau de bord admin/auteur, authentification JWT et documentation API Swagger.",
    stack: ["Next.js 15", "TypeScript", "NextAuth v5", "Swagger", "Docker"],
    status: "perso" as ProjectStatus,
    statusLabel: "Projet personnel",
    github: "#",
    demo: "https://article-platform-three.vercel.app/",
  },
  {
    id: "gp-du-monde",
    name: "GP du Monde",
    description:
      "Backend d'une application de gestion et suivi de cargaison : modélisation des données, conception des APIs REST et logique métier.",
    stack: ["Node.js", "API REST", "Base de données"],
    status: "perso" as ProjectStatus,
    statusLabel: "Projet personnel",
    github: "#",
    demo: null,
  },
  {
    id: "ashia-group",
    name: "Ashia Group",
    description:
      "Participation à la création de pages web et au développement d'une plateforme de publication d'articles pour le groupe Ashia, dans le cadre d'un stage.",
    stack: ["WordPress", "Kadence Theme"],
    status: "stage" as ProjectStatus,
    statusLabel: "Stage",
    github: null,
    demo: "https://www.ashia.sn/",
  },
  {
    id: "eunic-senegal",
    name: "EUNIC Sénégal",
    description:
      "Site institutionnel multilingue pour le réseau des instituts culturels européens au Sénégal, réalisé lors du stage chez Ashia Group.",
    stack: ["WordPress", "Divi Theme"],
    status: "stage" as ProjectStatus,
    statusLabel: "Stage",
    github: null,
    demo: "https://eunicsenegal.com/",
  },
  {
    id: "landing-pages",
    name: "Landing pages",
    description:
      "Conception et développement de pages vitrine orientées conversion pour différents clients, avec focus sur l'expérience utilisateur et la performance.",
    stack: ["Next.js", "React", "Tailwind CSS"],
    status: "perso" as ProjectStatus,
    statusLabel: "Projet personnel",
    github: "https://github.com/amyissadiouf18-byte/landing-page-boos",
    demo: "#",
  },
  {
    id: "govstack",
    name: "GovStack",
    description:
      "Exploration du standard international GovStack pour les architectures de plateformes numériques orientées services publics et gouvernance digitale.",
    stack: ["React", "TypeScript", "Standards GovStack", "6 certificats BB"],
    status: "test" as ProjectStatus,
    statusLabel: "Perso",
    github: "#",
    demo: null,
  },
];
