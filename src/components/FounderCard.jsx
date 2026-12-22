import { MapPin, Mail, Phone, MessageCircle, ShieldCheck, FileDown, Code2 } from 'lucide-react'
import papaPhoto from '../assets/papa-diaw-dia.jpg'

/* Carte du fondateur.
   variant="large" : photo à gauche, texte à droite (accueil, à propos)
   variant="dark"  : carte compacte centrée (contact) */
export default function FounderCard({ variant = 'dark' }) {
  const large = variant === 'large' || variant === 'light'

  const contacts = (
    <div className={`grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm ${large ? '' : 'text-left'}`}>
      <span className="flex items-center gap-2 text-slate-300"><MapPin className="w-4 h-4 text-soleil shrink-0" />Dakar, Sénégal</span>
      <a href="mailto:contact@pndtech-sn.com" className="flex items-center gap-2 text-slate-300 hover:text-ambre"><Mail className="w-4 h-4 text-soleil shrink-0" />contact@pndtech-sn.com</a>
      <a href="tel:+221772995725" className="flex items-center gap-2 text-slate-300 hover:text-ambre"><Phone className="w-4 h-4 text-soleil shrink-0" />+221 77 299 57 25</a>
      <a href="https://wa.me/221772995725" target="_blank" rel="noreferrer" className="flex items-center gap-2 text-emerald-400 hover:underline"><MessageCircle className="w-4 h-4 shrink-0" />WhatsApp direct</a>
    </div>
  )

  const boutons = (
    <div className={`flex flex-col sm:flex-row gap-3 ${large ? '' : 'justify-center'}`}>
      <a href="https://wa.me/221772995725" target="_blank" rel="noreferrer"
        className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-gradient-to-r from-ambre to-soleil text-nuit font-bold text-sm hover:-translate-y-0.5 transition-all">
        <MessageCircle className="w-4 h-4" /> Discuter avec Papa Ngorba DIA
      </a>
      <a href="/cv-papa-ngorba-dia.pdf" target="_blank" rel="noreferrer" download="CV-Papa-Ngorba-DIA.pdf"
        className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full border border-white/15 text-white font-semibold text-sm hover:border-soleil hover:text-ambre transition-all">
        <FileDown className="w-4 h-4" /> Télécharger mon CV
      </a>
    </div>
  )

  const photo = (taille) => (
    <div className="relative shrink-0">
      <div className="absolute inset-0 rounded-full bg-soleil/40 blur-2xl" />
      <div className={`relative ${taille} rounded-full p-[3px] bg-[conic-gradient(from_200deg,#FFB547,#FF8A1F,#2F6BFF,#2DD4BF,#FFB547)]`}>
        <img src={papaPhoto} alt="Papa Ngorba DIA, ingénieur en génie logiciel et sécurité des SI" className="w-full h-full object-cover rounded-full bg-nuit" />
      </div>
      <span className="absolute bottom-2 right-2 w-9 h-9 rounded-full bg-nuit border border-white/15 flex items-center justify-center text-menthe">
        <ShieldCheck className="w-4.5 h-4.5" />
      </span>
    </div>
  )

  const badges = (
    <div className={`flex flex-wrap gap-2 ${large ? '' : 'justify-center'}`}>
      <span className="px-3 py-1 rounded-full bg-soleil/15 text-ambre border border-soleil/30 text-xs font-mono">Fondateur & CEO</span>
      <span className="px-3 py-1 rounded-full bg-bleu/15 text-blue-300 border border-bleu/30 text-xs font-mono inline-flex items-center gap-1"><ShieldCheck className="w-3.5 h-3.5" />Sécurité SI</span>
      <span className="px-3 py-1 rounded-full bg-menthe/10 text-menthe border border-menthe/30 text-xs font-mono inline-flex items-center gap-1"><Code2 className="w-3.5 h-3.5" />Génie logiciel</span>
    </div>
  )

  const bio = 'Entrepreneur sénégalais passionné d’innovation. Fort d’une solide expertise en architecture logicielle et en sécurité des SI, il pilote PndTech pour offrir des solutions digitales résilientes, hautement sécurisées et adaptées aux réalités africaines. Il a conçu et développé de bout en bout la plateforme Ñu Demm (apps client et chauffeur, API, back-office).'

  if (large) {
    return (
      <div className="revele vitre rounded-[2rem] p-6 sm:p-10 max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-[auto_1fr] gap-8 md:gap-12 items-center">
        <div className="mx-auto">{photo('w-40 h-40 sm:w-56 sm:h-56')}</div>
        <div className="space-y-5 text-center md:text-left">
          <div className="space-y-3">
            <h3 className="text-3xl sm:text-4xl font-extrabold text-white">Papa Ngorba DIA</h3>
            <p className="text-slate-300 font-medium">Ingénieur en Génie Logiciel & Sécurité des Systèmes d'Information</p>
            <div className="flex justify-center md:justify-start">{badges}</div>
          </div>
          <p className="text-slate-400 leading-relaxed">{bio}</p>
          <div className="pt-4 border-t border-white/10">{contacts}</div>
          <div className="flex justify-center md:justify-start">{boutons}</div>
        </div>
      </div>
    )
  }

  return (
    <div className="vitre rounded-[2rem] p-6 sm:p-8 text-center space-y-5">
      <div className="flex justify-center">{photo('w-28 h-28 sm:w-32 sm:h-32')}</div>
      <div className="space-y-2">
        <h3 className="text-2xl sm:text-3xl font-extrabold text-white">Papa Ngorba DIA</h3>
        <p className="text-sm text-slate-300">Ingénieur en Génie Logiciel & Sécurité des Systèmes d'Information</p>
      </div>
      {badges}
      <p className="text-sm text-slate-400 leading-relaxed">{bio}</p>
      <div className="pt-4 border-t border-white/10">{contacts}</div>
      {boutons}
    </div>
  )
}
