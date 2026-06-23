import { useState } from 'react'
import { MapPin, Phone, Mail, Instagram, Facebook, Chrome, ArrowRight } from 'lucide-react'
import { useReveal } from '../hooks/useReveal'

const soins = [
  { value: 'signature', label: 'Soin Signature Velours — 120 €' },
  { value: 'massage',   label: 'Massage Enveloppant — 80 €' },
  { value: 'manucure',  label: 'Manucure Prestige — 45 €' },
  { value: 'epilation', label: 'Épilation à la Cire — dès 18 €' },
  { value: 'eclat',     label: 'Soin Éclat Immédiat — 65 €' },
]

export default function Contact() {
  useReveal()
  const [form, setForm] = useState({ prenom:'', nom:'', tel:'', email:'', soin:'', msg:'' })

  const handle = (e) => setForm({ ...form, [e.target.name]: e.target.value })
  const submit  = (e) => { e.preventDefault(); alert('Demande envoyée ! Nous vous rappelons sous 24h.') }

  return (
    <section id="contact" className="contact" aria-labelledby="contact-title">
      <div className="container">

        <div className="section-hdr">
          <h2 className="section-title reveal reveal-delay-1" id="contact-title">
            Votre <em>moment</em><br />vous attend
          </h2>
        </div>

        <div className="contact-grid">

          {/* Formulaire */}
          <div className="contact-form-wrap reveal">
            <h3 className="form-title">Réserver un soin</h3>
            <p className="form-sub">Complétez le formulaire — nous vous rappelons sous 24h.</p>

            <form onSubmit={submit} noValidate>
              <div className="form-row">
                <div className="field">
                  <input type="text" id="prenom" name="prenom" placeholder=" " autoComplete="given-name" value={form.prenom} onChange={handle} />
                  <label htmlFor="prenom">Prénom</label>
                </div>
                <div className="field">
                  <input type="text" id="nom" name="nom" placeholder=" " autoComplete="family-name" value={form.nom} onChange={handle} />
                  <label htmlFor="nom">Nom</label>
                </div>
              </div>
              <div className="field">
                <input type="tel" id="tel" name="tel" placeholder=" " autoComplete="tel" value={form.tel} onChange={handle} />
                <label htmlFor="tel">Téléphone</label>
              </div>
              <div className="field">
                <input type="email" id="email" name="email" placeholder=" " autoComplete="email" value={form.email} onChange={handle} />
                <label htmlFor="email">Email</label>
              </div>
              <div className="field">
                <select id="soin" name="soin" value={form.soin} onChange={handle}>
                  <option value="" disabled hidden></option>
                  {soins.map((s) => (
                    <option key={s.value} value={s.value}>{s.label}</option>
                  ))}
                </select>
                <label htmlFor="soin">Prestation souhaitée</label>
              </div>
              <div className="field">
                <textarea id="msg" name="msg" placeholder=" " value={form.msg} onChange={handle} />
                <label htmlFor="msg">Message (optionnel)</label>
              </div>
              <button type="submit" className="form-submit">
                <span>Envoyer ma demande <ArrowRight size={16} /></span>
              </button>
            </form>
          </div>

          {/* Infos */}
          <div className="info-card reveal reveal-delay-1">
            <div className="info-hero">
              <h3 className="info-hero-title">Velours Noir</h3>
              <p className="info-hero-sub">Institut de beauté d'exception au cœur de Paris</p>
            </div>
            <div className="info-body">

              <div>
                <div className="info-block-title">Nous trouver</div>
                <div className="info-item">
                  <div className="info-icon"><MapPin size={15} /></div>
                  <div>
                    <div className="info-label">Adresse</div>
                    <div className="info-value">42 Rue de la Beauté<br />75008 Paris</div>
                  </div>
                </div>
                <div className="info-item">
                  <div className="info-icon"><Phone size={15} /></div>
                  <div>
                    <div className="info-label">Téléphone</div>
                    <div className="info-value">+33 1 42 56 78 90</div>
                  </div>
                </div>
                <div className="info-item">
                  <div className="info-icon"><Mail size={15} /></div>
                  <div>
                    <div className="info-label">Email</div>
                    <div className="info-value">contact@veloursnoir.fr</div>
                  </div>
                </div>
              </div>

              <div>
                <div className="info-block-title">Horaires d'ouverture</div>
                <div className="hours-grid">
                  <span className="hours-day">Lundi – Vendredi</span><span className="hours-time">09:00 – 19:00</span>
                  <span className="hours-day">Samedi</span><span className="hours-time">09:00 – 18:00</span>
                  <span className="hours-day closed">Dimanche</span><span className="hours-time closed">Fermé</span>
                </div>
              </div>

              <div>
                <div className="info-block-title">Nous suivre</div>
                <div style={{ display:'flex', gap:'10px' }}>
                  <a href="#" className="footer-social" aria-label="Instagram"><Instagram size={15} /></a>
                  <a href="#" className="footer-social" aria-label="Facebook"><Facebook size={15} /></a>
                  <a href="#" className="footer-social" aria-label="Google"><Chrome size={15} /></a>
                </div>
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  )
}
