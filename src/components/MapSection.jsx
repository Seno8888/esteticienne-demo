import { MapPin, Phone, Mail, Clock } from 'lucide-react'
import { useReveal } from '../hooks/useReveal'

export default function MapSection() {
  useReveal()
  return (
    <section className="map-section" aria-label="Nous trouver">
      <div className="container">
        <div className="map-section-inner reveal">

          {/* Carte OpenStreetMap */}
          <div className="map-wrap">
            <iframe
              title="Localisation Velours Noir"
              src="https://www.openstreetmap.org/export/embed.html?bbox=2.2849%2C48.8638%2C2.3249%2C48.8838&layer=mapnik&marker=48.8738%2C2.3049"
              loading="lazy"
            />
          </div>

          {/* Infos */}
          <div className="map-info">
            <h3 className="map-info-title">Nous trouver</h3>

            <div className="map-info-items">

              <div className="map-info-item">
                <MapPin size={16} />
                <div>
                  <span className="map-info-label">Adresse</span>
                  <span className="map-info-value">42 Rue de la Beauté<br />75008 Paris</span>
                </div>
              </div>

              <div className="map-info-item">
                <Phone size={16} />
                <div>
                  <span className="map-info-label">Téléphone</span>
                  <a href="tel:+33142567890" className="map-info-value">01 42 56 78 90</a>
                </div>
              </div>

              <div className="map-info-item">
                <Mail size={16} />
                <div>
                  <span className="map-info-label">Email</span>
                  <a href="mailto:contact@veloursnoir.fr" className="map-info-value">contact@veloursnoir.fr</a>
                </div>
              </div>

              <div className="map-info-item">
                <Clock size={16} />
                <div>
                  <span className="map-info-label">Horaires</span>
                  <span className="map-info-value">
                    Lun – Ven : 09h00 – 19h00<br />
                    Samedi : 09h00 – 18h00<br />
                    Dimanche : Fermé
                  </span>
                </div>
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  )
}
