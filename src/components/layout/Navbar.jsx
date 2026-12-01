import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { navLinks } from '../../routes.js'
import { profile } from '../../data/profile.js'
import Container from '../ui/Container.jsx'

const pageLinks = navLinks.filter((link) => link.to !== '/' && link.to !== '/contact')

const linkClass = ({ isActive }) =>
  `transition-colors hover:text-espresso ${
    isActive ? 'text-espresso underline decoration-clay decoration-2 underline-offset-8' : 'text-taupe'
  }`

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const close = () => setOpen(false)

  return (
    <header className="sticky top-0 print:hidden z-40 border-b border-line bg-sand/90 backdrop-blur">
      <Container className="flex h-16 items-center justify-between">
        <Link to="/" onClick={close} className="font-serif text-xl tracking-tight">
          {profile.shortName}
        </Link>

        <nav aria-label="Main" className="hidden items-center gap-7 text-sm lg:flex">
          {pageLinks.map((link) => (
            <NavLink key={link.to} to={link.to} className={linkClass}>
              {link.label}
            </NavLink>
          ))}
          <NavLink
            to="/contact"
            className={({ isActive }) =>
              `rounded-full px-4 py-1.5 transition-colors ${
                isActive ? 'bg-clay text-sand' : 'bg-espresso text-sand hover:bg-clay'
              }`
            }
          >
            Contact
          </NavLink>
        </nav>

        <button
          type="button"
          className="text-sm lg:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen((value) => !value)}
        >
          {open ? 'Close' : 'Menu'}
        </button>
      </Container>

      {open && (
        <nav id="mobile-menu" aria-label="Main" className="border-t border-line lg:hidden">
          <Container className="flex flex-col py-4">
            {navLinks.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end
                onClick={close}
                className={({ isActive }) =>
                  `border-b border-line/60 py-3 font-serif text-2xl last:border-0 ${isActive ? 'text-clay' : ''}`
                }
              >
                {link.label}
              </NavLink>
            ))}
          </Container>
        </nav>
      )}
    </header>
  )
}
