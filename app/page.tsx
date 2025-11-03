import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import Link from "next/link"
import { createClient } from "@/lib/supabase/server"

export default async function Home() {
  const supabase = await createClient()

  const { data: projects, error } = await supabase.from("projects").select("*").order("created_at")

  if (error) {
    console.error("Error fetching projects:", error)
  }

  return (
    <>
      <Header />
      <main className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-indigo-50">
        {/* Hero Section */}
        <section className="mx-auto max-w-7xl px-4 py-20 text-center">
          <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">DRPN -  Modules de Formation</h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-12">
            Explorez les programmes de formation innovants et accédez à tous les supports pédagogiques et administratifs 
          </p>
        </section>

        {/* Projects Grid */}
        <section className="mx-auto max-w-7xl px-4 pb-24">
          {!projects || projects.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-gray-600 text-lg">Aucun projet disponible pour le moment</p>
            </div>
          ) : (
            <div className="grid md:grid-cols-2 gap-8">
              {projects.map((project) => (
                <Link key={project.id} href={`/projects/${project.id}`}>
                  <Card className="h-full p-8 cursor-pointer transition-all hover:shadow-xl hover:-translate-y-2 border-0 bg-white">
                    {project.logo_url && (
                      <img
                        src={project.logo_url || "/placeholder.svg"}
                        alt={project.name}
                        className="w-20 h-20 object-cover rounded mb-6"
                      />
                    )}
                    <h2 className="text-2xl font-bold text-gray-900 mb-3">{project.name}</h2>
                    <p className="text-gray-600 mb-8 leading-relaxed">{project.description}</p>
                    <Button className="w-full bg-blue-600 hover:bg-blue-700 text-white">Explorer les formations</Button>
                  </Card>
                </Link>
              ))}
            </div>
          )}
        </section>
      </main>
      <Footer />
    </>
  )
}
