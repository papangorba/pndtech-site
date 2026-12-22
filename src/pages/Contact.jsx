import { useState } from 'react'
import { Mail, Phone, MapPin, Send, MessageSquare, CheckCircle2, Clock, Sparkles, HelpCircle, ChevronDown, MessageCircle } from 'lucide-react'
import FounderCard from '../components/FounderCard'
import { EnTetePage, TitreSection } from '../components/ui'

const WHATSAPP = '221772995725'
const EMAIL = 'contact@pndtech-sn.com'
const VIDE = { name: '', email: '', phone: '', serviceType: 'Application mobile', budget: 'À définir ensemble', message: '' }

const faqs = [
  { q: 'Combien de temps prend un projet avec PndTech ?', a: 'Selon la complexité, une première version (MVP) web ou mobile prend généralement entre 3 et 8 semaines de développement.' },
  { q: 'Proposez-vous une maintenance après la livraison ?', a: 'Oui. Tous nos contrats incluent une période de garantie après la livraison, ainsi que des formules de maintenance préventive et évolutive.' },
  { q: 'Comment s’effectue le paiement ?', a: 'Par jalons, par exemple : 30 % d’acompte, 40 % à la livraison de la version bêta et 30 % à la mise en production. Virement, Wave ou Orange Money.' },
  { q: 'Publiez-vous les applications sur les stores ?', a: 'Oui. Nous préparons et publions vos apps sur le Google Play Store et l’App Store, puis nous gérons les mises à jour.' },
  { q: 'Pouvez-vous reprendre un projet existant ?', a: 'Oui. Nous commençons par un audit du code et de la sécurité, puis nous proposons un plan de reprise ou d’amélioration.' },
]

const champ = 'w-full px-4 py-3.5 rounded-2xl bg-nuit/70 border border-white/10 text-white placeholder-slate-500 focus:outline-none focus:border-soleil focus:ring-4 focus:ring-soleil/10 text-sm transition'

export default function Contact() {
  const [form, setForm] = useState(VIDE)
  const [envoye, setEnvoye] = useState(false)
  const [ouverte, setOuverte] = useState(0)
  const maj = (k) => (e) => setForm({ ...form, [k]: e.target.value })

  const texte = () =>
    `Bonjour PndTech,\n\nNom : ${form.name}\nE-mail : ${form.email}` +
    (form.phone ? `\nTéléphone : ${form.phone}` : '') +
    `\nBesoin : ${form.serviceType}\nBudget : ${form.budget}\n\n${form.message}`

  const lienMail = () =>
    `mailto:${EMAIL}?subject=${encodeURIComponent(`Projet : ${form.serviceType} — ${form.name}`)}&body=${encodeURIComponent(texte())}`

  const envoyer = (e) => {
    e.preventDefault()
    if (!form.name || !form.email || !form.message) return
    window.open(`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(texte())}`, '_blank', 'noopener')
    setEnvoye(true)
  }

  return (
    <div>
      <EnTetePage etiquette="Contact & devis" icone={MessageSquare}
        titre={<>Parlons de votre <span className="texte-soleil">futur projet.</span></>}
        texte="Une idée, un cahier des charges ou un besoin d’accompagnement ? Nous vous répondons sous 24 h ouvrées.">
        <div className="revele flex flex-wrap justify-center gap-3 pt-2">
          <a href={`https://wa.me/${WHATSAPP}`} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-emerald-500/15 border border-emerald-400/30 text-emerald-300 text-sm font-semibold hover:bg-emerald-500/25"><MessageCircle className="w-4 h-4" />WhatsApp</a>
          <a href={`mailto:${EMAIL}`} className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white/5 border border-white/10 text-slate-200 text-sm font-semibold hover:bg-white/10"><Mail className="w-4 h-4" />{EMAIL}</a>
        </div>
      </EnTetePage>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20 sm:pb-28">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-7 revele vitre rounded-[2rem] p-7 sm:p-10 space-y-8">
            <div className="space-y-2">
              <h2 className="text-3xl font-extrabold text-white">Envoyez-nous un message</h2>
              <p className="text-slate-400 text-sm">Le formulaire prépare votre message et l’ouvre dans WhatsApp (ou dans votre messagerie).</p>
            </div>

            {envoye ? (
              <div className="p-8 rounded-3xl bg-emerald-500/10 border border-emerald-400/30 text-center space-y-4">
                <span className="w-14 h-14 rounded-full bg-emerald-500/20 text-emerald-300 flex items-center justify-center mx-auto"><CheckCircle2 className="w-8 h-8" /></span>
                <h3 className="text-xl font-bold text-white">Votre message est prêt !</h3>
                <p className="text-slate-300 text-sm leading-relaxed max-w-md mx-auto">
                  WhatsApp s’est ouvert avec votre demande : il ne reste qu’à appuyer sur « Envoyer ». Vous préférez l’e-mail ?
                </p>
                <div className="flex flex-col sm:flex-row gap-3 justify-center">
                  <a href={lienMail()} className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full bg-white text-nuit font-bold text-sm"><Mail className="w-4 h-4" />Envoyer par e-mail</a>
                  <button onClick={() => { setEnvoye(false); setForm(VIDE) }} className="text-sm font-semibold text-ambre hover:underline">Écrire un autre message</button>
                </div>
              </div>
            ) : (
              <form onSubmit={envoyer} className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <label className="space-y-2 block">
                    <span className="text-xs font-semibold text-slate-300 uppercase tracking-wider">Nom & prénom *</span>
                    <input type="text" required placeholder="ex : Mamadou Ndiaye" value={form.name} onChange={maj('name')} className={champ} />
                  </label>
                  <label className="space-y-2 block">
                    <span className="text-xs font-semibold text-slate-300 uppercase tracking-wider">Adresse e-mail *</span>
                    <input type="email" required placeholder="ex : m.ndiaye@entreprise.com" value={form.email} onChange={maj('email')} className={champ} />
                  </label>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
                  <label className="space-y-2 block">
                    <span className="text-xs font-semibold text-slate-300 uppercase tracking-wider">Téléphone</span>
                    <input type="tel" placeholder="+221 77 000 00 00" value={form.phone} onChange={maj('phone')} className={champ} />
                  </label>
                  <label className="space-y-2 block">
                    <span className="text-xs font-semibold text-slate-300 uppercase tracking-wider">Type de besoin</span>
                    <select value={form.serviceType} onChange={maj('serviceType')} className={champ}>
                      {['Application mobile', 'Développement web', 'Solution SaaS', 'Logiciel métier', 'Conseil & audit IT', 'Produit PndTech'].map((o) => <option key={o}>{o}</option>)}
                    </select>
                  </label>
                  <label className="space-y-2 block">
                    <span className="text-xs font-semibold text-slate-300 uppercase tracking-wider">Budget</span>
                    <select value={form.budget} onChange={maj('budget')} className={champ}>
                      {['À définir ensemble', 'Moins de 1 000 000 FCFA', '1 à 3 millions FCFA', '3 à 10 millions FCFA', 'Plus de 10 millions FCFA'].map((o) => <option key={o}>{o}</option>)}
                    </select>
                  </label>
                </div>
                <label className="space-y-2 block">
                  <span className="text-xs font-semibold text-slate-300 uppercase tracking-wider">Votre projet *</span>
                  <textarea rows={5} required placeholder="Objectifs, fonctionnalités clés, délais souhaités…" value={form.message} onChange={maj('message')} className={champ} />
                </label>
                <div className="flex flex-col sm:flex-row gap-3">
                  <button type="submit" className="flex-1 py-4 rounded-full bg-gradient-to-r from-ambre via-soleil to-[#FF5E3A] text-nuit font-bold flex items-center justify-center gap-2 hover:-translate-y-0.5 transition-all shadow-[0_10px_40px_-12px_rgba(255,138,31,0.8)]">
                    <Send className="w-5 h-5" />Envoyer par WhatsApp
                  </button>
                  <a href={lienMail()} onClick={(e) => { if (!form.name || !form.email || !form.message) { e.preventDefault(); e.currentTarget.closest('form').reportValidity() } }}
                    className="sm:w-auto px-6 py-4 rounded-full border border-white/15 text-white font-semibold flex items-center justify-center gap-2 hover:bg-white/5">
                    <Mail className="w-5 h-5" />Par e-mail
                  </a>
                </div>
              </form>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-6 border-t border-white/10 text-sm">
              <span className="flex items-center gap-2 text-slate-300"><Clock className="w-4 h-4 text-soleil" />Réponse sous 24 h</span>
              <a href="tel:+221772995725" className="flex items-center gap-2 text-slate-300 hover:text-ambre"><Phone className="w-4 h-4 text-soleil" />+221 77 299 57 25</a>
              <span className="flex items-center gap-2 text-slate-300"><MapPin className="w-4 h-4 text-soleil" />Dakar, Sénégal</span>
            </div>
          </div>

          <div className="lg:col-span-5 space-y-6">
            <div className="revele"><FounderCard /></div>
            <div className="revele relative overflow-hidden rounded-[2rem] p-8 bg-gradient-to-br from-soleil/20 via-encre to-nuit border border-soleil/30 space-y-3">
              <div className="absolute -right-10 -top-10 w-40 h-40 rounded-full bg-soleil/20 blur-3xl" />
              <div className="relative flex items-center gap-2 text-ambre font-mono text-xs uppercase"><Sparkles className="w-4 h-4" />Offre spéciale</div>
              <h3 className="relative text-xl font-bold text-white">Session de cadrage gratuite (30 min)</h3>
              <p className="relative text-slate-300 text-sm leading-relaxed">
                Un échange en visioconférence avec un ingénieur pour clarifier l’architecture, la faisabilité et le coût de votre projet.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="motif-tisse text-nuit py-20 sm:py-28">
        <div className="max-w-3xl mx-auto px-4 sm:px-6">
          <TitreSection clair etiquette="Foire aux questions" icone={HelpCircle} titre="Questions fréquentes" />
          <div className="space-y-3">
            {faqs.map((f, i) => (
              <div key={f.q} className="revele rounded-2xl bg-white border border-slate-200 overflow-hidden">
                <button onClick={() => setOuverte(ouverte === i ? -1 : i)} aria-expanded={ouverte === i}
                  className="w-full flex items-center justify-between gap-4 px-6 py-5 text-left font-semibold">
                  {f.q}<ChevronDown className={`w-5 h-5 shrink-0 text-orange-600 transition-transform ${ouverte === i ? 'rotate-180' : ''}`} />
                </button>
                {ouverte === i && <p className="px-6 pb-5 -mt-1 text-slate-600 text-sm leading-relaxed">{f.a}</p>}
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
