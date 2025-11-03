import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import Link from "next/link"
import { ChevronLeft } from "lucide-react"
import { createClient } from "@/lib/supabase/server"

export default async function ProjectPage({ params }: { params: Promise<{ id: string }> }) {
  const { id: projectId } = await params
  const supabase = await createClient()

  const { data: project } = await supabase.from("projects").select("*").eq("id", projectId).single()

  const { data: divisions } = await supabase.from("divisions").select("*").eq("project_id", projectId).order("name")

  if (!project) {
    return (
      <>
        <Header />
        <main className="min-h-screen flex items-center justify-center">
          <div className="text-center">
            <h1 className="text-3xl font-bold text-gray-900 mb-4">Projet non trouvé</h1>
            <Link href="/">
              <Button className="bg-blue-600 hover:bg-blue-700">Retour à l'accueil</Button>
            </Link>
          </div>
        </main>
        <Footer />
      </>
    )
  }

  return (
    <>
      <Header />
      <main className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-indigo-50">
        <div className="mx-auto max-w-7xl px-4 py-12">
          {/* Back Button */}
          <Link href="/" className="flex items-center gap-2 text-blue-600 hover:text-blue-700 mb-8">
            <ChevronLeft className="w-5 h-5" />
            Retour aux projets
          </Link>

          {/* Project Header */}
          <div className="mb-12">
            {project.logo_url && (
              <img
                src={project.logo_url || "/placeholder.svg"}
                alt={project.name}
                className="w-24 h-24 object-cover rounded mb-6"
              />
            )}
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">{project.name}</h1>
            <p className="text-xl text-gray-600 max-w-3xl">{project.description}</p>
          </div>

          {/* Divisions */}
          <div>
            <h2 className="text-3xl font-bold text-gray-900 mb-8">Divisions</h2>
            {!divisions || divisions.length === 0 ? (
              <Card className="p-12 text-center border-0 bg-white">
                <p className="text-gray-600 text-lg">Aucune division disponible pour le moment</p>
              </Card>
            ) : (
              <div className="grid md:grid-cols-2 gap-8">
                {divisions.map((division) => (
                  <Link key={division.id} href={`/divisions/${division.id}`}>
                    <Card className="h-full p-8 cursor-pointer transition-all hover:shadow-xl hover:-translate-y-2 border-0 bg-white">
                      {division.logo_url && (
                        <img
                          src={division.logo_url || "/placeholder.svg"}
                          alt={division.name}
                          className="w-16 h-16 object-cover rounded mb-4"
                        />
                      )}
                      <h3 className="text-2xl font-bold text-gray-900 mb-3">{division.name}</h3>
                      <p className="text-gray-600 mb-6">{division.description}</p>
                      <Button className="w-full bg-indigo-600 hover:bg-indigo-700 text-white">Voir les modules</Button>
                    </Card>
                  </Link>
                ))}
              </div>
            )}
          </div>
        </div>
      </main>
      <Footer />
    </>
  )
}
