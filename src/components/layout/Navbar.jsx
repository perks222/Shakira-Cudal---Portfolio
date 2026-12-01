import { NavLink } from 'react-router-dom'
import { navLinks } from '../../routes.js'

// Temporary nav so every page is reachable. Styled in the UI step.
export default function Navbar() {
  return (
    <header className="border-b border-line">
      <nav className="mx-auto flex max-w-5xl flex-wrap gap-4 px-6 py-4">
        {navLinks.map((link) => (
          <NavLink key={link.to} to={link.to} end className={({ isActive }) => (isActive ? 'text-clay' : '')}>
            {link.label}
          </NavLink>
        ))}
      </nav>
    </header>
  )
}
