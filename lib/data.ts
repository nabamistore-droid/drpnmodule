// Sample data structure for projects, divisions, and modules
export interface Module {
  id: string
  divisionId: string
  title: string
  category: string
  description: string
  resourceLink: string
  resourceType: "pdf" | "video" | "link" | "document"
}

export interface Division {
  id: string
  projectId: string
  name: string
  description: string
  logo?: string
}

export interface Project {
  id: string
  name: string
  description: string
  logo: string
}

// Sample data - In production, this would come from a database
export const projects: Project[] = [
  {
    id: "1",
    name: "Caravane Coding Pour Tous",
    description: "Programme de formation complet en programmation pour tous les niveaux",
    logo: "🚀",
  },
  {
    id: "2",
    name: "Africa Code Week",
    description: "Une semaine intensive de coding et d'innovation en Afrique",
    logo: "🌍",
  },
  {
    id: "3",
    name: "First Lego League",
    description: "Robotique, programmation et créativité avec les briques LEGO",
    logo: "🧱",
  },
  {
    id: "4",
    name: "First Tech League",
    description: "Technologie avancée et compétitions robotiques professionnelles",
    logo: "⚙️",
  },
]

export const divisions: Division[] = [
  // Caravane Coding divisions
  {
    id: "1-1",
    projectId: "1",
    name: "Coding avec Scratch",
    description: "Introduction à la programmation visuelle avec Scratch",
    logo: "📦",
  },
  {
    id: "1-2",
    projectId: "1",
    name: "Robotique VEX",
    description: "Robotique avec le système VEX IQ et V5",
    logo: "🤖",
  },
  {
    id: "1-3",
    projectId: "1",
    name: "Robotique LEGO",
    description: "Robotique avec les kits LEGO Mindstorms",
    logo: "🧱",
  },
  {
    id: "1-4",
    projectId: "1",
    name: "Ressources Administratives",
    description: "Documents administratifs et guides de formation",
    logo: "📋",
  },
  // Africa Code Week divisions
  {
    id: "2-1",
    projectId: "2",
    name: "Pensée Informatique",
    description: "Algorithmes et concepts fondamentaux de l'informatique",
    logo: "🧠",
  },
  {
    id: "2-2",
    projectId: "2",
    name: "Web Development",
    description: "Création de sites web avec HTML, CSS et JavaScript",
    logo: "🌐",
  },
  {
    id: "2-3",
    projectId: "2",
    name: "Intelligence Artificielle",
    description: "Introduction à l'IA et au machine learning",
    logo: "🤖",
  },
  // First Lego League divisions
  {
    id: "3-1",
    projectId: "3",
    name: "Construction Robot",
    description: "Conception et construction de robots LEGO",
    logo: "🔧",
  },
  {
    id: "3-2",
    projectId: "3",
    name: "Programmation LEGO",
    description: "Programmation avec LEGO Mindstorms EV3",
    logo: "💻",
  },
  {
    id: "3-3",
    projectId: "3",
    name: "Innovation et Design",
    description: "Projets innovants et thinking design",
    logo: "💡",
  },
  // First Tech League divisions
  {
    id: "4-1",
    projectId: "4",
    name: "Robotique VEX V5",
    description: "Compétitions robotiques avec VEX V5",
    logo: "🏆",
  },
  {
    id: "4-2",
    projectId: "4",
    name: "Ingénierie Mécanique",
    description: "Principes d'ingénierie et mécanique",
    logo: "⚙️",
  },
  {
    id: "4-3",
    projectId: "4",
    name: "Stratégie et Compétition",
    description: "Stratégies gagnantes et préparation aux compétitions",
    logo: "🎯",
  },
]

export const modules: Module[] = [
  // Caravane Coding - Scratch modules
  {
    id: "1-1-1",
    divisionId: "1-1",
    title: "Débuter avec Scratch",
    category: "Introduction",
    description: "Guide complet pour débuter avec Scratch",
    resourceLink: "/resources/scratch-guide.pdf",
    resourceType: "pdf",
  },
  {
    id: "1-1-2",
    divisionId: "1-1",
    title: "Les Variables et Boucles",
    category: "Concepts Fondamentaux",
    description: "Comprendre les variables et les structures de boucle",
    resourceLink: "https://www.youtube.com/embed/variables",
    resourceType: "video",
  },
  {
    id: "1-1-3",
    divisionId: "1-1",
    title: "Projets Pratiques Scratch",
    category: "Exercices",
    description: "5 projets pratiques pour maîtriser Scratch",
    resourceLink: "/resources/scratch-projects.pdf",
    resourceType: "pdf",
  },
  // Caravane Coding - VEX modules
  {
    id: "1-2-1",
    divisionId: "1-2",
    title: "Introduction à VEX IQ",
    category: "Démarrage",
    description: "Guide complet VEX IQ pour les débutants",
    resourceLink: "/resources/vex-iq-intro.pdf",
    resourceType: "pdf",
  },
  {
    id: "1-2-2",
    divisionId: "1-2",
    title: "Programmation VEX en C++",
    category: "Programmation",
    description: "Tutoriel de programmation VEX V5",
    resourceLink: "https://www.youtube.com/embed/vex-cpp",
    resourceType: "video",
  },
  {
    id: "1-2-3",
    divisionId: "1-2",
    title: "Mécanismes VEX Avancés",
    category: "Avancé",
    description: "Construire des mécanismes complexes avec VEX",
    resourceLink: "/resources/vex-mechanisms.pdf",
    resourceType: "pdf",
  },
  // Caravane Coding - LEGO modules
  {
    id: "1-3-1",
    divisionId: "1-3",
    title: "Initiation LEGO Mindstorms",
    category: "Démarrage",
    description: "Premier pas avec LEGO Mindstorms EV3",
    resourceLink: "/resources/lego-intro.pdf",
    resourceType: "pdf",
  },
  {
    id: "1-3-2",
    divisionId: "1-3",
    title: "Programmation EV3 Visuelle",
    category: "Programmation",
    description: "Programmation visuelle avec l'interface EV3",
    resourceLink: "https://www.youtube.com/embed/lego-programming",
    resourceType: "video",
  },
  // Caravane Coding - Administrative
  {
    id: "1-4-1",
    divisionId: "1-4",
    title: "Guide du Formateur",
    category: "Documentation",
    description: "Manuel complet pour les formateurs",
    resourceLink: "/resources/trainer-guide.pdf",
    resourceType: "pdf",
  },
  {
    id: "1-4-2",
    divisionId: "1-4",
    title: "Fiche d'Évaluation",
    category: "Évaluation",
    description: "Modèle de fiche d'évaluation des participants",
    resourceLink: "/resources/evaluation-form.pdf",
    resourceType: "pdf",
  },
  // Africa Code Week modules
  {
    id: "2-1-1",
    divisionId: "2-1",
    title: "Algorithmes de Base",
    category: "Fondamentaux",
    description: "Les algorithmes essentiels en informatique",
    resourceLink: "/resources/algorithms.pdf",
    resourceType: "pdf",
  },
  {
    id: "2-2-1",
    divisionId: "2-2",
    title: "HTML et CSS Fondamentaux",
    category: "Web",
    description: "Créer vos premiers sites web",
    resourceLink: "/resources/html-css.pdf",
    resourceType: "pdf",
  },
  {
    id: "2-3-1",
    divisionId: "2-3",
    title: "Introduction au Machine Learning",
    category: "IA",
    description: "Concepts fondamentaux du ML",
    resourceLink: "/resources/ml-intro.pdf",
    resourceType: "pdf",
  },
]

export function getProjectById(id: string): Project | undefined {
  return projects.find((p) => p.id === id)
}

export function getDivisionsByProjectId(projectId: string): Division[] {
  return divisions.filter((d) => d.projectId === projectId)
}

export function getModulesByDivisionId(divisionId: string): Module[] {
  return modules.filter((m) => m.divisionId === divisionId)
}

export function getDivisionById(id: string): Division | undefined {
  return divisions.find((d) => d.id === id)
}
