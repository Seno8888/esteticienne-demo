import { useState } from 'react'
import { X } from 'lucide-react'
import { useReveal } from '../hooks/useReveal'

const photos = [
  { src: 'https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?w=900&auto=format&fit=crop&q=80', full: 'https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?w=1200&auto=format&fit=crop&q=80', label: 'Institut', alt: 'Institut' },
  { src: 'https://images.unsplash.com/photo-1512290923902-8a9f81dc236c?w=700&auto=format&fit=crop&q=80', full: 'https://images.unsplash.com/photo-1512290923902-8a9f81dc236c?w=1200&auto=format&fit=crop&q=80', label: 'Soin Visage', alt: 'Soin visage' },
  { src: 'https://images.unsplash.com/photo-1544161515-4ab6ce6db874?w=700&auto=format&fit=crop&q=80', full: 'https://images.unsplash.com/photo-1544161515-4ab6ce6db874?w=1200&auto=format&fit=crop&q=80', label: 'Massage', alt: 'Massage' },
  { src: 'https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=700&auto=format&fit=crop&q=80', full: 'https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=1200&auto=format&fit=crop&q=80', label: 'Produits Bio', alt: 'Produits' },
  { src: 'https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?w=700&auto=format&fit=crop&q=80', full: 'https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?w=1200&auto=format&fit=crop&q=80', label: 'Expertise', alt: 'Esthéticienne' },
  { src: 'https://images.unsplash.com/photo-1604654894610-df63bc536371?w=700&auto=format&fit=crop&q=80', full: 'https://images.unsplash.com/photo-1604654894610-df63bc536371?w=1200&auto=format&fit=crop&q=80', label: 'Manucure', alt: 'Manucure' },
  { src: 'https://images.unsplash.com/photo-1515377905703-c4788e51af15?w=700&auto=format&fit=crop&q=80', full: 'https://images.unsplash.com/photo-1515377905703-c4788e51af15?w=1200&auto=format&fit=crop&q=80', label: 'Éclat', alt: 'Soin éclat' },
  { src: 'https://images.unsplash.com/photo-1594744803329-e58b31de8bf5?w=700&auto=format&fit=crop&q=80', full: 'https://images.unsplash.com/photo-1594744803329-e58b31de8bf5?w=1200&auto=format&fit=crop&q=80', label: 'Corps', alt: 'Épilation' },
]

export default function Gallery() {
  useReveal()
  const [lightbox, setLightbox] = useState(null)

  return (
    <section id="gallery" className="gallery" aria-labelledby="gallery-title">
      <div className="container">

        <div className="section-hdr">
          <h2 className="section-title reveal reveal-delay-1" id="gallery-title">
            L'ambiance <em>Velours Noir</em>
          </h2>
          <p className="section-intro reveal reveal-delay-2">
            Un espace conçu pour éveiller les sens et inviter à la détente absolue.
          </p>
        </div>

        <div className="gallery-grid">
          {photos.map((p, i) => (
            <div
              key={i}
              className={`gallery-item reveal ${i > 0 ? `reveal-delay-${Math.min(i, 5)}` : ''}`}
              onClick={() => setLightbox(p.full)}
              role="button"
              tabIndex={0}
              aria-label={`Voir ${p.label}`}
              onKeyDown={(e) => e.key === 'Enter' && setLightbox(p.full)}
            >
              <img src={p.src} alt={p.alt} loading="lazy" />
              <div className="gallery-item-overlay">
                <span className="gallery-item-label">{p.label}</span>
              </div>
            </div>
          ))}
        </div>

      </div>

      {/* Lightbox */}
      <div
        className={`lightbox ${lightbox ? 'open' : ''}`}
        role="dialog"
        aria-modal="true"
        onClick={() => setLightbox(null)}
      >
        <button
          className="lightbox-close"
          aria-label="Fermer"
          onClick={() => setLightbox(null)}
        >
          <X size={20} />
        </button>
        {lightbox && (
          <img
            src={lightbox}
            alt="Photo agrandie"
            onClick={(e) => e.stopPropagation()}
          />
        )}
      </div>
    </section>
  )
}
