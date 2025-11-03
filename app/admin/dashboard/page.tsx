"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { AdminSidebar } from "@/components/admin-sidebar"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { Folder, Grid, BookOpen } from "lucide-react"
import { initializeData, getProjects, getDivisions, getModules } from "@/lib/admin-store"

export default function AdminDashboard() {
  const router = useRouter()
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [stats, setStats] = useState({ projects: 0, divisions: 0, modules: 0 })

  useEffect(() => {
    const authToken = localStorage.getItem("adminAuth")
    if (!authToken) {
      router.push("/admin/login")
      return
    }

    setIsAuthenticated(true)
    initializeData()
    setStats({
      projects: getProjects().length,
      divisions: getDivisions().length,
      modules: getModules().length,
    })
  }, [router])

  if (!isAuthenticated) return <div className="min-h-screen flex items-center justify-center">Chargement...</div>

  const handleLogout = () => {
    localStorage.removeItem("adminAuth")
    localStorage.removeItem("adminEmail")
    router.push("/admin/login")
  }

  return (
    <div className="flex h-screen bg-gray-100">
      <AdminSidebar />

      <main className="flex-1 overflow-auto">
        <div className="p-8">
          <div className="flex justify-between items-center mb-8">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">Tableau de Bord</h1>
              <p className="text-gray-600 mt-1">Bienvenue sur le panneau d'administration DRPN</p>
            </div>
            <Button onClick={handleLogout} className="bg-red-600 hover:bg-red-700">
              Déconnexion
            </Button>
          </div>

          {/* Stats Grid */}
          <div className="grid md:grid-cols-3 gap-6 mb-8">
            <Card className="p-6 bg-white border-0 shadow-sm">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-600 text-sm font-medium">Projets</p>
                  <p className="text-4xl font-bold text-gray-900 mt-2">{stats.projects}</p>
                </div>
                <div className="p-3 bg-blue-100 rounded-lg">
                  <Folder className="w-6 h-6 text-blue-600" />
                </div>
              </div>
            </Card>

            <Card className="p-6 bg-white border-0 shadow-sm">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-600 text-sm font-medium">Divisions</p>
                  <p className="text-4xl font-bold text-gray-900 mt-2">{stats.divisions}</p>
                </div>
                <div className="p-3 bg-indigo-100 rounded-lg">
                  <Grid className="w-6 h-6 text-indigo-600" />
                </div>
              </div>
            </Card>

            <Card className="p-6 bg-white border-0 shadow-sm">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-600 text-sm font-medium">Modules</p>
                  <p className="text-4xl font-bold text-gray-900 mt-2">{stats.modules}</p>
                </div>
                <div className="p-3 bg-green-100 rounded-lg">
                  <BookOpen className="w-6 h-6 text-green-600" />
                </div>
              </div>
            </Card>
          </div>

          {/* Quick Actions */}
          <Card className="p-6 bg-white border-0 shadow-sm">
            <h2 className="text-xl font-bold text-gray-900 mb-6">Actions Rapides</h2>
            <div className="grid md:grid-cols-4 gap-4">
              <Link href="/admin/projects">
                <Button className="w-full bg-blue-600 hover:bg-blue-700">Gérer les Projets</Button>
              </Link>
              <Link href="/admin/divisions">
                <Button className="w-full bg-indigo-600 hover:bg-indigo-700">Gérer les Divisions</Button>
              </Link>
              <Link href="/admin/modules">
                <Button className="w-full bg-green-600 hover:bg-green-700">Gérer les Modules</Button>
              </Link>
              <Link href="/">
                <Button variant="outline" className="w-full bg-transparent">
                  Voir le Site
                </Button>
              </Link>
            </div>
          </Card>
        </div>
      </main>
    </div>
  )
}
