import { Link } from 'react-router-dom'
import { Package, ArrowRight, CheckCircle2, Wrench, GraduationCap, Scissors, Truck, Building } from 'lucide-react'
import { EnTetePage, BandeauAppel } from '../components/ui'

const produits = [
  { id: 'pnd-garage', icon: Wrench, couleur: 'from-ambre to-soleil', name: 'PndTech Garage',
    tagline: 'Gestion des garages & centres de dépannage', status: 'Lancement prochain',
    description: 'Né de notre expérience du dépannage automobile : réparations, ordres de travail, pièces détachées, devis et suivi des véhicules clients.',
    tags: ['SaaS', 'Automobile', 'Dépannage'],
    features: ['Ordres de réparation & fiches d’entrée véhicule', 'Devis et factures générés automatiquement', 'Stock de pièces & historique des pannes', 'Rappels d’entretien par SMS / WhatsApp'] },
  { id: 'pnd-school', icon: GraduationCap, couleur: 'from-menthe to-emerald-500', name: 'PndTech School',
    tagline: 'Gestion scolaire simple et accessible', status: 'Lancement prochain',
    description: 'Une alternative moderne et légère aux gros logiciels scolaires, à un tarif accessible (10 000 FCFA / mois) pour toute école privée ou centre de formation.',
    tags: ['SaaS', 'Éducation', 'ERP'],
    features: ['Inscriptions & fiches élèves', 'Frais de scolarité & reçus Mobile Money', 'Bulletins et relevés automatiques', 'Présences & espace parents'] },
  { id: 'pnd-beauty', icon: Scissors, couleur: 'from-fuchsia-400 to-purple-500', name: 'PndTech Beauty',
    tagline: 'Réservation en ligne pour salons et instituts', status: 'Lancement prochain',
    description: 'Pour salons de coiffure, barbiers et instituts de beauté : un lien public de réservation permet aux clients de réserver à toute heure.',
    tags: ['SaaS', 'Beauté', 'Réservation'],
    features: ['Lien de réservation personnalisé', 'Agenda d’équipe & créneaux', 'Rappels automatiques de rendez-vous', 'Encaissements & chiffre d’affaires'] },
  { id: 'pnd-transport', icon: Truck, couleur: 'from-bleu to-menthe', name: 'PndTech Transport',
    tagline: 'Gestion de flotte pour les compagnies de transport', status: 'Déjà en service dans Ñu Demm',
    description: 'Issu de l’espace entreprises de Ñu Demm : les compagnies gèrent leurs bus et voitures, publient leurs trajets interurbains et vendent leurs billets.',
    tags: ['SaaS B2B', 'Transport', 'Billetterie'],
    features: ['Flotte de véhicules & chauffeurs', 'Trajets, réservations & billets QR', 'Passagers et envoi de colis', 'Abonnement et tableau de bord'] },
  { id: 'senegal-immo', icon: Building, couleur: 'from-sky-400 to-bleu', name: 'Sénégal Immo',
    tagline: 'Portail immobilier & logiciel pour agences', status: 'Lancement prochain',
    description: 'Location, vente et colocation au Sénégal avec des agences vérifiées. Chaque agence a sa vitrine publique et son espace de gestion complet.',
    tags: ['SaaS', 'Immobilier', 'Portail'],
    features: ['Vitrine agence avec logo, WhatsApp et annonces certifiées', 'Prospects par étape & agenda des visites', 'Équipe : invitations et rôles des agents', 'Contrats de bail et mandats en PDF'] },
]

export default function Products() {
  return (
    <div>
      <EnTetePage etiquette="Produits SaaS PndTech" icone={Package}
        titre={<>Des logiciels métier pour <span className="texte-soleil">transformer vos secteurs.</span></>}
        texte="Une gamme de solutions SaaS pensées pour simplifier le quotidien des garages, écoles, salons, transporteurs et agences immobilières." />

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {produits.map((p, i) => {
            const Icone = p.icon
            const enService = p.status.startsWith('Déjà')
            return (
              <article key={p.id} className="revele vitre carte-lumiere rounded-[2rem] overflow-hidden flex flex-col" style={{ transitionDelay: `${(i % 3) * 80}ms` }}>
                <div className={`h-2 bg-gradient-to-r ${p.couleur}`} />
                <div className="p-7 sm:p-8 flex flex-col flex-1 gap-6">
                  <div className="flex items-start justify-between gap-3">
                    <span className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${p.couleur} text-nuit flex items-center justify-center shadow-lg`}><Icone className="w-7 h-7" /></span>
                    <span className={`text-xs font-mono px-3 py-1 rounded-full border ${enService ? 'bg-emerald-400/10 text-emerald-300 border-emerald-400/30' : 'bg-white/5 text-ambre border-soleil/30'}`}>{p.status}</span>
                  </div>
                  <div className="space-y-1.5">
                    <h2 className="text-2xl font-extrabold text-white">{p.name}</h2>
                    <p className="text-ambre text-sm font-medium">{p.tagline}</p>
                  </div>
                  <p className="text-slate-300 text-sm leading-relaxed">{p.description}</p>
                  <div className="flex flex-wrap gap-2">
                    {p.tags.map((t) => <span key={t} className="text-xs text-slate-400 px-2.5 py-1 rounded-full bg-white/5 border border-white/10 font-mono">#{t}</span>)}
                  </div>
                  <ul className="space-y-2.5 pt-4 border-t border-white/10">
                    {p.features.map((f) => (
                      <li key={f} className="flex items-start gap-2 text-sm text-slate-300"><CheckCircle2 className="w-4 h-4 text-menthe shrink-0 mt-0.5" />{f}</li>
                    ))}
                  </ul>
                  <Link to="/contact" className="mt-auto w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-full bg-white/5 border border-white/10 text-white font-semibold text-sm hover:bg-gradient-to-r hover:from-ambre hover:to-soleil hover:text-nuit hover:border-transparent transition-all">
                    {enService ? 'Équiper ma compagnie' : 'Demander un accès bêta'} <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </article>
            )
          })}
        </div>
      </section>

      <BandeauAppel titre="Besoin d’un SaaS métier spécifique ?"
        texte="Nous développons des plateformes privées ou multi-entreprises sur mesure, adaptées à votre marché."
        bouton="Co-créer un projet SaaS avec PndTech" />
    </div>
  )
}
