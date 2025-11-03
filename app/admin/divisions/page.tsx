"use client"

import type React from "react"
import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { AdminSidebar } from "@/components/admin-sidebar"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Trash2, Edit2, Plus, X, Upload } from "lucide-react"
import { createClient } from "@/lib/supabase/client"
import type { Project, Division } from "@/lib/db-types"

export default function AdminDivisions() {
  const router = useRouter()
  const supabase = createClient()
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [divisions, setDivisions] = useState<Division[]>([])
  const [projects, setProjects] = useState<Project[]>([])
  const [showForm, setShowForm] = useState(false)
  const [editingId, setEditingId] = useState<string | null>(null)
  const [loading, setLoading] = useState(true)
  const [isSaving, setIsSaving] = useState(false)
  const [formData, setFormData] = useState({
    name: "",
    description: "",
    logo_url: "" as string | null,
    project_id: "",
  })

  useEffect(() => {
    const authToken = localStorage.getItem("adminAuth")
    if (!authToken) {
      router.push("/admin/login")
      return
    }

    setIsAuthenticated(true)
    fetchData()
  }, [router])

  const fetchData = async () => {
    try {
      const { data: projectsData } = await supabase.from("projects").select("*").order("created_at")

      const { data: divisionsData } = await supabase.from("divisions").select("*").order("name")

      setProjects(projectsData || [])
      setDivisions(divisionsData || [])

      if (projectsData && projectsData.length > 0) {
        setFormData((prev) => ({ ...prev, project_id: projectsData[0].id }))
      }
    } catch (error) {
      console.error("Error fetching data:", error)
    } finally {
      setLoading(false)
    }
  }

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      try {
        const base64 = await new Promise<string>((resolve) => {
          const reader = new FileReader()
          reader.onloadend = () => resolve(reader.result as string)
          reader.readAsDataURL(file)
        })
        setFormData({ ...formData, logo_url: base64 })
      } catch (error) {
        console.error("Error uploading image:", error)
      }
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!formData.name || !formData.description || !formData.project_id) return

    setIsSaving(true)
    try {
      if (editingId) {
        const { error } = await supabase.from("divisions").update(formData).eq("id", editingId)

        if (error) throw error
      } else {
        const { error } = await supabase.from("divisions").insert([formData])

        if (error) throw error
      }

      await fetchData()
      setFormData({ name: "", description: "", logo_url: null, project_id: projects[0]?.id || "" })
      setShowForm(false)
      setEditingId(null)
    } catch (error) {
      console.error("Error saving division:", error)
      alert("Erreur lors de l'enregistrement")
    } finally {
      setIsSaving(false)
    }
  }

  const handleEdit = (division: Division) => {
    setFormData({
      name: division.name,
      description: division.description || "",
      logo_url: division.logo_url,
      project_id: division.project_id,
    })
    setEditingId(division.id)
    setShowForm(true)
  }

  const handleDelete = async (id: string) => {
    if (!confirm("Êtes-vous sûr de vouloir supprimer cette division ?")) return

    try {
      const { error } = await supabase.from("divisions").delete().eq("id", id)

      if (error) throw error
      await fetchData()
    } catch (error) {
      console.error("Error deleting division:", error)
      alert("Erreur lors de la suppression")
    }
  }

  const getProjectName = (projectId: string) => {
    return projects.find((p) => p.id === projectId)?.name || "Projet inconnu"
  }

  if (!isAuthenticated || loading) {
    return <div className="flex h-screen items-center justify-center">Chargement...</div>
  }

  return (
    <div className="flex h-screen bg-gray-100">
      <AdminSidebar />

      <main className="flex-1 overflow-auto">
        <div className="p-8">
          <div className="flex justify-between items-center mb-8">
            <h1 className="text-3xl font-bold text-gray-900">Gérer les Divisions</h1>
            <Button
              onClick={() => {
                setShowForm(!showForm)
                setEditingId(null)
                setFormData({ name: "", description: "", logo_url: null, project_id: projects[0]?.id || "" })
              }}
              className="bg-indigo-600 hover:bg-indigo-700"
            >
              <Plus className="w-4 h-4 mr-2" />
              Ajouter une Division
            </Button>
          </div>

          {/* Form */}
          {showForm && (
            <Card className="p-6 bg-white border-0 shadow-sm mb-8">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-xl font-bold text-gray-900">{editingId ? "Modifier" : "Nouvelle"} Division</h2>
                <button
                  onClick={() => {
                    setShowForm(false)
                    setEditingId(null)
                    setFormData({ name: "", description: "", logo_url: null, project_id: projects[0]?.id || "" })
                  }}
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Projet</label>
                  <select
                    value={formData.project_id}
                    onChange={(e) => setFormData({ ...formData, project_id: e.target.value })}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  >
                    {projects.map((p) => (
                      <option key={p.id} value={p.id}>
                        {p.name}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Nom de la Division</label>
                  <input
                    type="text"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="Ex: Coding avec Scratch"
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Description</label>
                  <textarea
                    value={formData.description}
                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                    placeholder="Description de la division"
                    rows={3}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Logo Image</label>
                  <div className="flex items-center gap-4">
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleImageUpload}
                      className="flex-1 px-4 py-2 border border-gray-300 rounded-lg"
                    />
                    <Upload className="w-5 h-5 text-gray-400" />
                  </div>
                  {formData.logo_url && (
                    <div className="mt-3">
                      <img
                        src={formData.logo_url || "/placeholder.svg"}
                        alt="Preview"
                        className="w-20 h-20 object-cover rounded-lg"
                      />
                    </div>
                  )}
                </div>
                <div className="flex gap-3">
                  <Button type="submit" className="bg-indigo-600 hover:bg-indigo-700" disabled={isSaving}>
                    {isSaving ? "Enregistrement..." : editingId ? "Mettre à jour" : "Créer"}
                  </Button>
                  <Button
                    type="button"
                    onClick={() => {
                      setShowForm(false)
                      setEditingId(null)
                      setFormData({ name: "", description: "", logo_url: null, project_id: projects[0]?.id || "" })
                    }}
                    variant="outline"
                  >
                    Annuler
                  </Button>
                </div>
              </form>
            </Card>
          )}

          {/* Divisions List */}
          <div className="space-y-4">
            {divisions.length === 0 ? (
              <Card className="p-8 text-center bg-white border-0">
                <p className="text-gray-500">Aucune division disponible</p>
              </Card>
            ) : (
              divisions.map((division) => (
                <Card key={division.id} className="p-6 bg-white border-0 shadow-sm">
                  <div className="flex items-start justify-between">
                    <div className="flex items-start gap-4 flex-1">
                      <div className="w-16 h-16 flex items-center justify-center bg-gray-100 rounded-lg flex-shrink-0">
                        {division.logo_url && (
                          <img
                            src={division.logo_url || "/placeholder.svg"}
                            alt={division.name}
                            className="w-full h-full object-cover rounded-lg"
                          />
                        )}
                      </div>
                      <div className="flex-1">
                        <h3 className="text-lg font-bold text-gray-900">{division.name}</h3>
                        <p className="text-gray-600 text-sm mt-1">{division.description}</p>
                        <p className="text-gray-500 text-xs mt-2">Projet: {getProjectName(division.project_id)}</p>
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <Button onClick={() => handleEdit(division)} variant="outline" size="sm">
                        <Edit2 className="w-4 h-4" />
                      </Button>
                      <Button
                        onClick={() => handleDelete(division.id)}
                        variant="outline"
                        size="sm"
                        className="text-red-600 hover:text-red-700"
                      >
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                </Card>
              ))
            )}
          </div>
        </div>
      </main>
    </div>
  )
}
