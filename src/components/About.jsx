import { useReveal } from '../hooks/useReveal'
import { ArrowRight } from 'lucide-react'

const tags = [
  'Naturel & Bio',
  'Sur-mesure',
  'Hygiène premium',
  'Cadre apaisant',
  'Produits bio certifiés',
  'Rituels sensoriels',
]

const cards = [
  {
    icon: '✦',
    title: 'Naturel & Bio',
    desc: 'Des produits certifiés bio, soigneusement sélectionnés pour respecter votre peau et l\'environnement.',
  },
  {
    icon: '✦',
    title: 'Sur-mesure',
    desc: 'Chaque soin est adapté à vos besoins uniques, car votre peau mérite une attention personnalisée.',
  },
  {
    icon: '✦',
    title: 'Hygiène premium',
    desc: 'Des protocoles rigoureux et un matériel entièrement désinfecté pour votre sécurité absolue.',
  },
  {
    icon: '✦',
    title: 'Cadre apaisant',
    desc: 'Un espace pensé dans les moindres détails pour vous offrir une sérénité totale dès la porte franchie.',
  },
]

export default function About() {
  useReveal()

  return (
    <section id="about" className="about" aria-labelledby="about-title">
      <div className="about-inner">

        {/* ── Partie haute : chip + titre + texte + tags + CTA / image ── */}
        <div className="about-top container">

          <div className="about-left reveal">
            <h2 className="about-title" id="about-title">
              Bienvenue dans<br />votre sanctuaire
            </h2>

            <p className="about-desc">
              Je suis <strong>Camille Martin</strong>, esthéticienne diplômée d'État avec
              plus de 12 ans d'expérience dans les instituts de beauté parisiens.
              Passionnée par le bien-être holistique, j'ai créé Velours Noir pour offrir
              une expérience beauté différente — plus consciente, plus personnalisée,
              plus sincère.
            </p>

            <div className="about-tags">
              {tags.map((t, i) => (
                <span key={i} className="about-tag">{t}</span>
              ))}
            </div>

            <div className="about-cta">
              <a href="#contact" className="about-btn-primary">
                Prendre rendez-vous <ArrowRight size={15} />
              </a>
              <a href="#services" className="about-btn-ghost">
                Nos soins
              </a>
            </div>
          </div>

          <div className="about-right reveal reveal-delay-2">
            <img
              src="https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?w=900&auto=format&fit=crop&q=80"
              alt="Camille Martin, esthéticienne"
              loading="lazy"
            />
          </div>

        </div>

        {/* ── Partie basse : 4 cartes ── */}
        <div className="about-cards container">
          {cards.map((c, i) => (
            <div key={i} className={`about-card reveal ${i > 0 ? `reveal-delay-${i}` : ''}`}>
              <span className="about-card-icon">{c.icon}</span>
              <h3 className="about-card-title">{c.title}</h3>
              <p className="about-card-desc">{c.desc}</p>
            </div>
          ))}
        </div>

      </div>
    </section>
  )
}
