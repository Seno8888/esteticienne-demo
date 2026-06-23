import { Clock, ArrowRight } from 'lucide-react'
import { useReveal } from '../hooks/useReveal'

const services = [
  {
    size: 'lg',
    img: 'https://images.unsplash.com/photo-1512290923902-8a9f81dc236c?w=900&auto=format&fit=crop&q=80',
    alt: 'Soin signature',
    badge: 'Signature',
    cat: 'Notre rituel emblématique',
    title: 'Soin Signature Velours',
    desc: 'Diagnostic cutané, gommage enzymatique, masque sur-mesure, massage Kobido et sérum luminosité. Un soin complet qui transforme littéralement votre peau en une seule séance.',
    price: '120 €', from: 'À partir de', duration: '75 min',
  },
  {
    size: 'md',
    img: 'https://images.unsplash.com/photo-1544161515-4ab6ce6db874?w=700&auto=format&fit=crop&q=80',
    alt: 'Massage relaxant',
    cat: 'Détente & Relaxation',
    title: 'Massage Enveloppant',
    desc: 'Un massage corps enveloppant aux huiles essentielles précieuses pour libérer les tensions profondes.',
    price: '80 €', from: 'À partir de', duration: '60 min',
  },
  {
    size: 'sm',
    img: 'https://images.unsplash.com/photo-1604654894610-df63bc536371?w=600&auto=format&fit=crop&q=80',
    alt: 'Manucure',
    cat: 'Mains & Pieds',
    title: 'Manucure Prestige',
    desc: 'Soin complet des mains avec modelage et vernis semi-permanent longue durée.',
    price: '45 €', from: 'Dès', duration: '45 min',
  },
  {
    size: 'sm',
    img: 'https://images.unsplash.com/photo-1594744803329-e58b31de8bf5?w=600&auto=format&fit=crop&q=80',
    alt: 'Épilation',
    cat: 'Corps & Beauté',
    title: 'Épilation à la Cire',
    desc: 'Épilation douce à la cire orientale tiède, respectueuse de votre peau sensible.',
    price: '18 €', from: 'Dès', duration: '20 min',
  },
]

export default function Services() {
  useReveal()

  return (
    <section id="services" className="services" aria-labelledby="services-title">
      <div className="container">

        <div className="section-hdr">
          <h2 className="section-title reveal reveal-delay-1" id="services-title">
            Des <em>prestations</em><br />d'exception
          </h2>
          <p className="section-intro reveal reveal-delay-2">
            Chaque soin est une invitation au voyage intérieur. Découvrez notre menu de
            prestations, formulées pour sublimer votre beauté naturelle.
          </p>
        </div>

        <div className="services-grid">
          {services.map((s, i) => (
            <article
              key={i}
              className={`service-card ${s.size} reveal ${i > 0 ? `reveal-delay-${i}` : ''}`}
              tabIndex={0}
              aria-label={s.title}
            >
              <div className="card-img">
                <img src={s.img} alt={s.alt} loading="lazy" />
                <div className="card-overlay" />
                {s.badge && <span className="card-badge">{s.badge}</span>}
              </div>
              <div className="card-body">
                <div className="card-cat">{s.cat}</div>
                <h3 className="card-title">{s.title}</h3>
                <p className="card-desc">{s.desc}</p>
                <div className="card-footer">
                  <div className="card-price">
                    <span className="from">{s.from}</span>
                    {s.price}
                  </div>
                  <div className="card-duration">
                    <Clock size={13} />{s.duration}
                  </div>
                  <div className="card-arrow">
                    <ArrowRight size={14} />
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>

      </div>
    </section>
  )
}
