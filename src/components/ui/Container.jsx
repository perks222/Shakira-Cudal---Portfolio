// Keeps content to a readable width with consistent side padding.
export default function Container({ className = '', children }) {
  return <div className={`mx-auto w-full max-w-5xl px-6 sm:px-8 print:max-w-none print:px-0 ${className}`}>{children}</div>
}
