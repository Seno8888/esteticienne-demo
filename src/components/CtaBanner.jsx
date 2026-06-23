import { Link } from 'react-router-dom'
import { ArrowRight, Phone } from 'lucide-react'
import { useReveal } from '../hooks/useReveal'

export default function CtaBanner() {
  useReveal()
  return (
    <section className="cta-band" aria-label="Prise de rendez-vous">
      <div className="container">
        <div className="cta-band-inner reveal">

          <div className="cta-band-text">
            <h2 className="cta-band-title">
              Prête pour votre<br /><em>prochaine séance ?</em>
            </h2>
            <p className="cta-band-desc">
              Nos esthéticiennes sont à votre écoute du lundi au samedi.
              Réservez en quelques secondes — rappel sous 24h garanti.
            </p>
            <div className="cta-band-actions">
              <Link to="/contact" className="about-btn-primary">
                Prendre rendez-vous <ArrowRight size={15} />
              </Link>
              <a href="tel:+33142567890" className="cta-band-tel">
                <Phone size={15} /> 01 42 56 78 90
              </a>
            </div>
          </div>

          <div className="cta-band-img">
            <img
              src="https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?w=700&auto=format&fit=crop&q=80"
              alt="Institut Velours Noir — soin visage"
              loading="lazy"
            />
          </div>

        </div>
      </div>
    </section>
  )
}
