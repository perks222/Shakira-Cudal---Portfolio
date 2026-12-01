import useReveal from './useReveal.js'
import { useTone } from './tone.js'

// Card shell: card fill, 1px border, 20px radius, 24px padding.
// Use `padded={false}` when the card starts with an image area.
export default function Card({ as: Tag = 'div', padded = true, className = '', children, ...rest }) {
  const ref = useReveal()
  const dark = useTone() === 'dark'

  return (
    <Tag
      ref={ref}
      className={`reveal overflow-hidden rounded-[20px] border ${
        dark ? 'border-white/10 bg-dark-card' : 'border-line bg-card'
      } ${padded ? 'p-6' : ''} ${className}`}
      {...rest}
    >
      {children}
    </Tag>
  )
}
