import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import Link from "next/link"
import { ArrowLeft, Users, Clock, Target } from "lucide-react"

const projectsData: Record<string, any> = {
  "caravane-coding": {
    name: "Caravane Coding Pour Tous",
    description: "Un programme complet de coding accessible à tous les niveaux, du débutant à l'avancé.",
    fullDescription:
      "La Caravane Coding Pour Tous est une initiative innovante qui apporte l'éducation technologique à travers le continent africain. Nous croyons que le coding ne doit pas être réservé à une élite - c'est une compétence essentielle pour le futur.",
    divisions: [
      {
        id: 1,
        name: "Débutants",
        description: "Pour les participants sans expérience préalable",
        modules: ["Introduction au Web", "Bases du JavaScript", "HTML & CSS Fondamentaux"],
      },
      {
        id: 2,
        name: "Intermédiaire",
        description: "Pour les développeurs ayant une expérience de base",
        modules: ["React Basics", "Gestion d'État", "APIs REST"],
      },
      {
        id: 3,
        name: "Avancé",
        description: "Pour les développeurs expérimentés",
        modules: ["Full-Stack Development", "Optimisation Performance", "DevOps Essentials"],
      },
    ],
    duration: "12 semaines",
    participants: "500+",
    image: "/coding-caravan.jpg",
  },
  "africa-code-week": {
    name: "Africa Code Week",
    description: "Une semaine intensive de programmation et d'innovation à travers l'Afrique.",
    fullDescription:
      "Africa Code Week est un événement annuel qui rassemble les talents technologiques et les innovateurs du continent. Une semaine riche en workshops, compétitions et networking.",
    divisions: [
      {
        id: 1,
        name: "Workshops",
        description: "Sessions éducatives interactives",
        modules: ["Web Development Workshop", "Mobile App Development", "AI & Machine Learning"],
      },
      {
        id: 2,
        name: "Compétitions",
        description: "Défis de coding et hackathons",
        modules: ["Web Challenge", "Mobile Challenge", "Innovation Track"],
      },
      {
        id: 3,
        name: "Mentoring",
        description: "Mentorship direct avec des experts",
        modules: ["Career Guidance", "Technical Mentoring", "Startup Coaching"],
      },
    ],
    duration: "1 semaine",
    participants: "2000+",
    image: "/africa-code-week.jpg",
  },
  "first-lego-league": {
    name: "First Lego League",
    description: "Robotique et créativité avec les briques LEGO pour les jeunes.",
    fullDescription:
      "FIRST LEGO League combine les apprentissages STEM avec le jeu. Les participants construisent et programment des robots LEGO pour résoudre des défis du monde réel.",
    divisions: [
      {
        id: 1,
        name: "Junior (6-9 ans)",
        description: "Introduction à la robotique et la programmation",
        modules: ["Construction LEGO Basics", "Programmation Simple", "Team Collaboration"],
      },
      {
        id: 2,
        name: "Senior (10-14 ans)",
        description: "Robotique avancée et défis techniques",
        modules: ["Robot Design & Engineering", "Advanced Programming", "Problem Solving"],
      },
      {
        id: 3,
        name: "Elite (15+ ans)",
        description: "Préparation à la compétition mondiale",
        modules: ["Advanced Mechanics", "AI in Robotics", "Competition Preparation"],
      },
    ],
    duration: "6 mois",
    participants: "1500+",
    image: "/lego-robotics-competition.jpg",
  },
  "first-tech-league": {
    name: "First Tech League",
    description: "Technologie avancée et compétitions robotiques pour les passionnés.",
    fullDescription:
      "FIRST Tech League prépare les jeunes aux carrières en ingénierie et technologie. Une expérience pratique avec les dernières technologies et des compétitions nationales/internationales.",
    divisions: [
      {
        id: 1,
        name: "Niveau 1: Apprentis",
        description: "Pour les novices en technologie",
        modules: ["Robotics Fundamentals", "Java Programming", "Team Dynamics"],
      },
      {
        id: 2,
        name: "Niveau 2: Techniciens",
        description: "Pour les participants avec expérience",
        modules: ["Advanced Robot Design", "Autonomous Programming", "Strategic Planning"],
      },
      {
        id: 3,
        name: "Niveau 3: Ingénieurs",
        description: "Pour les compétiteurs avancés",
        modules: ["Engineering Excellence", "Competition Strategies", "Industry Standards"],
      },
    ],
    duration: "8 mois",
    participants: "800+",
    image: "/robotics-competition.png",
  },
}

export default function ProjectPage({ params }: { params: { slug: string } }) {
  const project = projectsData[params.slug]

  if (!project) {
    return (
      <div className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-1 flex items-center justify-center">
          <div className="text-center">
            <h1 className="text-2xl font-bold text-slate-900 mb-2">Project Not Found</h1>
            <Link href="/">
              <Button>Retour à l'accueil</Button>
            </Link>
          </div>
        </main>
        <Footer />
      </div>
    )
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1 bg-gradient-to-br from-slate-50 to-slate-100">
        {/* Back Button */}
        <div className="mx-auto max-w-6xl px-4 pt-6">
          <Link href="/" className="inline-flex items-center gap-2 text-blue-600 hover:text-blue-700 mb-6">
            <ArrowLeft className="w-4 h-4" />
            Retour aux formations
          </Link>
        </div>

        {/* Hero Section */}
        <section className="mx-auto max-w-6xl px-4 py-12">
          <div className="bg-white rounded-lg p-8 shadow-sm border border-slate-200 mb-12">
            <h1 className="text-4xl font-bold text-slate-900 mb-4">{project.name}</h1>
            <p className="text-lg text-slate-600 mb-6">{project.fullDescription}</p>
            <div className="flex flex-wrap gap-6">
              <div className="flex items-center gap-2">
                <Clock className="w-5 h-5 text-blue-600" />
                <span className="text-slate-700">
                  <strong>Durée:</strong> {project.duration}
                </span>
              </div>
              <div className="flex items-center gap-2">
                <Users className="w-5 h-5 text-blue-600" />
                <span className="text-slate-700">
                  <strong>Participants:</strong> {project.participants}
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* Divisions & Modules */}
        <section className="mx-auto max-w-6xl px-4 pb-16">
          <h2 className="text-3xl font-bold text-slate-900 mb-8">Divisions & Modules</h2>
          <div className="grid md:grid-cols-1 gap-6">
            {project.divisions.map((division: any) => (
              <Card key={division.id} className="p-6 border-slate-200 bg-white">
                <div className="flex items-start gap-4 mb-4">
                  <div className="p-3 bg-blue-100 rounded-lg">
                    <Target className="w-6 h-6 text-blue-600" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-2xl font-bold text-slate-900 mb-1">{division.name}</h3>
                    <p className="text-slate-600 mb-4">{division.description}</p>
                  </div>
                </div>
                <div className="mt-6">
                  <h4 className="font-semibold text-slate-900 mb-3">Modules inclus:</h4>
                  <ul className="grid md:grid-cols-2 gap-3">
                    {division.modules.map((module: string, idx: number) => (
                      <li key={idx} className="flex items-center gap-2 text-slate-700">
                        <span className="w-2 h-2 bg-blue-600 rounded-full"></span>
                        {module}
                      </li>
                    ))}
                  </ul>
                </div>
              </Card>
            ))}
          </div>
        </section>

        {/* CTA Section */}
        <section className="mx-auto max-w-6xl px-4 pb-16">
          <Card className="p-8 bg-gradient-to-r from-blue-600 to-blue-700 border-0 text-white text-center">
            <h3 className="text-2xl font-bold mb-3">Prêt à commencer?</h3>
            <p className="text-blue-100 mb-6">Rejoignez nos formations et transformez votre carrière</p>
            <Link href="/contact">
              <Button className="bg-white text-blue-600 hover:bg-slate-100">S'inscrire Maintenant</Button>
            </Link>
          </Card>
        </section>
      </main>
      <Footer />
    </div>
  )
}
