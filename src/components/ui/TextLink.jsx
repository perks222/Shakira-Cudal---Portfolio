// Inline link with a quiet underline that turns clay on hover.
export default function TextLink({ href, className = '', children }) {
  const external = href.startsWith('http')
  return (
    <a
      href={href}
      {...(external && { target: '_blank', rel: 'noreferrer' })}
      className={`underline decoration-line decoration-1 underline-offset-4 transition-colors hover:text-clay hover:decoration-clay ${className}`}
    >
      {children}
    </a>
  )
}
