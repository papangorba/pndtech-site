import { useState } from 'react'
import { FolderGit2, ExternalLink, CheckCircle, Globe, TrendingUp, Smartphone } from 'lucide-react'
import { EnTetePage, BandeauAppel } from '../components/ui'
import logoNuDemm from '../assets/nudemm-logo-blanc.png'

const categories = ['Tous', 'Web & SaaS', 'Mobile', 'Solutions métier']

const projets = [
  {
    id: 4, vedette: true,
    title: 'Ñu Demm — Mobilité & livraison au Sénégal',
    category: 'Mobile',
    client: 'Produit PndTech · Android & iOS',
    description: 'Plateforme complète de mobilité : une app client, une app chauffeur (Ñu Demm Pro), un back-office web et une API. Courses en voiture ou moto-taxi Jakarta, livraison de colis, cargo, Taxi-Bokko, Allô Sénégal et trajets interurbains avec les compagnies de transport, dans les 14 régions du Sénégal.',
    points: [
      'Prix proposé par le client et contre-offres des chauffeurs',
      'Suivi en direct sur la carte et sur l’écran de verrouillage',
      'Sécurité : bouton SOS, contacts d’urgence, lien de suivi à partager',
      'Espace SaaS pour les compagnies : flotte, trajets, billets QR, colis',
      'Paiement Wave / Orange Money, solde et retraits des chauffeurs',
      'Assistant vocal en wolof et guidage GPS à la voix',
      'Back-office : services et tarifs par région, documents, finances',
    ],
    tech: ['Flutter', 'Spring Boot', 'PostgreSQL', 'Firebase', 'Google Maps', 'React'],
    impact: 'Une seule app pour se déplacer, livrer et voyager partout au Sénégal',
    liens: [
      ['Google Play', 'https://play.google.com/store/apps/details?id=com.pndtech.frontend_nu_demm_client'],
      ['App Store', 'https://apps.apple.com/sn/app/id6832603337'],
    ],
  },
  {
    id: 5,
    title: 'Sénégal Immo — Portail immobilier',
    category: 'Web & SaaS',
    client: 'Produit PndTech',
    description: 'Portail de location, vente et colocation au Sénégal, réservé aux agences immobilières vérifiées. Les clients contactent directement l’agence ; les agences gèrent annonces, prospects, visites et contrats depuis leur espace.',
    points: [
      'Annonces relues avant publication, badge « Agence certifiée »',
      'Recherche par ville, quartier, budget, type de bien et transaction',
      'Espace agence : prospects par étape, agenda des visites, équipe',
      'Contrats de bail et mandats en PDF, abonnements des agences',
      'Administration : modération, double authentification, journal d’audit',
    ],
    tech: ['React', 'TypeScript', 'Spring Boot', 'Tailwind CSS', 'Vite'],
    impact: 'Des annonces fiables et un contact direct avec des agences certifiées',
  },
  {
    id: 1,
    title: 'Plateforme HBT Sénégal',
    category: 'Web & SaaS',
    client: 'hbt.sn', url: 'https://hbt.sn',
    description: 'Plateforme digitale institutionnelle et commerciale de HBT Sénégal : architecture web moderne, réactive et optimisée pour l’expérience utilisateur.',
    tech: ['React', 'Node.js', 'Tailwind CSS', 'Vite'],
    impact: 'Visibilité digitale renforcée et plus de demandes de contact',
  },
  {
    id: 2,
    title: 'Magentalabpa — Laboratoire en ligne',
    category: 'Web & SaaS',
    client: 'magentalabpa.com', url: 'https://magentalabpa.com',
    description: 'Site et portail du laboratoire Magentalabpa, en Pennsylvanie (États-Unis) : catalogue interactif, parcours d’achat optimisé et paiement en ligne.',
    tech: ['Next.js', 'TypeScript', 'Node.js', 'Paiement en ligne'],
    impact: 'Rendez-vous et catalogue des tests digitalisés',
  },
  {
    id: 3,
    title: 'Plateforme AutoDépannage',
    category: 'Solutions métier',
    client: 'Automobile & dépannage',
    description: 'Assistance routière et gestion d’ateliers mécaniques : prise en charge rapide des demandes de dépannage et suivi des interventions.',
    tech: ['Flutter', 'Node.js', 'PostgreSQL', 'Géolocalisation'],
    impact: 'Interventions suivies en temps réel',
  },
]

function Carte({ p }) {
  return (
    <article className={`revele vitre carte-lumiere rounded-[2rem] p-7 sm:p-9 flex flex-col gap-5 ${p.vedette ? 'lg:col-span-2 lg:grid lg:grid-cols-2 lg:gap-10 bg-gradient-to-br from-[#2A0F4A]/80 to-encre/80' : ''}`}>
      <div className="space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <span className="text-xs font-mono px-3 py-1 rounded-full bg-soleil/10 text-ambre border border-soleil/25">{p.category}</span>
          {p.url ? (
            <a href={p.url} target="_blank" rel="noreferrer" className="text-xs font-mono text-ambre hover:underline flex items-center gap-1">
              <Globe className="w-3.5 h-3.5" />{p.client}<ExternalLink className="w-3 h-3" />
            </a>
          ) : <span className="text-xs font-mono text-slate-500">{p.client}</span>}
        </div>
        {p.vedette && <img src={logoNuDemm} alt="Ñu Demm" className="h-12 w-auto" />}
        <h2 className={`${p.vedette ? 'text-3xl sm:text-4xl' : 'text-2xl'} font-extrabold text-white`}>{p.title}</h2>
        <p className="text-slate-300 text-sm sm:text-base leading-relaxed">{p.description}</p>
        {p.liens && (
          <div className="flex flex-wrap gap-2">
            {p.liens.map(([nom, url]) => (
              <a key={nom} href={url} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white text-nuit text-sm font-bold hover:-translate-y-0.5 transition-all">
                <Smartphone className="w-4 h-4" />{nom}
              </a>
            ))}
          </div>
        )}
      </div>
      <div className="space-y-5 flex flex-col">
        {p.points && (
          <ul className="space-y-2.5">
            {p.points.map((pt) => (
              <li key={pt} className="flex items-start gap-2 text-sm text-slate-300"><CheckCircle className="w-4 h-4 text-menthe shrink-0 mt-0.5" />{pt}</li>
            ))}
          </ul>
        )}
        <div className="p-3.5 rounded-2xl bg-emerald-400/5 border border-emerald-400/20 flex items-start gap-2 text-sm text-emerald-300">
          <TrendingUp className="w-4 h-4 shrink-0 mt-0.5" /><span>Impact : {p.impact}</span>
        </div>
        <div className="mt-auto pt-4 border-t border-white/10 flex flex-wrap gap-2">
          {p.tech.map((t) => <span key={t} className="text-xs text-slate-400 font-mono bg-white/5 px-2.5 py-1 rounded-full border border-white/10">{t}</span>)}
        </div>
      </div>
    </article>
  )
}

export default function Projects() {
  const [categorie, setCategorie] = useState('Tous')
  const liste = categorie === 'Tous' ? projets : projets.filter((p) => p.category === categorie)

  return (
    <div>
      <EnTetePage etiquette="Nos réalisations" icone={FolderGit2}
        titre={<>Des projets réels, <span className="texte-soleil">en production.</span></>}
        texte="Nos produits et les plateformes livrées à nos clients, au Sénégal et à l’international.">
        <div className="revele flex flex-wrap justify-center gap-2 pt-2" role="tablist" aria-label="Filtrer les réalisations">
          {categories.map((c) => (
            <button key={c} role="tab" aria-selected={categorie === c} onClick={() => setCategorie(c)}
              className={`px-5 py-2.5 rounded-full text-sm font-semibold transition-all ${
                categorie === c ? 'bg-white text-nuit shadow-lg' : 'bg-white/5 border border-white/10 text-slate-300 hover:text-white'
              }`}>
              {c}
            </button>
          ))}
        </div>
      </EnTetePage>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {liste.map((p) => <Carte key={p.id} p={p} />)}
        </div>
      </section>

      <BandeauAppel titre="Vous souhaitez concevoir votre plateforme avec PndTech ?"
        texte="Discutons de votre projet et établissons ensemble un plan d’action technique sur mesure."
        bouton="Démarrer une collaboration" />
    </div>
  )
}
