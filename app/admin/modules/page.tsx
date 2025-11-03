"use client"

import type React from "react"
import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { AdminSidebar } from "@/components/admin-sidebar"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Trash2, Edit2, Plus, X, Upload, Download } from "lucide-react"
import { createClient } from "@/lib/supabase/client"
import type { Module, Resource, Division } from "@/lib/db-types"

export default function AdminModules() {
  const router = useRouter()
  const supabase = createClient()
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [modules, setModules] = useState<Module[]>([])
  const [divisions, setDivisions] = useState<Division[]>([])
  const [resources, setResources] = useState<Resource[]>([])
  const [showForm, setShowForm] = useState(false)
  const [editingId, setEditingId] = useState<string | null>(null)
  const [loading, setLoading] = useState(true)
  const [isSaving, setIsSaving] = useState(false)
  const [formData, setFormData] = useState({
    name: "",
    description: "",
    division_id: "",
    files: [] as Array<{ name: string; url: string; type: string }>,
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
      const { data: divisionsData } = await supabase.from("divisions").select("*").order("name")

      const { data: modulesData } = await supabase.from("modules").select("*").order("name")

      const { data: resourcesData } = await supabase.from("resources").select("*")

      setDivisions(divisionsData || [])
      setModules(modulesData || [])
      setResources(resourcesData || [])

      if (divisionsData && divisionsData.length > 0) {
        setFormData((prev) => ({ ...prev, division_id: divisionsData[0].id }))
      }
    } catch (error) {
      console.error("Error fetching data:", error)
    } finally {
      setLoading(false)
    }
  }

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files
    if (files) {
      for (let i = 0; i < files.length; i++) {
        const file = files[i]
        try {
          const base64 = await new Promise<string>((resolve) => {
            const reader = new FileReader()
            reader.onloadend = () => resolve(reader.result as string)
            reader.readAsArrayBuffer(file)
          })

          const base64String = await new Promise<string>((resolve) => {
            const reader = new FileReader()
            reader.onloadend = () => resolve(reader.result as string)
            reader.readAsDataURL(file)
          })

          setFormData((prev) => ({
            ...prev,
            files: [...prev.files, { name: file.name, url: base64String, type: file.type }],
          }))
        } catch (error) {
          console.error("Error uploading file:", error)
        }
      }
    }
  }

  const removeFile = (index: number) => {
    setFormData((prev) => ({
      ...prev,
      files: prev.files.filter((_, i) => i !== index),
    }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!formData.name || !formData.description || !formData.division_id) return

    setIsSaving(true)
    try {
      if (editingId) {
        const { error } = await supabase
          .from("modules")
          .update({
            name: formData.name,
            description: formData.description,
            division_id: formData.division_id,
          })
          .eq("id", editingId)

        if (error) throw error

        // Handle resource updates
        for (const file of formData.files) {
          const { error: resourceError } = await supabase.from("resources").insert([
            {
              module_id: editingId,
              name: file.name,
              file_url: file.url,
              file_type: file.type,
            },
          ])

          if (resourceError) throw resourceError
        }
      } else {
        const { data: newModule, error } = await supabase
          .from("modules")
          .insert([
            {
              name: formData.name,
              description: formData.description,
              division_id: formData.division_id,
            },
          ])
          .select()

        if (error) throw error

        if (newModule && newModule.length > 0) {
          const moduleId = newModule[0].id

          // Add resources
          for (const file of formData.files) {
            const { error: resourceError } = await supabase.from("resources").insert([
              {
                module_id: moduleId,
                name: file.name,
                file_url: file.url,
                file_type: file.type,
              },
            ])

            if (resourceError) throw resourceError
          }
        }
      }

      await fetchData()
      setFormData({
        name: "",
        description: "",
        division_id: divisions[0]?.id || "",
        files: [],
      })
      setShowForm(false)
      setEditingId(null)
    } catch (error) {
      console.error("Error saving module:", error)
      alert("Erreur lors de l'enregistrement")
    } finally {
      setIsSaving(false)
    }
  }

  const handleEdit = (module: Module) => {
    const moduleResources = resources.filter((r) => r.module_id === module.id)
    setFormData({
      name: module.name,
      description: module.description || "",
      division_id: module.division_id,
      files: moduleResources.map((r) => ({ name: r.name, url: r.file_url, type: r.file_type || "" })),
    })
    setEditingId(module.id)
    setShowForm(true)
  }

  const handleDelete = async (id: string) => {
    if (!confirm("Êtes-vous sûr de vouloir supprimer ce module ?")) return

    try {
      const { error } = await supabase.from("modules").delete().eq("id", id)

      if (error) throw error
      await fetchData()
    } catch (error) {
      console.error("Error deleting module:", error)
      alert("Erreur lors de la suppression")
    }
  }

  const getDivisionName = (divisionId: string) => {
    return divisions.find((d) => d.id === divisionId)?.name || "Division inconnue"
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
            <h1 className="text-3xl font-bold text-gray-900">Gérer les Modules</h1>
            <Button
              onClick={() => {
                setShowForm(!showForm)
                setEditingId(null)
                setFormData({
                  name: "",
                  description: "",
                  division_id: divisions[0]?.id || "",
                  files: [],
                })
              }}
              className="bg-green-600 hover:bg-green-700"
            >
              <Plus className="w-4 h-4 mr-2" />
              Ajouter un Module
            </Button>
          </div>

          {/* Form */}
          {showForm && (
            <Card className="p-6 bg-white border-0 shadow-sm mb-8">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-xl font-bold text-gray-900">{editingId ? "Modifier" : "Nouveau"} Module</h2>
                <button
                  onClick={() => {
                    setShowForm(false)
                    setEditingId(null)
                    setFormData({
                      name: "",
                      description: "",
                      division_id: divisions[0]?.id || "",
                      files: [],
                    })
                  }}
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Division</label>
                  <select
                    value={formData.division_id}
                    onChange={(e) => setFormData({ ...formData, division_id: e.target.value })}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                  >
                    {divisions.map((d) => (
                      <option key={d.id} value={d.id}>
                        {d.name}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Nom du Module</label>
                  <input
                    type="text"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="Ex: Débuter avec Scratch"
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Description</label>
                  <textarea
                    value={formData.description}
                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                    placeholder="Description du module"
                    rows={3}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Uploader des Fichiers (PDF, images, etc.)
                  </label>
                  <div className="flex items-center gap-4 mb-3">
                    <input
                      type="file"
                      multiple
                      onChange={handleFileUpload}
                      className="flex-1 px-4 py-2 border border-gray-300 rounded-lg text-sm"
                    />
                    <Upload className="w-5 h-5 text-gray-400" />
                  </div>
                  {formData.files.length > 0 && (
                    <div className="bg-blue-50 p-3 rounded-lg">
                      <p className="text-sm font-medium text-gray-700 mb-2">
                        Fichiers uploadés ({formData.files.length}):
                      </p>
                      <div className="space-y-2">
                        {formData.files.map((file, idx) => (
                          <div
                            key={idx}
                            className="flex items-center justify-between bg-white p-2 rounded border border-blue-200"
                          >
                            <div className="flex items-center gap-2 flex-1">
                              <Download className="w-4 h-4 text-blue-600" />
                              <span className="text-sm text-gray-700 truncate">{file.name}</span>
                            </div>
                            <button
                              type="button"
                              onClick={() => removeFile(idx)}
                              className="text-red-600 hover:text-red-700 font-medium text-sm"
                            >
                              Supprimer
                            </button>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
                <div className="flex gap-3">
                  <Button type="submit" className="bg-green-600 hover:bg-green-700" disabled={isSaving}>
                    {isSaving ? "Enregistrement..." : editingId ? "Mettre à jour" : "Créer"}
                  </Button>
                  <Button
                    type="button"
                    onClick={() => {
                      setShowForm(false)
                      setEditingId(null)
                      setFormData({
                        name: "",
                        description: "",
                        division_id: divisions[0]?.id || "",
                        files: [],
                      })
                    }}
                    variant="outline"
                  >
                    Annuler
                  </Button>
                </div>
              </form>
            </Card>
          )}

          {/* Modules List */}
          <div className="space-y-4">
            {modules.length === 0 ? (
              <Card className="p-8 text-center bg-white border-0">
                <p className="text-gray-500">Aucun module disponible</p>
              </Card>
            ) : (
              modules.map((module) => {
                const moduleResources = resources.filter((r) => r.module_id === module.id)
                return (
                  <Card key={module.id} className="p-6 bg-white border-0 shadow-sm">
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex-1">
                        <h3 className="text-lg font-bold text-gray-900">{module.name}</h3>
                        <p className="text-gray-600 text-sm mt-1">{module.description}</p>
                        <p className="text-gray-500 text-xs mt-2">Division: {getDivisionName(module.division_id)}</p>
                      </div>
                      <div className="flex gap-2">
                        <Button onClick={() => handleEdit(module)} variant="outline" size="sm">
                          <Edit2 className="w-4 h-4" />
                        </Button>
                        <Button
                          onClick={() => handleDelete(module.id)}
                          variant="outline"
                          size="sm"
                          className="text-red-600 hover:text-red-700"
                        >
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      </div>
                    </div>
                    {moduleResources.length > 0 && (
                      <div className="mt-4 pt-4 border-t">
                        <p className="text-xs font-medium text-gray-700 mb-2">
                          Ressources attachées ({moduleResources.length}):
                        </p>
                        <div className="flex flex-wrap gap-2">
                          {moduleResources.map((resource) => (
                            <span
                              key={resource.id}
                              className="px-2 py-1 bg-green-100 text-green-700 text-xs rounded border border-green-200"
                            >
                              {resource.name}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}
                  </Card>
                )
              })
            )}
          </div>
        </div>
      </main>
    </div>
  )
}
