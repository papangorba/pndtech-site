import { useEffect, useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { Menu, X, ArrowRight } from 'lucide-react'
import { LogoPnd } from './ui'

const liens = [
  { name: 'Accueil', path: '/' },
  { name: 'À propos', path: '/about' },
  { name: 'Services', path: '/services' },
  { name: 'Produits', path: '/products' },
  { name: 'Réalisations', path: '/projects' },
  { name: 'Contact', path: '/contact' },
]

export default function Navbar() {
  const [ouvert, setOuvert] = useState(false)
  const [defile, setDefile] = useState(false)

  useEffect(() => {
    const surDefile = () => setDefile(window.scrollY > 12)
    surDefile()
    window.addEventListener('scroll', surDefile, { passive: true })
    return () => window.removeEventListener('scroll', surDefile)
  }, [])

  return (
    <header className={`sticky top-0 z-50 transition-all duration-300 ${
      defile || ouvert ? 'bg-nuit/85 backdrop-blur-xl border-b border-white/10' : 'bg-transparent border-b border-transparent'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <Link to="/" aria-label="PndTech, accueil" className="transition-transform hover:scale-[1.02]">
            <LogoPnd />
          </Link>

          <nav className="hidden lg:flex items-center gap-1 p-1 rounded-full bg-white/5 border border-white/10">
            {liens.map((l) => (
              <NavLink
                key={l.path}
                to={l.path}
                end
                className={({ isActive }) => `px-4 py-2 rounded-full text-sm font-medium transition-all ${
                  isActive ? 'bg-white text-nuit shadow' : 'text-slate-300 hover:text-white hover:bg-white/5'
                }`}
              >
                {l.name}
              </NavLink>
            ))}
          </nav>

          <Link
            to="/contact"
            className="hidden lg:inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-gradient-to-r from-ambre to-soleil text-nuit font-bold text-sm hover:-translate-y-0.5 transition-all shadow-[0_8px_30px_-8px_rgba(255,138,31,0.7)]"
          >
            Discuter d'un projet <ArrowRight className="w-4 h-4" />
          </Link>

          <button
            onClick={() => setOuvert(!ouvert)}
            className="lg:hidden p-2.5 rounded-xl text-slate-200 bg-white/5 border border-white/10"
            aria-label={ouvert ? 'Fermer le menu' : 'Ouvrir le menu'}
            aria-expanded={ouvert}
          >
            {ouvert ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {ouvert && (
        <div className="lg:hidden border-t border-white/10 bg-nuit/95 px-4 pt-3 pb-6 space-y-1">
          {liens.map((l) => (
            <NavLink
              key={l.path}
              to={l.path}
              end
              onClick={() => setOuvert(false)}
              className={({ isActive }) => `flex items-center justify-between px-4 py-3 rounded-xl text-base font-medium ${
                isActive ? 'bg-soleil/15 text-ambre' : 'text-slate-200 hover:bg-white/5'
              }`}
            >
              {l.name}
              <ArrowRight className="w-4 h-4 opacity-40" />
            </NavLink>
          ))}
          <div className="pt-3">
            <Link
              to="/contact"
              onClick={() => setOuvert(false)}
              className="w-full flex items-center justify-center gap-2 px-4 py-3.5 rounded-full bg-gradient-to-r from-ambre to-soleil text-nuit font-bold"
            >
              Discuter d'un projet <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      )}
    </header>
  )
}
