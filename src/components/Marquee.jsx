import { Sparkles, Hand, Leaf, Droplets, Heart } from 'lucide-react'

const items = [
  { icon: <Sparkles size={14} />, label: 'Soins du visage', accent: false },
  { icon: <Hand size={14} />,     label: 'Massages relaxants', accent: true },
  { icon: <Sparkles size={14} />, label: 'Manucure & Pédicure', accent: false },
  { icon: <Leaf size={14} />,     label: 'Soins naturels', accent: true },
  { icon: <Droplets size={14} />, label: 'Épilation douce', accent: false },
  { icon: <Heart size={14} />,    label: 'Institut haut de gamme', accent: true },
]

// Dupliqué pour l'animation infinie sans coupure
const allItems = [...items, ...items]

export default function Marquee() {
  return (
    <div className="marquee-strip" aria-hidden="true">
      <div className="marquee-track">
        {allItems.map((item, i) => (
          <div key={i} className={`marquee-item ${item.accent ? 'accent' : ''}`}>
            {item.icon}
            {item.label}
          </div>
        ))}
      </div>
    </div>
  )
}
