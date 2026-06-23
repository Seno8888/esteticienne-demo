import { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'

const links = [
  { to: '/about',        label: 'À propos' },
  { to: '/services',    label: 'Soins' },
  { to: '/#testimonials', label: 'Avis' },
  { to: '/#gallery',    label: 'Galerie' },
  { to: '/contact',     label: 'Contact' },
]

function NavLink({ to, label, onClick }) {
  const isHash = to.includes('#')
  if (isHash) {
    const [path, hash] = to.split('#')
    const handleClick = (e) => {
      if (onClick) onClick()
      if (window.location.pathname === '/' || window.location.pathname === path) {
        e.preventDefault()
        document.getElementById(hash)?.scrollIntoView({ behavior: 'smooth' })
      }
    }
    return <a href={to} onClick={handleClick}>{label}</a>
  }
  return <Link to={to} onClick={onClick}>{label}</Link>
}

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false)
  const close = () => setMenuOpen(false)

  return (
    <>
      <header className="header">
        <div className="header-inner">

          <Link to="/" className="logo-flat" aria-label="Velours Noir — Accueil">
            Velours Noir
          </Link>

          <nav className="nav-links" role="navigation">
            {links.map((l) => (
              <NavLink key={l.to} to={l.to} label={l.label} />
            ))}
          </nav>

          <Link to="/contact" className="header-cta" aria-label="Réserver un soin">
            Prendre rendez-vous <ArrowUpRight size={14} />
          </Link>

          <button
            className={`hamburger ${menuOpen ? 'open' : ''}`}
            aria-label="Menu"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen(!menuOpen)}
          >
            <span /><span /><span />
          </button>

        </div>
      </header>

      <nav className={`mobile-nav ${menuOpen ? 'open' : ''}`} role="navigation">
        {links.map((l) => (
          <NavLink key={l.to} to={l.to} label={l.label} onClick={close} />
        ))}
        <Link to="/contact" className="btn-em" onClick={close} style={{ marginTop: '16px' }}>
          <span>Réserver maintenant</span>
        </Link>
      </nav>
    </>
  )
}
