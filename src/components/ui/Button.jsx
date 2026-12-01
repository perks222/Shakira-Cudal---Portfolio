import { Link } from 'react-router-dom'

const styles = {
  primary: 'bg-espresso text-sand hover:bg-clay',
  secondary: 'border border-espresso/25 text-espresso hover:border-clay hover:text-clay',
}

// Internal page: <Button to="/resume">. External link or file: <Button href="...">.
// Action: <Button onClick={...}>.
export default function Button({ to, href, onClick, variant = 'primary', className = '', children }) {
  const classes = `inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-medium transition-colors ${styles[variant]} ${className}`

  if (onClick) {
    return (
      <button type="button" onClick={onClick} className={`cursor-pointer ${classes}`}>
        {children}
      </button>
    )
  }

  if (to) {
    return (
      <Link to={to} className={classes}>
        {children}
      </Link>
    )
  }

  return (
    <a href={href} target="_blank" rel="noreferrer" className={classes}>
      {children}
    </a>
  )
}
