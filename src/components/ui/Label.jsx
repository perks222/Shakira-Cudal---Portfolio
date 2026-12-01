import { useTone } from './tone.js'

// Mono uppercase label. Accent on light sections, accent-light on dark ones.
export default function Label({ as: Tag = 'p', className = '', children }) {
  const dark = useTone() === 'dark'
  return <Tag className={`label-mono ${dark ? 'text-accent-light' : ''} ${className}`}>{children}</Tag>
}
