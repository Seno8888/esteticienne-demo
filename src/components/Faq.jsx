import { useState } from 'react'
import { ChevronDown } from 'lucide-react'
import { useReveal } from '../hooks/useReveal'

const faqs = [
  {
    q: 'Comment prendre rendez-vous ?',
    a: 'Vous pouvez réserver via notre formulaire en ligne, par téléphone au 01 42 56 78 90, ou directement en institut. Nous confirmons chaque créneau sous 24h.',
  },
  {
    q: 'Quels produits utilisez-vous ?',
    a: 'Nous travaillons exclusivement avec des produits bio certifiés, sélectionnés pour leur efficacité et leur respect de votre peau et de l\'environnement.',
  },
  {
    q: 'Combien de temps dure un soin ?',
    a: 'La durée varie selon la prestation : de 20 min pour une épilation à 75 min pour notre Soin Signature Velours. Chaque durée est précisée dans notre menu de soins.',
  },
  {
    q: 'Puis-je offrir un bon cadeau ?',
    a: 'Oui ! Nous proposons des bons cadeaux pour toutes les prestations. Contactez-nous pour personnaliser votre offre — idéal pour faire plaisir à vos proches.',
  },
  {
    q: 'Quelle est la politique d\'annulation ?',
    a: 'Nous demandons un délai de prévenance de 24h minimum pour toute annulation ou modification de rendez-vous. Passé ce délai, une participation forfaitaire peut être demandée.',
  },
  {
    q: 'Faut-il préparer sa peau avant un soin ?',
    a: 'Pour la plupart des soins, aucune préparation n\'est nécessaire. Nous vous conseillerons lors de la réservation si votre prestation requiert des précautions particulières.',
  },
]

function FaqItem({ q, a }) {
  const [open, setOpen] = useState(false)
  return (
    <div className="faq-item">
      <button
        className="faq-btn"
        onClick={() => setOpen(!open)}
        aria-expanded={open}
      >
        <span>{q}</span>
        <ChevronDown size={18} className={`faq-chevron ${open ? 'open' : ''}`} />
      </button>
      <div className={`faq-answer ${open ? 'open' : ''}`}>
        <p>{a}</p>
      </div>
    </div>
  )
}

export default function Faq() {
  useReveal()
  return (
    <section className="faq-section" aria-labelledby="faq-title">
      <div className="container">

        <div className="section-hdr">
          <h2 className="section-title reveal reveal-delay-1" id="faq-title">
            Questions <em>fréquentes</em>
          </h2>
          <p className="section-intro reveal reveal-delay-2">
            Tout ce que vous souhaitez savoir avant votre première visite.
          </p>
        </div>

        <div className="faq-list reveal reveal-delay-1">
          {faqs.map((f, i) => (
            <FaqItem key={i} q={f.q} a={f.a} />
          ))}
        </div>

      </div>
    </section>
  )
}
