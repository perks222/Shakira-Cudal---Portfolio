// Inline link: ink text that turns accent on hover.
export default function TextLink({ href, className = '', children }) {
  const external = href.startsWith('http')
  return (
    <a
      href={href}
      {...(external && { target: '_blank', rel: 'noreferrer' })}
      className={`text-ink underline decoration-line underline-offset-4 transition-colors duration-200 hover:text-accent hover:decoration-accent ${className}`}
    >
      {children}
    </a>
  )
}
