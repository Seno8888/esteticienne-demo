import { MapPin, Phone, Clock, Instagram, Facebook, Chrome } from 'lucide-react'

const navLinks = ['À propos', 'Nos soins', 'Avis clients', 'Galerie', 'Contact']
const hrefs    = ['#about', '#services', '#testimonials', '#gallery', '#contact']

const services = [
  'Soin Signature Velours',
  'Massage Enveloppant',
  'Manucure Prestige',
  'Épilation à la Cire',
  'Soin Éclat Immédiat',
]

export default function Footer() {
  return (
    <footer id="footer" className="footer" role="contentinfo">
      <div className="footer-main">
        <div className="footer-grid">

          <div className="footer-brand">
            <a href="#hero" className="logo-flat" style={{ display:'block', marginBottom:'14px' }}>
              Velours Noir
            </a>
            <p className="footer-brand-desc">
              Un espace de douceur et d'élégance au cœur de Paris, dédié à la beauté naturelle et au bien-être.
            </p>
            <div className="footer-socials">
              <a href="#" className="footer-social" aria-label="Instagram"><Instagram size={15} /></a>
              <a href="#" className="footer-social" aria-label="Facebook"><Facebook size={15} /></a>
              <a href="#" className="footer-social" aria-label="Google"><Chrome size={15} /></a>
            </div>
          </div>

          <div>
            <h4 className="footer-col-title">Navigation</h4>
            <ul className="footer-links">
              {navLinks.map((l, i) => (
                <li key={i}><a href={hrefs[i]}>{l}</a></li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="footer-col-title">Prestations</h4>
            <ul className="footer-links">
              {services.map((s, i) => (
                <li key={i}><a href="#services">{s}</a></li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="footer-col-title">Contact</h4>
            <div className="footer-contact-item">
              <MapPin size={14} />
              <span>42 Rue de la Beauté<br />75008 Paris</span>
            </div>
            <div className="footer-contact-item">
              <Phone size={14} />
              <span>+33 1 42 56 78 90</span>
            </div>
            <div className="footer-contact-item">
              <Clock size={14} />
              <span>Lun–Ven : 09h–19h<br />Sam : 09h–18h</span>
            </div>
          </div>

        </div>
      </div>

      <div className="footer-bottom">
        <p>© 2026 Velours Noir — Institut de Beauté. Tous droits réservés.</p>
        <div className="footer-legal">
          <a href="#">Mentions légales</a>
          <a href="#">Politique de confidentialité</a>
          <a href="#">CGV</a>
        </div>
      </div>
    </footer>
  )
}
