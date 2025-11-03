import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import Link from "next/link"
import { ArrowLeft, Download, ExternalLink } from "lucide-react"

const modulesData: Record<string, any[]> = {
  scratch: [
    {
      id: 1,
      title: "Initiation à Scratch",
      category: "Débutant",
      description: "Apprenez les bases de la programmation visuelle avec Scratch",
      link: "/pdf/scratch-basics.pdf",
      type: "pdf",
    },
    {
      id: 2,
      title: "Jeux avec Scratch",
      category: "Intermédiaire",
      description: "Créez vos premiers jeux interactifs",
      link: "https://scratch.mit.edu",
      type: "external",
    },
    {
      id: 3,
      title: "Animations Scratch",
      category: "Intermédiaire",
      description: "Créez des animations impressionnantes",
      link: "/videos/scratch-animations",
      type: "video",
    },
  ],
  "web-dev": [
    {
      id: 1,
      title: "HTML5 Essentials",
      category: "Débutant",
      description: "Fondamentaux du HTML5",
      link: "/pdf/html5.pdf",
      type: "pdf",
    },
    {
      id: 2,
      title: "CSS3 Modern Design",
      category: "Intermédiaire",
      description: "Créez des designs modernes avec CSS3",
      link: "/pdf/css3.pdf",
      type: "pdf",
    },
    {
      id: 3,
      title: "JavaScript DOM",
      category: "Avancé",
      description: "Manipulez le DOM avec JavaScript",
      link: "/pdf/javascript-dom.pdf",
      type: "pdf",
    },
  ],
  python: [
    {
      id: 1,
      title: "Python Basics",
      category: "Débutant",
      description: "Démarrez avec Python",
      link: "/pdf/python-basics.pdf",
      type: "pdf",
    },
    {
      id: 2,
      title: "OOP in Python",
      category: "Avancé",
      description: "Programmation orientée objet",
      link: "/pdf/python-oop.pdf",
      type: "pdf",
    },
  ],
  fundamentals: [
    {
      id: 1,
      title: "Programming Basics",
      category: "Débutant",
      description: "Les fondamentaux de la programmation",
      link: "/pdf/programming-basics.pdf",
      type: "pdf",
    },
  ],
  mobile: [
    {
      id: 1,
      title: "React Native Intro",
      category: "Débutant",
      description: "Créez des apps mobiles avec React Native",
      link: "/pdf/react-native.pdf",
      type: "pdf",
    },
  ],
  "data-science": [
    {
      id: 1,
      title: "Data Science Fundamentals",
      category: "Intermédiaire",
      description: "Introduction à la science des données",
      link: "/pdf/data-science.pdf",
      type: "pdf",
    },
  ],
  vex: [
    {
      id: 1,
      title: "VEX Build Guide",
      category: "Débutant",
      description: "Guide de construction robot VEX",
      link: "/pdf/vex-build.pdf",
      type: "pdf",
    },
  ],
  "lego-mindstorms": [
    {
      id: 1,
      title: "LEGO Mindstorms Programming",
      category: "Débutant",
      description: "Programmez vos robots LEGO",
      link: "/pdf/lego-programming.pdf",
      type: "pdf",
    },
  ],
  control: [
    {
      id: 1,
      title: "Advanced Control Systems",
      category: "Avancé",
      description: "Systèmes de contrôle sophistiqués",
      link: "/pdf/control-systems.pdf",
      type: "pdf",
    },
  ],
  navigation: [
    {
      id: 1,
      title: "Autonomous Navigation",
      category: "Avancé",
      description: "Algorithmes de navigation autonome",
      link: "/pdf/navigation.pdf",
      type: "pdf",
    },
  ],
  strategy: [
    {
      id: 1,
      title: "Team Strategy Guide",
      category: "Tous",
      description: "Stratégie et collaboration d'équipe",
      link: "/pdf/strategy.pdf",
      type: "pdf",
    },
  ],
}

export default function DivisionPage({
  params,
}: {
  params: { slug: string; division: string }
}) {
  const modules = modulesData[params.division] || []

  return (
    <main className="min-h-screen bg-slate-50">
      {/* Header */}
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto max-w-6xl px-4 py-6 flex items-center gap-4">
          <Link href={`/projects/${params.slug}`}>
            <Button variant="outline" size="icon">
              <ArrowLeft className="w-4 h-4" />
            </Button>
          </Link>
          <h1 className="text-3xl font-bold text-slate-900 capitalize">{params.division.replace("-", " ")}</h1>
        </div>
      </header>

      {/* Modules List */}
      <section className="mx-auto max-w-6xl px-4 py-16">
        <div className="space-y-4">
          {modules.map((module) => (
            <Card key={module.id} className="p-6 border-slate-200 bg-white hover:shadow-md transition-shadow">
              <div className="flex items-start justify-between mb-3">
                <div>
                  <h3 className="text-xl font-bold text-slate-900">{module.title}</h3>
                  <span className="inline-block mt-2 px-3 py-1 bg-blue-100 text-blue-700 text-sm font-medium rounded">
                    {module.category}
                  </span>
                </div>
              </div>
              <p className="text-slate-600 mb-4">{module.description}</p>
              <Link href={module.link} target="_blank">
                <Button className="bg-blue-600 hover:bg-blue-700">
                  {module.type === "pdf" && (
                    <>
                      <Download className="w-4 h-4 mr-2" />
                      Télécharger
                    </>
                  )}
                  {module.type === "external" && (
                    <>
                      <ExternalLink className="w-4 h-4 mr-2" />
                      Accéder
                    </>
                  )}
                  {module.type === "video" && (
                    <>
                      <ExternalLink className="w-4 h-4 mr-2" />
                      Regarder
                    </>
                  )}
                </Button>
              </Link>
            </Card>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-200 bg-slate-900 text-slate-100 py-8 mt-16">
        <div className="mx-auto max-w-6xl px-4 text-center">
          <p>© 2025 Module de Formation DRPN | Tous droits réservés</p>
        </div>
      </footer>
    </main>
  )
}
