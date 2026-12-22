import { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'

/* Fait apparaître en douceur tout élément .revele quand il entre à l'écran
   (y compris ceux ajoutés plus tard, ex. filtre des réalisations). */
export function useRevele(cle) {
  useEffect(() => {
    if (!('IntersectionObserver' in window)) {
      document.querySelectorAll('.revele').forEach((el) => el.classList.add('visible'))
      return
    }
    const io = new IntersectionObserver((entrees) => {
      entrees.forEach((e) => {
        if (e.isIntersecting) { e.target.classList.add('visible'); io.unobserve(e.target) }
      })
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' })
    const observer = () => document.querySelectorAll('.revele:not(.visible)').forEach((el) => io.observe(el))
    observer()
    const mo = new MutationObserver(observer)
    mo.observe(document.body, { childList: true, subtree: true })
    return () => { io.disconnect(); mo.disconnect() }
  }, [cle])
}

/* Logo officiel PndTech (blocs reliés bleu / orange) */
export function LogoPnd({ taille = 'md' }) {
  const grand = taille === 'md'
  return (
    <span className="flex items-center gap-2.5">
      <svg viewBox="0 0 100 100" className={grand ? 'w-9 h-9' : 'w-8 h-8'} aria-hidden="true">
        <rect x="15" y="45" width="22" height="22" rx="3" fill="#2563EB" />
        <rect x="42" y="15" width="22" height="22" rx="3" fill="#1D4ED8" />
        <rect x="42" y="45" width="22" height="22" rx="3" fill="#F97316" />
        <rect x="15" y="74" width="14" height="14" rx="2" fill="#EA580C" />
        <rect x="48" y="76" width="10" height="10" rx="2" fill="#F97316" />
        <path d="M 26 45 L 26 26 L 42 26" stroke="#2563EB" strokeWidth="6" fill="none" strokeLinecap="round" />
        <path d="M 22 67 L 22 74" stroke="#EA580C" strokeWidth="4" fill="none" />
        <path d="M 29 81 L 48 81" stroke="#F97316" strokeWidth="3" fill="none" />
      </svg>
      <span className="h-8 w-[2px] bg-soleil rounded-full" />
      <span className="flex flex-col">
        <span className={`${grand ? 'text-2xl' : 'text-xl'} font-extrabold font-heading leading-none tracking-tight`}>
          <span className="text-white">PND</span><span className="text-soleil">Tech</span>
        </span>
        <span className="text-[9px] tracking-[0.22em] text-slate-400 uppercase font-mono mt-1">Digital Solutions</span>
      </span>
    </span>
  )
}

/* Petite étiquette au-dessus des titres */
export function Etiquette({ icone: Icone, children, clair = false }) {
  return (
    <span className={`inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-mono font-medium uppercase tracking-wider border ${
      clair ? 'bg-soleil/10 text-orange-700 border-soleil/30' : 'bg-white/5 text-ambre border-white/10'
    }`}>
      {Icone && <Icone className="w-3.5 h-3.5" />}
      <span>{children}</span>
    </span>
  )
}

export function TitreSection({ etiquette, icone, titre, texte, clair = false, gauche = false }) {
  return (
    <div className={`revele max-w-3xl space-y-4 mb-12 sm:mb-16 ${gauche ? '' : 'mx-auto text-center'}`}>
      {etiquette && <Etiquette icone={icone} clair={clair}>{etiquette}</Etiquette>}
      <h2 className={`text-3xl sm:text-5xl font-extrabold leading-[1.08] ${clair ? 'text-nuit' : 'text-white'}`}>{titre}</h2>
      {texte && <p className={`text-base sm:text-lg leading-relaxed ${clair ? 'text-slate-600' : 'text-slate-400'}`}>{texte}</p>}
    </div>
  )
}

export function BoutonPrincipal({ to, href, children, className = '' }) {
  const cls = `group inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-full bg-gradient-to-r from-ambre via-soleil to-[#FF5E3A] text-nuit font-bold shadow-[0_10px_40px_-10px_rgba(255,138,31,0.7)] hover:shadow-[0_14px_50px_-8px_rgba(255,138,31,0.9)] hover:-translate-y-0.5 transition-all ${className}`
  const contenu = <>{children}<ArrowRight className="w-4.5 h-4.5 transition-transform group-hover:translate-x-1" /></>
  return href
    ? <a href={href} target="_blank" rel="noreferrer" className={cls}>{contenu}</a>
    : <Link to={to} className={cls}>{contenu}</Link>
}

export function BoutonSecondaire({ to, children, className = '' }) {
  return (
    <Link to={to} className={`inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full border border-white/15 bg-white/5 text-white font-semibold hover:bg-white/10 hover:border-white/30 transition-all ${className}`}>
      {children}
    </Link>
  )
}

/* En-tête commun des pages intérieures */
export function EnTetePage({ etiquette, icone, titre, texte, children }) {
  return (
    <section className="relative overflow-hidden pt-16 pb-20 sm:pt-24 sm:pb-28">
      <div className="absolute inset-0 grille-plan pointer-events-none" />
      <div className="absolute -top-40 left-1/2 -translate-x-1/2 w-[680px] h-[680px] rounded-full bg-soleil/15 blur-[140px] pointer-events-none" />
      <div className="absolute top-10 -right-20 w-[360px] h-[360px] rounded-full bg-bleu/15 blur-[120px] pointer-events-none" />
      <div className="relative max-w-4xl mx-auto px-4 sm:px-6 text-center space-y-6">
        <div className="revele"><Etiquette icone={icone}>{etiquette}</Etiquette></div>
        <h1 className="revele text-4xl sm:text-6xl lg:text-7xl font-extrabold text-white leading-[1.04]">{titre}</h1>
        {texte && <p className="revele text-slate-300 text-lg sm:text-xl leading-relaxed max-w-2xl mx-auto">{texte}</p>}
        {children}
      </div>
    </section>
  )
}

/* Bandeau d'appel à l'action de fin de page */
export function BandeauAppel({ titre, texte, bouton = 'Demander une étude gratuite', to = '/contact' }) {
  return (
    <section className="px-4 sm:px-6 lg:px-8 py-20 sm:py-28">
      <div className="revele relative max-w-6xl mx-auto overflow-hidden rounded-[2rem] px-6 py-14 sm:px-14 sm:py-20 text-center bg-gradient-to-br from-[#1B2A6B] via-encre to-[#3A1A0B] border border-white/10">
        <div className="absolute inset-0 grille-plan opacity-60 pointer-events-none" />
        <div className="absolute -bottom-24 -left-16 w-80 h-80 rounded-full bg-soleil/30 blur-[100px] pointer-events-none" />
        <div className="absolute -top-24 -right-10 w-80 h-80 rounded-full bg-bleu/30 blur-[100px] pointer-events-none" />
        <div className="relative space-y-6">
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white max-w-3xl mx-auto leading-tight">{titre}</h2>
          {texte && <p className="text-slate-300 text-base sm:text-lg max-w-2xl mx-auto">{texte}</p>}
          <BoutonPrincipal to={to}>{bouton}</BoutonPrincipal>
        </div>
      </div>
    </section>
  )
}

/* Réseau animé : des nœuds (comme les blocs du logo) reliés par des lignes
   qui s'allument, avec des impulsions qui circulent. Léger et en pause hors écran. */
export function ReseauAnime({ className = '' }) {
  const ref = useRef(null)
  useEffect(() => {
    const canvas = ref.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    const reduit = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let largeur = 0, hauteur = 0, noeuds = [], impulsions = [], raf = 0, visible = true
    const couleurs = ['#FF8A1F', '#2F6BFF', '#FFB547', '#2DD4BF']

    const init = () => {
      const r = canvas.getBoundingClientRect()
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      largeur = r.width; hauteur = r.height
      canvas.width = largeur * dpr; canvas.height = hauteur * dpr
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      const n = Math.round(Math.min(46, Math.max(18, (largeur * hauteur) / 26000)))
      noeuds = Array.from({ length: n }, () => ({
        x: Math.random() * largeur, y: Math.random() * hauteur,
        vx: (Math.random() - 0.5) * 0.22, vy: (Math.random() - 0.5) * 0.22,
        t: 2 + Math.random() * 3, c: couleurs[Math.floor(Math.random() * couleurs.length)],
      }))
      impulsions = []
    }

    const dessiner = () => {
      ctx.clearRect(0, 0, largeur, hauteur)
      const max = 150
      for (let i = 0; i < noeuds.length; i++) {
        const a = noeuds[i]
        for (let j = i + 1; j < noeuds.length; j++) {
          const b = noeuds[j]
          const d = Math.hypot(a.x - b.x, a.y - b.y)
          if (d < max) {
            ctx.strokeStyle = `rgba(148,163,184,${0.16 * (1 - d / max)})`
            ctx.lineWidth = 1
            ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke()
            if (!reduit && Math.random() < 0.0009) impulsions.push({ a, b, p: 0, c: a.c })
          }
        }
      }
      impulsions = impulsions.filter((im) => im.p <= 1)
      impulsions.forEach((im) => {
        im.p += 0.018
        const x = im.a.x + (im.b.x - im.a.x) * im.p
        const y = im.a.y + (im.b.y - im.a.y) * im.p
        ctx.fillStyle = im.c
        ctx.shadowColor = im.c; ctx.shadowBlur = 12
        ctx.beginPath(); ctx.arc(x, y, 2.2, 0, Math.PI * 2); ctx.fill()
        ctx.shadowBlur = 0
      })
      noeuds.forEach((nd) => {
        ctx.fillStyle = nd.c
        ctx.globalAlpha = 0.85
        ctx.fillRect(nd.x - nd.t / 2, nd.y - nd.t / 2, nd.t, nd.t)
        ctx.globalAlpha = 1
        if (!reduit) {
          nd.x += nd.vx; nd.y += nd.vy
          if (nd.x < 0 || nd.x > largeur) nd.vx *= -1
          if (nd.y < 0 || nd.y > hauteur) nd.vy *= -1
        }
      })
    }

    const boucle = () => { if (visible) dessiner(); raf = requestAnimationFrame(boucle) }
    init()
    if (reduit) dessiner(); else boucle()
    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting })
    io.observe(canvas)
    const surTaille = () => { init(); if (reduit) dessiner() }
    window.addEventListener('resize', surTaille)
    return () => { cancelAnimationFrame(raf); io.disconnect(); window.removeEventListener('resize', surTaille) }
  }, [])
  return <canvas ref={ref} className={`absolute inset-0 w-full h-full pointer-events-none ${className}`} aria-hidden="true" />
}

/* Compteur qui défile jusqu'à sa valeur quand il apparaît */
export function Compteur({ valeur, suffixe = '' }) {
  const ref = useRef(null)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const reduit = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduit || !('IntersectionObserver' in window)) { el.textContent = valeur.toLocaleString('fr-FR') + suffixe; return }
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return
      io.disconnect()
      const debut = performance.now(), duree = 1400
      const pas = (t) => {
        const k = Math.min(1, (t - debut) / duree)
        const v = Math.round(valeur * (1 - Math.pow(1 - k, 3)))
        el.textContent = v.toLocaleString('fr-FR') + suffixe
        if (k < 1) requestAnimationFrame(pas)
      }
      requestAnimationFrame(pas)
    })
    io.observe(el)
    return () => io.disconnect()
  }, [valeur, suffixe])
  return <span ref={ref}>0{suffixe}</span>
}
