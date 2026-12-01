// Small label for skills, tech stack and industries.
export default function Tag({ children }) {
  return (
    <span className="inline-block rounded-full border border-line px-3 py-1 text-xs text-taupe">
      {children}
    </span>
  )
}
