import { useTone } from './tone.js'

// Pill for skills, tech stack and work areas.
export default function Tag({ children }) {
  const dark = useTone() === 'dark'
  return (
    <span
      className={`inline-block rounded-full px-3 py-1 text-[13px] leading-snug ${
        dark ? 'bg-white/10 text-on-dark' : 'bg-chip text-ink-soft'
      }`}
    >
      {children}
    </span>
  )
}
