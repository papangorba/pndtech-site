import { Link } from 'react-router-dom'
import { Mail, Phone, MapPin, MessageCircle, ArrowUpRight } from 'lucide-react'
import { LogoPnd } from './ui'

const navigation = [
  ['Accueil', '/'], ['À propos', '/about'], ['Services', '/services'],
  ['Produits', '/products'], ['Réalisations', '/projects'], ['Contact', '/contact'],
]
const expertises = ['Développement web', 'Applications mobiles', 'Plateformes SaaS', 'Logiciels métier', 'Conseil & sécurité SI']

export default function Footer() {
  return (
    <footer className="relative bg-nuit text-slate-300">
      <div className="bande-tissee opacity-90" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-4 space-y-5">
            <Link to="/" aria-label="PndTech, accueil"><LogoPnd taille="sm" /></Link>
            <p className="text-slate-400 text-sm leading-relaxed max-w-sm">
              Studio d'ingénierie logicielle basé à Dakar. Nous concevons, sécurisons et faisons vivre des applications web et mobiles, des plateformes SaaS et des logiciels métier.
            </p>
            <div className="flex items-center gap-2.5">
              <a href="https://wa.me/221772995725" target="_blank" rel="noreferrer" aria-label="WhatsApp"
                className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-slate-300 hover:text-emerald-400 hover:border-emerald-400/50 transition-colors">
                <MessageCircle className="w-4.5 h-4.5" />
              </a>
              <a href="mailto:contact@pndtech-sn.com" aria-label="E-mail"
                className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-slate-300 hover:text-ambre hover:border-soleil/50 transition-colors">
                <Mail className="w-4.5 h-4.5" />
              </a>
            </div>
          </div>

          <div className="lg:col-span-2">
            <h3 className="text-white font-semibold text-sm uppercase tracking-wider mb-4">Navigation</h3>
            <ul className="space-y-2.5 text-sm">
              {navigation.map(([nom, chemin]) => (
                <li key={chemin}><Link to={chemin} className="hover:text-ambre transition-colors">{nom}</Link></li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h3 className="text-white font-semibold text-sm uppercase tracking-wider mb-4">Expertises</h3>
            <ul className="space-y-2.5 text-sm">
              {expertises.map((e) => (
                <li key={e}><Link to="/services" className="hover:text-menthe transition-colors">{e}</Link></li>
              ))}
              <li className="pt-2">
                <Link to="/projects" className="inline-flex items-center gap-1 text-ambre hover:underline">
                  Ñu Demm & Sénégal Immo <ArrowUpRight className="w-3.5 h-3.5" />
                </Link>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h3 className="text-white font-semibold text-sm uppercase tracking-wider mb-4">Contact direct</h3>
            <ul className="space-y-3 text-sm text-slate-400">
              <li className="flex items-start gap-2.5">
                <Mail className="w-4 h-4 text-soleil shrink-0 mt-0.5" />
                <a href="mailto:contact@pndtech-sn.com" className="hover:text-ambre transition-colors">contact@pndtech-sn.com</a>
              </li>
              <li className="flex items-start gap-2.5">
                <Phone className="w-4 h-4 text-soleil shrink-0 mt-0.5" />
                <a href="https://wa.me/221772995725" target="_blank" rel="noreferrer" className="hover:text-ambre transition-colors">+221 77 299 57 25</a>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-soleil shrink-0 mt-0.5" />
                <span>Dakar, Sénégal</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-3 text-xs text-slate-500">
          <p>© {new Date().getFullYear()} PndTech · Dakar, Sénégal. Tous droits réservés.</p>
          <p>Conçu et développé à Dakar, avec rigueur.</p>
        </div>
      </div>

      {/* Grand nom en filigrane */}
      <div aria-hidden="true" className="pointer-events-none select-none overflow-hidden">
        <div className="text-center font-heading font-extrabold leading-none text-[22vw] lg:text-[16rem] -mb-[0.22em] text-transparent bg-clip-text bg-gradient-to-b from-white/[0.07] to-transparent">
          PndTech
        </div>
      </div>
    </footer>
  )
}
