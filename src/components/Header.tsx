import { ArrowRight, Menu, X } from 'lucide-react'
import { useEffect, useState } from 'react'
import { NavLink, useLocation } from 'react-router-dom'
import { Logo } from './Logo'

const links = [
  ['/', 'Home'],
  ['/about', 'About'],
  ['/services', 'Services'],
  ['/insights', 'Insights'],
  ['/contact', 'Contact'],
]

export function Header() {
  const [open, setOpen] = useState(false)
  const location = useLocation()

  useEffect(() => setOpen(false), [location.pathname])

  return (
    <header className="site-header">
      <div className="nav-shell">

        <div className="nav-brand">
          <Logo />
        </div>

        <button
          className="menu-button"
          onClick={() => setOpen((value) => !value)}
          aria-label="Toggle navigation"
          aria-expanded={open}
        >
          {open ? <X /> : <Menu />}
        </button>

        <nav
          className={open ? 'nav-links nav-links--open' : 'nav-links'}
          aria-label="Primary navigation"
        >
          {links.map(([path, label]) => (
            <NavLink
              key={path}
              to={path}
              className={({ isActive }) =>
                isActive ? 'nav-link active' : 'nav-link'
              }
            >
              {label}
            </NavLink>
          ))}

          <NavLink className="button button--primary nav-cta" to="/contact">
            Request a consultation <ArrowRight size={15} />
          </NavLink>
        </nav>

      </div>
    </header>
  )
}