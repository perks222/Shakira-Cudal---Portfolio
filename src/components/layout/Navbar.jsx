import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { navLinks } from '../../routes.js'
import { profile } from '../../data/profile.js'
import Container from '../ui/Container.jsx'
import StarIcon from '../ui/StarIcon.jsx'

const pageLinks = navLinks.filter((link) => link.to !== '/' && link.to !== '/contact')

const linkClass = ({ isActive }) =>
  `relative py-1 transition-colors duration-200 hover:text-accent ${
    isActive
      ? 'text-ink after:absolute after:inset-x-0 after:-bottom-0.5 after:h-px after:bg-accent'
      : 'text-ink-soft'
  }`

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const close = () => setOpen(false)

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-paper print:hidden">
      <Container className="flex h-16 items-center justify-between gap-6">
        <Link to="/" onClick={close} className="flex items-center gap-2.5 font-serif text-xl tracking-[-0.02em] text-ink">
          <StarIcon className="h-4 w-4 text-accent" />
          {profile.shortName}
        </Link>

        <nav aria-label="Main" className="hidden items-center gap-7 text-[14px] lg:flex">
          {pageLinks.map((link) => (
            <NavLink key={link.to} to={link.to} className={linkClass}>
              {link.label}
            </NavLink>
          ))}
          <NavLink
            to="/contact"
            className={({ isActive }) =>
              `rounded-full px-4 py-2 transition-all duration-200 hover:-translate-y-0.5 ${
                isActive ? 'bg-accent text-white' : 'bg-ink text-paper hover:bg-black'
              }`
            }
          >
            Contact
          </NavLink>
        </nav>

        <button
          type="button"
          className="rounded-full border border-line px-4 py-1.5 text-[14px] text-ink lg:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen((value) => !value)}
        >
          {open ? 'Close' : 'Menu'}
        </button>
      </Container>

      {open && (
        <nav id="mobile-menu" aria-label="Main" className="border-t border-line bg-paper lg:hidden">
          <Container className="flex flex-col py-4">
            {navLinks
              .filter((link) => link.to !== '/contact')
              .map((link) => (
                <NavLink
                  key={link.to}
                  to={link.to}
                  end
                  onClick={close}
                  className={({ isActive }) =>
                    `border-b border-line py-3 font-serif text-2xl transition-colors hover:text-accent ${
                      isActive ? 'text-accent' : 'text-ink'
                    }`
                  }
                >
                  {link.label}
                </NavLink>
              ))}
            <NavLink
              to="/contact"
              onClick={close}
              className="mt-5 self-start rounded-full bg-ink px-6 py-2.5 text-paper"
            >
              Contact
            </NavLink>
          </Container>
        </nav>
      )}
    </header>
  )
}
