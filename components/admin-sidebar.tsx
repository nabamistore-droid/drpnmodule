"use client"

import Link from "next/link"
import { useRouter, usePathname } from "next/navigation"
import { Button } from "@/components/ui/button"
import { LayoutDashboard, Folder, Grid, BookOpen, LogOut } from "lucide-react"

export function AdminSidebar() {
  const router = useRouter()
  const pathname = usePathname()

  const handleLogout = () => {
    localStorage.removeItem("adminAuth")
    localStorage.removeItem("adminEmail")
    router.push("/admin/login")
  }

  const isActive = (path: string) => pathname === path

  return (
    <aside className="w-64 bg-gray-900 text-white h-screen flex flex-col">
      <div className="p-6 border-b border-gray-800">
        <h1 className="text-2xl font-bold">DRPN Admin</h1>
        <p className="text-gray-400 text-sm mt-1">Gestion des formations</p>
      </div>

      <nav className="flex-1 p-4 space-y-2">
        <Link href="/admin/dashboard">
          <div
            className={`flex items-center gap-3 px-4 py-3 rounded-lg transition ${isActive("/admin/dashboard") ? "bg-blue-600" : "hover:bg-gray-800"}`}
          >
            <LayoutDashboard className="w-5 h-5" />
            <span>Tableau de bord</span>
          </div>
        </Link>

        <Link href="/admin/projects">
          <div
            className={`flex items-center gap-3 px-4 py-3 rounded-lg transition ${isActive("/admin/projects") ? "bg-blue-600" : "hover:bg-gray-800"}`}
          >
            <Folder className="w-5 h-5" />
            <span>Projets</span>
          </div>
        </Link>

        <Link href="/admin/divisions">
          <div
            className={`flex items-center gap-3 px-4 py-3 rounded-lg transition ${isActive("/admin/divisions") ? "bg-blue-600" : "hover:bg-gray-800"}`}
          >
            <Grid className="w-5 h-5" />
            <span>Divisions</span>
          </div>
        </Link>

        <Link href="/admin/modules">
          <div
            className={`flex items-center gap-3 px-4 py-3 rounded-lg transition ${isActive("/admin/modules") ? "bg-blue-600" : "hover:bg-gray-800"}`}
          >
            <BookOpen className="w-5 h-5" />
            <span>Modules</span>
          </div>
        </Link>
      </nav>

      <div className="p-4 border-t border-gray-800">
        <Button
          onClick={handleLogout}
          className="w-full bg-red-600 hover:bg-red-700 flex items-center justify-center gap-2"
        >
          <LogOut className="w-4 h-4" />
          Déconnexion
        </Button>
      </div>
    </aside>
  )
}
