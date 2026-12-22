import { Building2, Eye, Heart, Users, Code, Target, Shield, Zap, Compass } from 'lucide-react'
import FounderCard from '../components/FounderCard'
import { EnTetePage, TitreSection, BandeauAppel } from '../components/ui'

const valeurs = [
  { icon: Shield, title: 'Rigueur & excellence', description: 'Les meilleurs standards d’ingénierie pour livrer des produits stables, sécurisés et durables.' },
  { icon: Zap, title: 'Agilité & rapidité', description: 'Des cycles courts pour valider vite vos idées et accélérer votre mise sur le marché.' },
  { icon: Heart, title: 'Impact local', description: 'Des solutions à forte valeur ajoutée pour l’écosystème technologique africain.' },
  { icon: Target, title: 'Transparence totale', description: 'Communication fluide, jalons clairs et gestion de projet partagée.' },
]

const pile = [
  { name: 'Flutter / Dart', category: 'Mobile iOS & Android' },
  { name: 'React / TypeScript / Vite', category: 'Web & back-offices' },
  { name: 'Spring Boot / Java', category: 'API & serveur' },
  { name: 'Node.js', category: 'Services & outils' },
  { name: 'PostgreSQL', category: 'Bases de données' },
  { name: 'Firebase / FCM', category: 'Notifications push' },
  { name: 'Google Maps / OSRM', category: 'Cartes & itinéraires' },
  { name: 'Wave / Orange Money', category: 'Paiement mobile' },
  { name: 'Docker / Render / CI', category: 'Cloud & déploiement' },
]

export default function About() {
  return (
    <div>
      <EnTetePage etiquette="À propos de PndTech" icone={Building2}
        titre={<>L'ingénierie logicielle <span className="texte-soleil">au service du futur.</span></>}
        texte="PndTech est une entreprise technologique sénégalaise dédiée à la conception, au développement et au déploiement de solutions numériques d’exception." />

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20 sm:pb-28">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="revele vitre carte-lumiere rounded-[2rem] p-8 sm:p-12 space-y-5">
            <span className="w-14 h-14 rounded-2xl bg-soleil/15 text-ambre flex items-center justify-center"><Building2 className="w-7 h-7" /></span>
            <h2 className="text-3xl font-extrabold text-white">L'entreprise & l'équipe</h2>
            <p className="text-slate-300 leading-relaxed">
              Fondée par Papa Ngorba DIA, ingénieur en génie logiciel et sécurité des SI, PndTech est à la fois un partenaire d’ingénierie pour les entreprises et un éditeur de logiciels SaaS métier.
            </p>
            <p className="text-slate-400 text-sm leading-relaxed">
              Nos réalisations couvrent la mobilité et la livraison (Ñu Demm), l’immobilier (Sénégal Immo), l’auto-dépannage et le web d’entreprise (hbt.sn, magentalabpa.com). Nous allions compréhension du terrain et exigence de sécurité.
            </p>
          </div>
          <div className="revele vitre carte-lumiere rounded-[2rem] p-8 sm:p-12 space-y-5" style={{ transitionDelay: '90ms' }}>
            <span className="w-14 h-14 rounded-2xl bg-menthe/15 text-menthe flex items-center justify-center"><Eye className="w-7 h-7" /></span>
            <h2 className="text-3xl font-extrabold text-white">La vision</h2>
            <p className="text-slate-300 leading-relaxed">
              L’Afrique est un vivier d’innovation, et le logiciel est le levier le plus puissant pour transformer les entreprises et créer de la valeur durable.
            </p>
            <p className="text-slate-400 text-sm leading-relaxed">
              Notre ambition : faire rayonner des produits technologiques conçus localement, selon des critères de qualité mondiaux.
            </p>
          </div>
        </div>
      </section>

      <section className="relative py-20 sm:py-28 border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <TitreSection etiquette="Fondateur & leadership" icone={Users} titre="Le fondateur"
            texte="Une vision claire tournée vers l’excellence technologique et l’impact local." />
          <FounderCard variant="large" />
        </div>
      </section>

      <section className="motif-tisse text-nuit py-20 sm:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <TitreSection clair etiquette="Nos valeurs" icone={Compass} titre="Les principes qui guident chaque ligne de code" />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {valeurs.map((v, i) => {
              const Icone = v.icon
              return (
                <div key={v.title} className="revele rounded-3xl bg-white border border-slate-200 p-7 space-y-3 hover:-translate-y-1 hover:shadow-xl transition-all" style={{ transitionDelay: `${i * 70}ms` }}>
                  <span className="w-12 h-12 rounded-2xl bg-nuit text-ambre flex items-center justify-center"><Icone className="w-6 h-6" /></span>
                  <h3 className="text-xl font-bold">{v.title}</h3>
                  <p className="text-slate-600 text-sm leading-relaxed">{v.description}</p>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-28">
        <TitreSection gauche etiquette="Méthode & pile technique" icone={Code} titre="Notre approche technique"
          texte="Des technologies stables et reconnues, celles que nous utilisons au quotidien sur nos propres produits, pour un logiciel maintenable, évolutif et sécurisé." />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {pile.map((s, i) => (
            <div key={s.name} className="revele vitre rounded-2xl p-5 flex items-center justify-between gap-3" style={{ transitionDelay: `${i * 40}ms` }}>
              <span className="font-semibold text-white">{s.name}</span>
              <span className="text-xs text-ambre bg-soleil/10 px-2.5 py-1 rounded-full border border-soleil/20 font-mono whitespace-nowrap">{s.category}</span>
            </div>
          ))}
        </div>
      </section>

      <BandeauAppel titre="Prêt à collaborer avec PndTech ?" texte="Découvrez nos services ou échangez directement avec un ingénieur." bouton="Prendre contact" />
    </div>
  )
}
