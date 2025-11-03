import { Button } from "@/components/ui/button"
import Link from "next/link"
import { Menu } from "lucide-react"

export function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-slate-200 bg-white/80 backdrop-blur-md">
      <div className="mx-auto max-w-6xl px-4 py-4 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-blue-600 flex items-center justify-center">
            <span className="text-white font-bold text-sm">DRPN-FM</span>
          </div>
          <span className="hidden sm:inline font-bold text-slate-900">DRPN Formations Module </span>
        </Link>

        <nav className="hidden md:flex items-center gap-8">
          <Link href="/" className="text-slate-600 hover:text-slate-900 transition-colors">
            Accueil
          </Link>
          <Link href="/#projects" className="text-slate-600 hover:text-slate-900 transition-colors">
            Formations
          </Link>
          <Link href="/contact" className="text-slate-600 hover:text-slate-900 transition-colors">
            Contact
          </Link>
        </nav>

        <div className="flex items-center gap-4">
          <Link href="/contact" className="hidden sm:inline">
            <Button variant="outline">Contact</Button>
          </Link>
          <Button variant="ghost" size="icon" className="md:hidden">
            <Menu className="w-5 h-5" />
          </Button>
        </div>
      </div>
    </header>
  )
}
