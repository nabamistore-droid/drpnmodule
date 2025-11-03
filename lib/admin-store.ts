// Client-side state management for admin data
let projects = [
  {
    id: "1",
    name: "Caravane Coding Pour Tous",
    description: "Programme de formation complet en programmation pour tous les niveaux",
    logo: "🚀",
    imageUrl: null,
  },
  {
    id: "2",
    name: "Africa Code Week",
    description: "Une semaine intensive de coding et d'innovation en Afrique",
    logo: "🌍",
    imageUrl: null,
  },
  {
    id: "3",
    name: "First Lego League",
    description: "Robotique, programmation et créativité avec les briques LEGO",
    logo: "🧱",
    imageUrl: null,
  },
  {
    id: "4",
    name: "First Tech League",
    description: "Technologie avancée et compétitions robotiques professionnelles",
    logo: "⚙️",
    imageUrl: null,
  },
]

let divisions = [
  {
    id: "1-1",
    projectId: "1",
    name: "Coding avec Scratch",
    description: "Introduction à la programmation visuelle avec Scratch",
    logo: "📦",
    imageUrl: null,
  },
  {
    id: "1-2",
    projectId: "1",
    name: "Robotique VEX",
    description: "Robotique avec le système VEX IQ et V5",
    logo: "🤖",
    imageUrl: null,
  },
  {
    id: "1-3",
    projectId: "1",
    name: "Robotique LEGO",
    description: "Robotique avec les kits LEGO Mindstorms",
    logo: "🧱",
    imageUrl: null,
  },
  {
    id: "1-4",
    projectId: "1",
    name: "Ressources Administratives",
    description: "Documents administratifs et guides de formation",
    logo: "📋",
    imageUrl: null,
  },
  {
    id: "2-1",
    projectId: "2",
    name: "Pensée Informatique",
    description: "Algorithmes et concepts fondamentaux de l'informatique",
    logo: "🧠",
    imageUrl: null,
  },
  {
    id: "2-2",
    projectId: "2",
    name: "Web Development",
    description: "Création de sites web avec HTML, CSS et JavaScript",
    logo: "🌐",
    imageUrl: null,
  },
  {
    id: "2-3",
    projectId: "2",
    name: "Intelligence Artificielle",
    description: "Introduction à l'IA et au machine learning",
    logo: "🤖",
    imageUrl: null,
  },
  {
    id: "3-1",
    projectId: "3",
    name: "Construction Robot",
    description: "Conception et construction de robots LEGO",
    logo: "🔧",
    imageUrl: null,
  },
  {
    id: "3-2",
    projectId: "3",
    name: "Programmation LEGO",
    description: "Programmation avec LEGO Mindstorms EV3",
    logo: "💻",
    imageUrl: null,
  },
  {
    id: "3-3",
    projectId: "3",
    name: "Innovation et Design",
    description: "Projets innovants et thinking design",
    logo: "💡",
    imageUrl: null,
  },
  {
    id: "4-1",
    projectId: "4",
    name: "Robotique VEX V5",
    description: "Compétitions robotiques avec VEX V5",
    logo: "🏆",
    imageUrl: null,
  },
  {
    id: "4-2",
    projectId: "4",
    name: "Ingénierie Mécanique",
    description: "Principes d'ingénierie et mécanique",
    logo: "⚙️",
    imageUrl: null,
  },
  {
    id: "4-3",
    projectId: "4",
    name: "Stratégie et Compétition",
    description: "Stratégies gagnantes et préparation aux compétitions",
    logo: "🎯",
    imageUrl: null,
  },
]

let modules: any[] = [
  {
    id: "1-1-1",
    divisionId: "1-1",
    title: "Débuter avec Scratch",
    category: "Introduction",
    description: "Guide complet pour débuter avec Scratch",
    resourceLink: "/resources/scratch-guide.pdf",
    resourceType: "pdf",
    files: [],
  },
  {
    id: "1-1-2",
    divisionId: "1-1",
    title: "Les Variables et Boucles",
    category: "Concepts Fondamentaux",
    description: "Comprendre les variables et les structures de boucle",
    resourceLink: "https://www.youtube.com/embed/variables",
    resourceType: "video",
    files: [],
  },
  {
    id: "1-2-1",
    divisionId: "1-2",
    title: "Introduction à VEX IQ",
    category: "Démarrage",
    description: "Guide complet VEX IQ pour les débutants",
    resourceLink: "/resources/vex-iq-intro.pdf",
    resourceType: "pdf",
    files: [],
  },
  {
    id: "2-1-1",
    divisionId: "2-1",
    title: "Algorithmes de Base",
    category: "Fondamentaux",
    description: "Les algorithmes essentiels en informatique",
    resourceLink: "/resources/algorithms.pdf",
    resourceType: "pdf",
    files: [],
  },
]

export function initializeData() {
  const stored = localStorage.getItem("adminData")
  if (stored) {
    const data = JSON.parse(stored)
    projects = data.projects || projects
    divisions = data.divisions || divisions
    modules = data.modules || modules
  }
}

export function saveData() {
  localStorage.setItem("adminData", JSON.stringify({ projects, divisions, modules }))
}

// Projects
export function getProjects() {
  return projects
}

export function addProject(project: any) {
  const newProject = { ...project, id: String(Math.random()), imageUrl: null }
  projects.push(newProject)
  saveData()
  return newProject
}

export function updateProject(id: string, updates: any) {
  const index = projects.findIndex((p) => p.id === id)
  if (index !== -1) {
    projects[index] = { ...projects[index], ...updates }
    saveData()
  }
}

export function deleteProject(id: string) {
  projects = projects.filter((p) => p.id !== id)
  divisions = divisions.filter((d) => d.projectId !== id)
  modules = modules.filter((m) => {
    const div = divisions.find((d) => d.id === m.divisionId)
    return div !== undefined
  })
  saveData()
}

// Divisions
export function getDivisions() {
  return divisions
}

export function getDivisionsByProjectId(projectId: string) {
  return divisions.filter((d) => d.projectId === projectId)
}

export function addDivision(division: any) {
  const newDivision = { ...division, id: String(Math.random()), imageUrl: null }
  divisions.push(newDivision)
  saveData()
  return newDivision
}

export function updateDivision(id: string, updates: any) {
  const index = divisions.findIndex((d) => d.id === id)
  if (index !== -1) {
    divisions[index] = { ...divisions[index], ...updates }
    saveData()
  }
}

export function deleteDivision(id: string) {
  divisions = divisions.filter((d) => d.id !== id)
  modules = modules.filter((m) => m.divisionId !== id)
  saveData()
}

// Modules
export function getModules() {
  return modules
}

export function getModulesByDivisionId(divisionId: string) {
  return modules.filter((m) => m.divisionId === divisionId)
}

export function addModule(module: any) {
  const newModule = { ...module, id: String(Math.random()), files: [] }
  modules.push(newModule)
  saveData()
  return newModule
}

export function updateModule(id: string, updates: any) {
  const index = modules.findIndex((m) => m.id === id)
  if (index !== -1) {
    modules[index] = { ...modules[index], ...updates }
    saveData()
  }
}

export function deleteModule(id: string) {
  modules = modules.filter((m) => m.id !== id)
  saveData()
}
