import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import Link from "next/link"
import { createClient } from "@/lib/supabase/server"
import { Download } from "lucide-react"

export default async function DivisionPage({ params }: { params: Promise<{ id: string }> }) {
  const { id: divisionId } = await params
  const supabase = await createClient()

  const { data: division } = await supabase.from("divisions").select("*").eq("id", divisionId).single()

  const { data: modules } = await supabase.from("modules").select("*").eq("division_id", divisionId).order("name")

  let project = null
  if (division) {
    const { data: projectData } = await supabase.from("projects").select("*").eq("id", division.project_id).single()
    project = projectData
  }

  if (!division || !project) {
    return (
      <>
        <Header />
        <main className="min-h-screen flex items-center justify-center">
          <div className="text-center">
            <h1 className="text-3xl font-bold text-gray-900 mb-4">Division non trouvée</h1>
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
          {/* Breadcrumb */}
          <div className="flex items-center gap-2 text-gray-600 mb-8">
            <Link href="/" className="text-blue-600 hover:text-blue-700">
              Accueil
            </Link>
            <span>/</span>
            <Link href={`/projects/${project.id}`} className="text-blue-600 hover:text-blue-700">
              {project.name}
            </Link>
            <span>/</span>
            <span className="text-gray-900">{division.name}</span>
          </div>

          {/* Division Header */}
          <div className="mb-12">
            {division.logo_url && (
              <img
                src={division.logo_url || "/placeholder.svg"}
                alt={division.name}
                className="w-24 h-24 object-cover rounded mb-6"
              />
            )}
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">{division.name}</h1>
            <p className="text-xl text-gray-600 max-w-3xl">{division.description}</p>
          </div>

          {/* Modules with Resources */}
          <div>
            <h2 className="text-3xl font-bold text-gray-900 mb-8">Ressources et Modules de Formation</h2>

            {!modules || modules.length === 0 ? (
              <Card className="p-12 text-center border-0 bg-white">
                <p className="text-gray-600 text-lg">Aucun module disponible pour le moment</p>
              </Card>
            ) : (
              <div className="space-y-6">
                {modules.map(async (module) => {
                  const { data: resources } = await supabase.from("resources").select("*").eq("module_id", module.id)

                  return (
                    <Card key={module.id} className="p-6 border-0 bg-white hover:shadow-lg transition-shadow">
                      <div>
                        <h3 className="text-xl font-bold text-gray-900 mb-2">{module.name}</h3>
                        <p className="text-gray-600 mb-4">{module.description}</p>

                        {/* Resources */}
                        {resources && resources.length > 0 && (
                          <div className="mt-6 space-y-3 border-t pt-6">
                            <p className="text-sm font-semibold text-gray-700">Ressources:</p>
                            <div className="space-y-2">
                              {resources.map((resource) => (
                                <a
                                  key={resource.id}
                                  href={resource.file_url}
                                  download
                                  className="flex items-center gap-3 p-3 bg-blue-50 rounded-lg hover:bg-blue-100 transition-colors"
                                >
                                  <Download className="w-5 h-5 text-blue-600" />
                                  <span className="text-sm text-gray-900 font-medium">{resource.name}</span>
                                  {resource.file_type && (
                                    <span className="text-xs text-gray-500 ml-auto">{resource.file_type}</span>
                                  )}
                                </a>
                              ))}
                            </div>
                          </div>
                        )}
                      </div>
                    </Card>
                  )
                })}
              </div>
            )}
          </div>
        </div>
      </main>
      <Footer />
    </>
  )
}
