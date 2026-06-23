import { useReveal } from '../hooks/useReveal'

const stats = [
  { value: '12', suffix: ' ans', label: "d'expérience" },
  { value: '2 000', suffix: '+', label: 'clientes fidèles' },
  { value: '15 000', suffix: '+', label: 'soins réalisés' },
  { value: '4.9', suffix: '/5', label: 'note moyenne' },
]

export default function Stats() {
  useReveal()
  return (
    <section className="stats-section" aria-label="Chiffres clés">
      <div className="container">
        <div className="stats-grid">
          {stats.map((s, i) => (
            <div key={i} className={`stat-item reveal ${i > 0 ? `reveal-delay-${i}` : ''}`}>
              <div className="stat-value">
                {s.value}<span className="stat-suffix">{s.suffix}</span>
              </div>
              <div className="stat-label">{s.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
