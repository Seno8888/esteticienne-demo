import { useReveal } from '../hooks/useReveal'

const steps = [
  {
    num: '01',
    title: 'Prise de rendez-vous',
    desc: 'Réservez en ligne ou par téléphone. Nous confirmons votre créneau sous 24h.',
  },
  {
    num: '02',
    title: 'Accueil & diagnostic',
    desc: 'À votre arrivée, nous analysons votre peau et vos attentes pour adapter chaque soin.',
  },
  {
    num: '03',
    title: 'Votre soin sur-mesure',
    desc: 'Détente totale pendant que nos esthéticiennes prennent soin de vous avec des produits haut de gamme.',
  },
  {
    num: '04',
    title: 'Résultats & conseils',
    desc: 'Repartez rayonnante avec des conseils personnalisés pour prolonger les bienfaits chez vous.',
  },
]

export default function Deroulement() {
  useReveal()
  return (
    <section className="deroulement" aria-labelledby="derou-title">
      <div className="container">

        <div className="section-hdr">
          <h2 className="section-title reveal reveal-delay-1" id="derou-title">
            Votre séance <em>en 4 étapes</em>
          </h2>
          <p className="section-intro reveal reveal-delay-2">
            De la réservation à votre retour à la maison, on s'occupe de tout.
          </p>
        </div>

        <div className="steps-grid">
          {steps.map((s, i) => (
            <div key={i} className={`step-item reveal ${i > 0 ? `reveal-delay-${i}` : ''}`}>
              <span className="step-num">{s.num}</span>
              <h3 className="step-title">{s.title}</h3>
              <p className="step-desc">{s.desc}</p>
            </div>
          ))}
        </div>

      </div>
    </section>
  )
}
