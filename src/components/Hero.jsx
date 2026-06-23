import { useEffect } from 'react'
import { ArrowUpRight } from 'lucide-react'

export default function Hero() {
  useEffect(() => {
    const els = document.querySelectorAll('#hero .reveal')
    const t = setTimeout(() => els.forEach((el) => el.classList.add('visible')), 100)
    return () => clearTimeout(t)
  }, [])

  return (
    <section id="hero" className="hero" aria-label="Accueil">

      {/* Image plein largeur avec coins arrondis en bas */}
      <div className="hero-img-wrap">
        <img
          src="https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?w=1600&auto=format&fit=crop&q=85"
          alt="Institut Velours Noir"
          loading="eager"
        />
        <div className="hero-img-overlay" />

        {/* Titre + CTA par-dessus l'image, en bas à gauche */}
        <div className="hero-over">
          <h1 className="hero-title reveal">
            L'art du soin,<br />
            <em>votre beauté</em>
          </h1>
          <a href="#services" className="hero-cta-btn reveal reveal-delay-1">
            Explorer nos soins <ArrowUpRight size={15} />
          </a>
        </div>
      </div>

    </section>
  )
}
