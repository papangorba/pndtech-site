import { Link } from 'react-router-dom'
import { Globe, Smartphone, Layers, Briefcase, ShieldCheck, CheckCircle2, ArrowRight, Cpu, Workflow, BadgeCheck } from 'lucide-react'
import { EnTetePage, TitreSection, BandeauAppel } from '../components/ui'

const services = [
  { id: 'web', court: 'Web', icon: Globe, couleur: 'from-ambre to-soleil',
    title: 'Développement web & portails', subtitle: 'Applications web sur mesure, rapides et sécurisées',
    description: 'Plateformes web modernes bâties sur des architectures solides (React, TypeScript, Spring Boot, Node.js) : portail client, back-office, site vitrine ou application métier.',
    features: ['Applications web réactives (SPA)', 'Back-offices avec rôles et droits d’accès', 'API REST performantes et documentées', 'Référencement technique et vitesse d’affichage'] },
  { id: 'mobile', court: 'Mobile', icon: Smartphone, couleur: 'from-bleu to-menthe',
    title: 'Applications mobiles iOS & Android', subtitle: 'Des expériences mobiles fluides, même avec un réseau faible',
    description: 'Applications Flutter performantes, publiées sur le Play Store et l’App Store. Vos utilisateurs gardent une expérience fluide même quand la connexion est instable.',
    features: ['Flutter : une base de code, deux plateformes', 'Paiement Wave, Orange Money et cartes', 'Notifications push, géolocalisation, suivi en direct', 'Publication et mises à jour sur les stores'] },
  { id: 'saas', court: 'SaaS', icon: Layers, couleur: 'from-[#FF5E3A] to-ambre',
    title: 'Solutions & produits SaaS', subtitle: 'Des logiciels par abonnement prêts à grandir',
    description: 'Du prototype à la plateforme multi-entreprises complète : abonnements, sécurité des données et montée en charge du serveur sont pris en charge.',
    features: ['Architecture multi-entreprises sécurisée', 'Abonnements et facturation automatisés', 'Tableaux de bord en temps réel', 'Protection des données personnelles'] },
  { id: 'business', court: 'Logiciels métier', icon: Briefcase, couleur: 'from-menthe to-bleu',
    title: 'Logiciels métier sur mesure', subtitle: 'La digitalisation de vos processus internes',
    description: 'Outils de gestion (ERP léger, CRM, stocks, facturation, automatisation) conçus pour suivre exactement vos règles métier.',
    features: ['Numérisation des flux et formulaires', 'Gestion des rôles et des accès', 'Connexion à vos outils existants (API, Excel)', 'Rapports et exports automatiques (PDF, Excel)'] },
  { id: 'consulting', court: 'Conseil & audit', icon: ShieldCheck, couleur: 'from-ambre to-bleu',
    title: 'Conseil informatique & audit', subtitle: 'Accompagnement stratégique et sécurité des SI',
    description: 'Nous aidons dirigeants et équipes techniques à faire les bons choix d’architecture, à auditer l’existant et à sécuriser leurs infrastructures.',
    features: ['Audit de code, de sécurité et de performances', 'Architecture cloud (Docker, CI/CD, hébergement)', 'Choix de la pile technique et cadrage', 'Formation et transfert de compétences'] },
]

const standard = [
  ['Qualité du code', 'Code propre & tests automatisés'],
  ['Sécurité', 'Chiffrement, HTTPS, contrôle des accès'],
  ['Compatibilité', 'Mobile, tablette et ordinateur'],
  ['Garantie', 'Support & corrections inclus'],
]

const etapes = [
  { num: '01', title: 'Cadrage & analyse', desc: 'Analyse de vos besoins, spécifications et feuille de route.' },
  { num: '02', title: 'UI/UX & architecture', desc: 'Maquettes des écrans, base de données et choix techniques.' },
  { num: '03', title: 'Développement agile', desc: 'Sprints réguliers et démonstrations pour valider chaque fonction.' },
  { num: '04', title: 'Recette & déploiement', desc: 'Tests automatisés, mise en ligne sécurisée et recette finale.' },
  { num: '05', title: 'Support & évolution', desc: 'Maintenance, corrections et nouvelles fonctionnalités.' },
]

export default function Services() {
  return (
    <div>
      <EnTetePage etiquette="Nos services & solutions" icone={Cpu}
        titre={<>Des expertises pointues pour <span className="texte-soleil">chaque étape</span> de votre croissance.</>}
        texte="Nous transformons vos défis métier en logiciels robustes, élégants et faciles à utiliser.">
        <div className="revele flex flex-wrap justify-center gap-2 pt-2">
          {services.map((s) => (
            <a key={s.id} href={`#${s.id}`} className="px-4 py-2 rounded-full text-sm bg-white/5 border border-white/10 text-slate-300 hover:text-white hover:border-soleil/50 transition-colors">{s.court}</a>
          ))}
        </div>
      </EnTetePage>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20 sm:pb-28 space-y-8">
        {services.map((s, i) => {
          const Icone = s.icon
          return (
            <article id={s.id} key={s.id} className="revele vitre carte-lumiere scroll-mt-28 rounded-[2rem] p-7 sm:p-12 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
              <div className={`lg:col-span-7 space-y-6 ${i % 2 ? 'lg:order-2' : ''}`}>
                <div className="flex items-center gap-4">
                  <span className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${s.couleur} text-nuit flex items-center justify-center shadow-lg`}><Icone className="w-7 h-7" /></span>
                  <span className="text-xs font-mono text-ambre uppercase tracking-widest">Service 0{i + 1}</span>
                </div>
                <div className="space-y-2">
                  <h2 className="text-2xl sm:text-4xl font-extrabold text-white">{s.title}</h2>
                  <p className="text-ambre font-medium">{s.subtitle}</p>
                </div>
                <p className="text-slate-300 leading-relaxed">{s.description}</p>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {s.features.map((f) => (
                    <li key={f} className="flex items-start gap-2.5 text-sm text-slate-300"><CheckCircle2 className="w-4.5 h-4.5 text-menthe shrink-0 mt-0.5" />{f}</li>
                  ))}
                </ul>
                <Link to="/contact" className="inline-flex items-center gap-2 text-sm font-bold text-ambre hover:gap-3 transition-all">
                  Demander un devis pour ce service <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
              <div className={`lg:col-span-5 ${i % 2 ? 'lg:order-1' : ''}`}>
                <div className="rounded-3xl bg-nuit/80 border border-white/10 p-6 space-y-1">
                  <div className="flex items-center justify-between text-xs font-mono text-slate-400 pb-3 mb-2 border-b border-white/10">
                    <span>Standard de livraison PndTech</span><BadgeCheck className="w-4 h-4 text-menthe" />
                  </div>
                  {standard.map(([k, v]) => (
                    <div key={k} className="flex justify-between gap-4 py-2.5 border-b border-white/5 last:border-0 text-sm">
                      <span className="text-slate-500">{k}</span><span className="text-emerald-300 font-mono text-xs sm:text-sm text-right">{v}</span>
                    </div>
                  ))}
                </div>
              </div>
            </article>
          )
        })}
      </section>

      <section className="motif-tisse text-nuit py-20 sm:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <TitreSection clair etiquette="Notre processus" icone={Workflow} titre="Comment nous travaillons ensemble"
            texte="Une démarche claire, transparente et structurée pour garantir le succès de votre projet." />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5">
            {etapes.map((e, i) => (
              <div key={e.num} className="revele relative rounded-3xl bg-white border border-slate-200 p-6 space-y-3 overflow-hidden" style={{ transitionDelay: `${i * 70}ms` }}>
                <span className="absolute -right-2 -top-4 text-7xl font-extrabold font-heading text-soleil/10">{e.num}</span>
                <span className="relative inline-flex w-10 h-10 rounded-xl bg-nuit text-ambre items-center justify-center font-mono font-bold text-sm">{e.num}</span>
                <h3 className="relative text-lg font-bold">{e.title}</h3>
                <p className="relative text-slate-600 text-sm leading-relaxed">{e.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <BandeauAppel titre="Un besoin précis ? Parlons-en." texte="Session de cadrage gratuite de 30 minutes pour clarifier l’architecture, la faisabilité et le coût." />
    </div>
  )
}
