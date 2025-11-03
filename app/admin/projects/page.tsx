"use client"

import type React from "react"
import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { AdminSidebar } from "@/components/admin-sidebar"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Trash2, Edit2, Plus, X, Upload } from "lucide-react"
import { createClient } from "@/lib/supabase/client"
import type { Project } from "@/lib/db-types"

export default function AdminProjects() {
  const router = useRouter()
  const supabase = createClient()
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [projects, setProjects] = useState<Project[]>([])
  const [showForm, setShowForm] = useState(false)
  const [editingId, setEditingId] = useState<string | null>(null)
  const [loading, setLoading] = useState(true)
  const [isSaving, setIsSaving] = useState(false)
  const [formData, setFormData] = useState({
    name: "",
    description: "",
    logo_url: "" as string | null,
  })

  useEffect(() => {
    const authToken = localStorage.getItem("adminAuth")
    if (!authToken) {
      router.push("/admin/login")
      return
    }

    setIsAuthenticated(true)
    fetchProjects()
  }, [router])

  const fetchProjects = async () => {
    try {
      const { data, error } = await supabase.from("projects").select("*").order("created_at", { ascending: false })

      if (error) throw error
      setProjects(data || [])
    } catch (error) {
      console.error("Error fetching projects:", error)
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
    if (!formData.name || !formData.description) return

    setIsSaving(true)
    try {
      if (editingId) {
        const { error } = await supabase.from("projects").update(formData).eq("id", editingId)

        if (error) throw error
      } else {
        const { error } = await supabase.from("projects").insert([formData])

        if (error) throw error
      }

      await fetchProjects()
      setFormData({ name: "", description: "", logo_url: null })
      setShowForm(false)
      setEditingId(null)
    } catch (error) {
      console.error("Error saving project:", error)
      alert("Erreur lors de l'enregistrement")
    } finally {
      setIsSaving(false)
    }
  }

  const handleEdit = (project: Project) => {
    setFormData({
      name: project.name,
      description: project.description || "",
      logo_url: project.logo_url,
    })
    setEditingId(project.id)
    setShowForm(true)
  }

  const handleDelete = async (id: string) => {
    if (!confirm("Êtes-vous sûr de vouloir supprimer ce projet ?")) return

    try {
      const { error } = await supabase.from("projects").delete().eq("id", id)

      if (error) throw error
      await fetchProjects()
    } catch (error) {
      console.error("Error deleting project:", error)
      alert("Erreur lors de la suppression")
    }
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
            <h1 className="text-3xl font-bold text-gray-900">Gérer les Projets</h1>
            <Button
              onClick={() => {
                setShowForm(!showForm)
                setEditingId(null)
                setFormData({ name: "", description: "", logo_url: null })
              }}
              className="bg-blue-600 hover:bg-blue-700"
            >
              <Plus className="w-4 h-4 mr-2" />
              Ajouter un Projet
            </Button>
          </div>

          {/* Form */}
          {showForm && (
            <Card className="p-6 bg-white border-0 shadow-sm mb-8">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-xl font-bold text-gray-900">{editingId ? "Modifier" : "Nouveau"} Projet</h2>
                <button
                  onClick={() => {
                    setShowForm(false)
                    setEditingId(null)
                    setFormData({ name: "", description: "", logo_url: null })
                  }}
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Nom du Projet</label>
                  <input
                    type="text"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="Ex: Caravane Coding Pour Tous"
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Description</label>
                  <textarea
                    value={formData.description}
                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                    placeholder="Description du projet"
                    rows={3}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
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
                  <Button type="submit" className="bg-blue-600 hover:bg-blue-700" disabled={isSaving}>
                    {isSaving ? "Enregistrement..." : editingId ? "Mettre à jour" : "Créer"}
                  </Button>
                  <Button
                    type="button"
                    onClick={() => {
                      setShowForm(false)
                      setEditingId(null)
                      setFormData({ name: "", description: "", logo_url: null })
                    }}
                    variant="outline"
                  >
                    Annuler
                  </Button>
                </div>
              </form>
            </Card>
          )}

          {/* Projects List */}
          <div className="space-y-4">
            {projects.length === 0 ? (
              <Card className="p-8 text-center bg-white border-0">
                <p className="text-gray-500">Aucun projet disponible</p>
              </Card>
            ) : (
              projects.map((project) => (
                <Card key={project.id} className="p-6 bg-white border-0 shadow-sm">
                  <div className="flex items-start justify-between">
                    <div className="flex items-start gap-4 flex-1">
                      <div className="w-16 h-16 flex items-center justify-center bg-gray-100 rounded-lg flex-shrink-0">
                        {project.logo_url && (
                          <img
                            src={project.logo_url || "/placeholder.svg"}
                            alt={project.name}
                            className="w-full h-full object-cover rounded-lg"
                          />
                        )}
                      </div>
                      <div className="flex-1">
                        <h3 className="text-lg font-bold text-gray-900">{project.name}</h3>
                        <p className="text-gray-600 text-sm mt-1">{project.description}</p>
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <Button onClick={() => handleEdit(project)} variant="outline" size="sm">
                        <Edit2 className="w-4 h-4" />
                      </Button>
                      <Button
                        onClick={() => handleDelete(project.id)}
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
