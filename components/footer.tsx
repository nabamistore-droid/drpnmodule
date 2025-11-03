import Link from "next/link"

export function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-slate-900 text-slate-100 py-12">
      <div className="mx-auto max-w-6xl px-4">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          <div>
            <h3 className="font-bold text-white mb-4">DRPN Formations</h3>
            <p className="text-slate-400 text-sm">Modules de formation pour tous les niveaux</p>
          </div>
          <div>
            <h4 className="font-semibold text-white mb-4">Liens</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/" className="text-slate-400 hover:text-white transition-colors">
                  Accueil
                </Link>
              </li>
              <li>
                <Link href="/#projects" className="text-slate-400 hover:text-white transition-colors">
                  Formations
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-slate-400 hover:text-white transition-colors">
                  Contact
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold text-white mb-4">Contact</h4>
            <p className="text-slate-400 text-sm">
              Email: contact@drpn.org
              <br />
              Téléphone: +212 XXXX XXXX
            </p>
          </div>
        </div>
        <div className="border-t border-slate-800 pt-8 text-center">
          <p className="text-slate-400 text-sm">© 2025 Module de Formation DRPN | Tous droits réservés</p>
        </div>
      </div>
    </footer>
  )
}
