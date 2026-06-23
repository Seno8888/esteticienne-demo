import { useReveal } from '../hooks/useReveal'

const testimonials = [
  {
    text: "Une expérience absolument exceptionnelle. Camille est une professionnelle hors pair, à l'écoute et aux petits soins. Mon soin visage m'a transformée — ma peau est rayonnante.",
    name: 'Sophie M.',
    meta: 'Cliente depuis 4 ans · Soin Signature',
    avatar: 'S',
  },
  {
    text: "Je viens chaque mois pour mon massage. L'ambiance est incroyable, les produits sentent divinement bon, et je repars à chaque fois complètement ressourcée.",
    name: 'Aurélie T.',
    meta: 'Cliente depuis 2 ans · Massage Enveloppant',
    avatar: 'A',
  },
  {
    text: "L'épilation la moins douloureuse que j'aie jamais connue. Camille utilise des produits exceptionnels et sa technique est irréprochable. Je recommande à toutes mes amies !",
    name: 'Marie-Claire D.',
    meta: 'Cliente depuis 3 ans · Épilation',
    avatar: 'M',
  },
  {
    text: "Un vrai cocon de bien-être. L'attention aux détails est remarquable — la musique, les senteurs, la chaleur de l'accueil. Je ressors à chaque fois plus belle et sereine.",
    name: 'Lucie B.',
    meta: 'Cliente depuis 1 an · Soin Éclat',
    avatar: 'L',
  },
  {
    text: "La manucure la plus soignée que j'ai eue. Le résultat est parfait, le vernis tient impeccablement. Une adresse à garder précieusement pour les moments de cocooning.",
    name: 'Nathalie P.',
    meta: 'Cliente depuis 6 mois · Manucure Prestige',
    avatar: 'N',
  },
]

// Dupliquer pour la boucle infinie
const track = [...testimonials, ...testimonials]

export default function Testimonials() {
  useReveal()

  return (
    <section id="testimonials" className="testimonials" aria-labelledby="testi-title">

      <div className="container">
        <div className="section-hdr">
          <h2 className="section-title reveal reveal-delay-1" id="testi-title">
            Elles ont <em>vécu</em><br />l'expérience
          </h2>
        </div>
      </div>

      {/* Carousel pleine largeur, en dehors du container */}
      <div className="testi-infinite-wrap">
        <div className="testi-infinite-track">
          {track.map((t, i) => (
            <div key={i} className="testi-card">
              <div className="testi-stars">★★★★★</div>
              <p className="testi-text">"{t.text}"</p>
              <div className="testi-author">
                <div className="testi-avatar">{t.avatar}</div>
                <div>
                  <div className="testi-name">{t.name}</div>
                  <div className="testi-meta">{t.meta}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

    </section>
  )
}
