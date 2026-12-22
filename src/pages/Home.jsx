import { Link } from 'react-router-dom'
import {
  ArrowRight, Globe, Smartphone, Layers, Briefcase, ShieldCheck, CheckCircle2, Sparkles,
  Cpu, Users, MapPin, Bike, Package, Bus, Siren, Lock, Workflow, Star,
} from 'lucide-react'
import FounderCard from '../components/FounderCard'
import {
  ReseauAnime, Etiquette, TitreSection, BoutonPrincipal, BoutonSecondaire, BandeauAppel, Compteur,
} from '../components/ui'
import logoNuDemm from '../assets/nudemm-logo-blanc.png'

const services = [
  { icon: Smartphone, title: 'Applications mobiles', tag: 'iOS & Android', large: true,
    description: 'Apps Flutter fluides et sécurisées, pensées pour les réalités africaines : réseau instable, Mobile Money, géolocalisation, notifications et suivi en direct.' },
  { icon: Globe, title: 'Développement web', tag: 'Front & Back',
    description: 'Sites, portails et applications web modernes, rapides et bien référencés.' },
  { icon: Layers, title: 'Plateformes SaaS', tag: 'Multi-entreprises',
    description: 'Logiciels par abonnement, multi-entreprises et prêts à grandir.' },
  { icon: Briefcase, title: 'Logiciels métier', tag: 'Sur mesure',
    description: 'ERP, CRM, paiements et automatisation adaptés à vos processus.' },
  { icon: ShieldCheck, title: 'Conseil & sécurité SI', tag: 'Audit',
    description: 'Audit de sécurité, contrôle des accès et architecture cloud résiliente.' },
]

const pile = ['Flutter', 'Dart', 'Spring Boot', 'Java', 'React', 'TypeScript', 'PostgreSQL', 'Firebase', 'Google Maps', 'Tailwind CSS', 'Vite', 'Docker', 'Render', 'Node.js', 'Wave · Orange Money', 'Git']

const etapes = [
  { n: '01', t: 'Cadrage', d: 'Besoins, règles métier et feuille de route.' },
  { n: '02', t: 'Design & architecture', d: 'Écrans, base de données, choix techniques.' },
  { n: '03', t: 'Développement', d: 'Sprints courts et démonstrations régulières.' },
  { n: '04', t: 'Tests & mise en ligne', d: 'Tests automatisés, publication sur les stores.' },
  { n: '05', t: 'Suivi', d: 'Maintenance, sécurité et nouvelles fonctions.' },
]

function TelephoneNuDemm() {
  return (
    <div className="relative mx-auto w-[260px] sm:w-[290px]">
      <div className="absolute -inset-10 bg-[#7B2FBE]/40 blur-[80px] rounded-full" />
      <div className="relative rounded-[2.6rem] p-2.5 bg-gradient-to-b from-slate-600 to-slate-800 shadow-2xl flotte">
        <div className="rounded-[2.1rem] overflow-hidden bg-[#F4EFFA] aspect-[9/19] relative">
          {/* Carte stylisée */}
          <svg viewBox="0 0 270 400" className="absolute inset-0 w-full h-full" aria-hidden="true">
            <rect width="270" height="400" fill="#EEE8F6" />
            <path d="M-10 120 L280 90 M-10 260 L280 300 M60 -10 L90 410 M190 -10 L170 410 M-10 190 L280 200" stroke="#fff" strokeWidth="14" />
            <path d="M-10 120 L280 90 M-10 260 L280 300 M60 -10 L90 410 M190 -10 L170 410 M-10 190 L280 200" stroke="#E2D8F0" strokeWidth="2" />
            <rect x="105" y="215" width="50" height="34" rx="6" fill="#D6F5E5" />
            <rect x="20" y="20" width="30" height="40" rx="6" fill="#DDE7FB" />
            <path id="trajet-nd" d="M78 330 C 90 260, 120 230, 160 200 S 200 120, 182 70" fill="none" stroke="#4B0082" strokeWidth="5" strokeLinecap="round" strokeDasharray="1 0" />
            <circle cx="78" cy="330" r="8" fill="#4B0082" /><circle cx="78" cy="330" r="3.5" fill="#fff" />
            <circle cx="182" cy="70" r="9" fill="#FF8A1F" /><circle cx="182" cy="70" r="3.5" fill="#fff" />
            <g>
              <circle r="7" fill="#FFC93C" stroke="#4B0082" strokeWidth="2.5" />
              <animateMotion dur="6s" repeatCount="indefinite" rotate="auto"><mpath href="#trajet-nd" /></animateMotion>
            </g>
          </svg>
          <div className="absolute top-3 left-3 right-3 rounded-2xl bg-white/95 shadow px-3 py-2.5 text-[11px] text-slate-700">
            <div className="flex items-center gap-2"><span className="w-2 h-2 rounded-full bg-[#4B0082]" />Plateau, Dakar</div>
            <div className="flex items-center gap-2 mt-1.5"><span className="w-2 h-2 rounded-full bg-soleil" />Aéroport AIBD</div>
          </div>
          <div className="absolute bottom-3 left-3 right-3 rounded-2xl bg-white shadow-lg p-3 space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-[12px] font-bold text-[#160829]">Chauffeur en route</span>
              <span className="text-[11px] font-semibold text-[#4B0082]">4 min</span>
            </div>
            <div className="h-1.5 rounded-full bg-slate-100 overflow-hidden"><div className="h-full w-2/3 rounded-full bg-gradient-to-r from-[#4B0082] to-[#AB71AD]" /></div>
            <div className="flex gap-1.5">
              {['Course', 'Livraison', 'Bus'].map((s) => (
                <span key={s} className="flex-1 text-center text-[10px] font-semibold py-1 rounded-lg bg-[#F1E8FA] text-[#4B0082]">{s}</span>
              ))}
            </div>
          </div>
        </div>
      </div>
      <div className="absolute -left-10 top-24 vitre rounded-2xl px-3 py-2 text-xs text-white flex items-center gap-2 flotte-lent">
        <Siren className="w-4 h-4 text-red-400" /> Bouton SOS
      </div>
      <div className="absolute -right-8 bottom-32 vitre rounded-2xl px-3 py-2 text-xs text-white flex items-center gap-2 flotte">
        <Lock className="w-4 h-4 text-menthe" /> Suivi écran verrouillé
      </div>
    </div>
  )
}

export default function Home() {
  return (
    <div>
      {/* ───────── Héros ───────── */}
      <section className="relative overflow-hidden -mt-20 pt-36 pb-24 lg:pt-44 lg:pb-32">
        <ReseauAnime />
        <div className="absolute inset-0 grille-plan pointer-events-none" />
        <div className="absolute -top-32 left-[10%] w-[560px] h-[560px] rounded-full bg-soleil/20 blur-[140px] pointer-events-none" />
        <div className="absolute top-20 right-[-10%] w-[520px] h-[520px] rounded-full bg-bleu/20 blur-[140px] pointer-events-none" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-14 items-center">
          <div className="lg:col-span-7 space-y-8 text-center lg:text-left">
            <div className="revele"><Etiquette icone={Sparkles}>Studio d'ingénierie & éditeur de logiciels · Dakar</Etiquette></div>
            <h1 className="revele text-[2.6rem] leading-[1.02] sm:text-7xl lg:text-[5.4rem] font-extrabold text-white">
              Construisons les <span className="texte-soleil">solutions numériques</span> de demain.
            </h1>
            <p className="revele text-lg sm:text-xl text-slate-300 max-w-2xl mx-auto lg:mx-0 leading-relaxed">
              De l'idée à la production, PndTech conçoit des applications web et mobiles, des plateformes SaaS et des logiciels métier fiables et sécurisés, faits au Sénégal pour l'Afrique et le monde.
            </p>
            <div className="revele flex flex-col sm:flex-row gap-3 justify-center lg:justify-start">
              <BoutonPrincipal to="/contact">Lancer votre projet</BoutonPrincipal>
              <BoutonSecondaire to="/projects">Voir nos réalisations</BoutonSecondaire>
            </div>
            <div className="revele flex flex-wrap items-center gap-x-6 gap-y-2 justify-center lg:justify-start text-sm text-slate-400">
              <span className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-menthe" />Apps publiées sur Play Store & App Store</span>
              <span className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-menthe" />Sécurité dès la conception</span>
            </div>
          </div>

          {/* Fenêtre de code */}
          <div className="lg:col-span-5 revele">
            <div className="relative">
              <div className="absolute -inset-4 bg-gradient-to-tr from-soleil/30 to-bleu/30 blur-3xl rounded-[2rem]" />
              <div className="relative rounded-3xl bg-encre/90 border border-white/10 shadow-2xl overflow-hidden">
                <div className="flex items-center justify-between px-5 py-3.5 border-b border-white/10 bg-white/[0.03]">
                  <div className="flex gap-2">
                    <span className="w-3 h-3 rounded-full bg-red-400/80" /><span className="w-3 h-3 rounded-full bg-ambre/80" /><span className="w-3 h-3 rounded-full bg-emerald-400/80" />
                  </div>
                  <span className="text-xs font-mono text-slate-500">pndtech.ts</span>
                </div>
                <pre className="p-5 sm:p-6 pb-12 sm:pb-14 text-[12.5px] sm:text-[13px] leading-7 font-mono text-slate-300 overflow-x-auto"><code>
<span className="text-purple-400">const</span> <span className="text-ambre">pndtech</span> = {'{'}{'\n'}
{'  '}fondateur: <span className="text-amber-200">"Papa Ngorba DIA"</span>,{'\n'}
{'  '}ville: <span className="text-amber-200">"Dakar"</span>,{'\n'}
{'  '}expertise: [<span className="text-emerald-300">"Génie logiciel"</span>, <span className="text-emerald-300">"Sécurité SI"</span>],{'\n'}
{'  '}pile: [<span className="text-sky-300">"Flutter"</span>, <span className="text-sky-300">"Spring Boot"</span>, <span className="text-sky-300">"React"</span>],{'\n'}
{'  '}produits: [<span className="text-amber-200">"Ñu Demm"</span>, <span className="text-amber-200">"Sénégal Immo"</span>],{'\n'}
{'  '}securiteDabord: <span className="text-purple-400">true</span>,{'\n'}
{'}'}{'\n'}
<span className="text-slate-500">// prêt pour votre projet</span><span className="curseur text-ambre">▍</span>
                </code></pre>
              </div>
              <div className="absolute -bottom-6 -left-4 sm:-left-8 vitre rounded-2xl px-4 py-3 flex items-center gap-3 flotte">
                <span className="w-9 h-9 rounded-xl bg-emerald-400/15 text-emerald-400 flex items-center justify-center"><ShieldCheck className="w-5 h-5" /></span>
                <span className="text-xs"><b className="block text-white text-sm">Tests réussis</b><span className="text-slate-400">avant chaque mise en ligne</span></span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ───────── Technologies qui défilent ───────── */}
      <section className="border-y border-white/10 bg-encre/60 py-5 overflow-hidden" aria-label="Technologies utilisées">
        <div className="flex w-max defile">
          {[...pile, ...pile].map((t, i) => (
            <span key={i} className="mx-3 flex items-center gap-3 text-slate-400 font-mono text-sm whitespace-nowrap">
              <span className="w-1.5 h-1.5 rotate-45 bg-soleil/70" />{t}
            </span>
          ))}
        </div>
      </section>

      {/* ───────── Chiffres ───────── */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {[
            { v: 2, s: '', l: 'apps mobiles publiées', d: 'Ñu Demm et Ñu Demm Pro' },
            { v: 14, s: '', l: 'régions couvertes', d: 'par la plateforme Ñu Demm' },
            { v: 1300, s: '+', l: 'tests automatisés', d: 'sur les apps et le serveur' },
            { v: 5, s: '', l: 'produits SaaS', d: 'conçus par PndTech' },
          ].map((c, i) => (
            <div key={i} className="revele vitre rounded-3xl p-5 sm:p-7" style={{ transitionDelay: `${i * 80}ms` }}>
              <div className="text-4xl sm:text-5xl font-extrabold font-heading texte-soleil"><Compteur valeur={c.v} suffixe={c.s} /></div>
              <div className="mt-2 text-white font-semibold text-sm sm:text-base">{c.l}</div>
              <div className="text-slate-500 text-xs sm:text-sm">{c.d}</div>
            </div>
          ))}
        </div>
      </section>

      {/* ───────── Services (grille bento, fond clair tissé) ───────── */}
      <section className="motif-tisse text-nuit py-20 sm:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <TitreSection clair etiquette="Nos domaines d'action" icone={Cpu}
            titre={<>Une expertise complète pour <span className="texte-soleil">transformer vos ambitions</span></>}
            texte="Maîtrise technique moderne, architecture résiliente et sécurité renforcée, de la première maquette au suivi en production." />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {services.map((s, i) => {
              const Icone = s.icon
              return (
                <Link to="/services" key={s.title}
                  className={`revele group relative overflow-hidden rounded-3xl bg-white border border-slate-200 p-7 sm:p-8 hover:shadow-[0_24px_60px_-20px_rgba(7,11,26,0.25)] hover:-translate-y-1 transition-all ${s.large ? 'md:col-span-2' : ''}`}
                  style={{ transitionDelay: `${i * 60}ms` }}>
                  <div className="absolute -right-10 -top-10 w-40 h-40 rounded-full bg-soleil/10 group-hover:bg-soleil/20 transition-colors" />
                  <div className="relative flex items-start justify-between">
                    <span className="w-14 h-14 rounded-2xl bg-nuit text-ambre flex items-center justify-center group-hover:bg-soleil group-hover:text-nuit transition-colors">
                      <Icone className="w-7 h-7" />
                    </span>
                    <span className="text-xs font-mono px-2.5 py-1 rounded-full border border-slate-200 text-slate-500">{s.tag}</span>
                  </div>
                  <h3 className="relative mt-6 text-2xl font-bold">{s.title}</h3>
                  <p className="relative mt-2 text-slate-600 leading-relaxed max-w-xl">{s.description}</p>
                  <span className="relative mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-orange-700">
                    En savoir plus <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                  </span>
                </Link>
              )
            })}
          </div>
        </div>
      </section>

      {/* ───────── Produit phare : Ñu Demm ───────── */}
      <section className="relative overflow-hidden py-20 sm:py-28 bg-gradient-to-b from-[#160829] to-nuit">
        <div className="absolute inset-0 grille-plan opacity-70 pointer-events-none" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="space-y-7 revele">
            <Etiquette icone={Star}>Produit phare PndTech</Etiquette>
            <img src={logoNuDemm} alt="Ñu Demm" className="h-14 sm:h-16 w-auto" />
            <h2 className="text-3xl sm:text-5xl font-extrabold text-white leading-tight">
              Se déplacer, livrer et voyager <span className="text-[#C79BE0]">partout au Sénégal.</span>
            </h2>
            <p className="text-slate-300 text-lg leading-relaxed">
              Une app client, une app chauffeur (Ñu Demm Pro), un back-office web et une API, entièrement conçus par PndTech. Le client propose son prix, les chauffeurs font leurs offres, et le trajet se suit en direct.
            </p>
            <div className="grid grid-cols-2 gap-3">
              {[
                [MapPin, 'Courses voiture & Taxi-Bokko'], [Bike, 'Moto-taxi Jakarta'],
                [Package, 'Livraison & cargo'], [Bus, 'Bus et trajets interurbains'],
                [Siren, 'SOS & lien de suivi'], [Users, 'Assistant vocal en wolof'],
              ].map(([Ic, t]) => (
                <div key={t} className="flex items-center gap-2.5 text-sm text-slate-200">
                  <span className="w-8 h-8 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center text-[#C79BE0]"><Ic className="w-4 h-4" /></span>{t}
                </div>
              ))}
            </div>
            <div className="flex flex-wrap gap-3 pt-2">
              <a href="https://play.google.com/store/apps/details?id=com.pndtech.frontend_nu_demm_client" target="_blank" rel="noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-white text-[#160829] font-bold text-sm hover:-translate-y-0.5 transition-all">
                Google Play <ArrowRight className="w-4 h-4" />
              </a>
              <a href="https://apps.apple.com/sn/app/id6832603337" target="_blank" rel="noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-full border border-white/20 text-white font-bold text-sm hover:bg-white/10 transition-all">
                App Store <ArrowRight className="w-4 h-4" />
              </a>
              <Link to="/projects" className="inline-flex items-center gap-2 px-5 py-3 rounded-full text-[#C79BE0] font-semibold text-sm hover:underline">
                Fiche du projet
              </Link>
            </div>
          </div>
          <div className="revele"><TelephoneNuDemm /></div>
        </div>
      </section>

      {/* ───────── Méthode ───────── */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-28">
        <TitreSection etiquette="Notre méthode" icone={Workflow}
          titre={<>De l'idée à la production, <span className="texte-bleu">sans mauvaise surprise</span></>}
          texte="Une démarche claire et partagée, avec des jalons visibles à chaque étape." />
        <ol className="relative grid grid-cols-1 md:grid-cols-5 gap-5">
          <div className="hidden md:block absolute top-7 left-[10%] right-[10%] h-px bg-gradient-to-r from-soleil via-bleu to-menthe opacity-50" />
          {etapes.map((e, i) => (
            <li key={e.n} className="revele relative text-center md:px-2" style={{ transitionDelay: `${i * 90}ms` }}>
              <span className="relative z-10 mx-auto w-14 h-14 rounded-2xl bg-encre border border-white/15 flex items-center justify-center font-mono font-bold text-ambre">{e.n}</span>
              <h3 className="mt-4 text-lg font-bold text-white">{e.t}</h3>
              <p className="mt-1 text-sm text-slate-400">{e.d}</p>
            </li>
          ))}
        </ol>
      </section>

      {/* ───────── Fondateur ───────── */}
      <section className="relative py-20 sm:py-28 border-t border-white/10">
        <div className="absolute left-1/2 top-1/3 -translate-x-1/2 w-[600px] h-[400px] rounded-full bg-soleil/10 blur-[130px] pointer-events-none" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <TitreSection etiquette="Fondateur PndTech" icone={Users} titre="À la tête de la vision"
            texte="Un engagement fort pour propulser l'innovation numérique et la sécurité des SI." />
          <FounderCard variant="large" />
        </div>
      </section>

      <BandeauAppel
        titre="Vous avez un projet ou besoin d'un audit de sécurité ?"
        texte="Discutons de vos enjeux. Nous évaluons gratuitement votre projet et vous proposons un plan d'action technique sur mesure." />
    </div>
  )
}
