import { Link } from 'react-router-dom'

const base =
  'inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-[15px] font-medium transition-all duration-200 ease-out hover:-translate-y-0.5'

const styles = {
  primary: 'bg-accent text-white hover:bg-accent-dark',
  secondary: 'border border-ink text-ink hover:bg-ink hover:text-paper',
  ink: 'bg-ink text-paper hover:bg-black',
  light: 'bg-paper text-ink hover:bg-white',
  'outline-light': 'border border-white/30 text-paper hover:border-accent-light hover:text-accent-light',
}

// Internal page: <Button to="/resume">. External link or file: <Button href="...">.
// Action: <Button onClick={...}>. File download: <Button href="/file.pdf" download="name.pdf">.
export default function Button({ to, href, download, onClick, variant = 'primary', external = true, className = '', children }) {
  const classes = `${base} ${styles[variant]} ${className}`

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
    <a
      href={href}
      {...(download ? { download } : external && { target: '_blank', rel: 'noreferrer' })}
      className={classes}
    >
      {children}
    </a>
  )
}
