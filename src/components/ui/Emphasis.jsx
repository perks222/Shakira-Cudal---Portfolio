// Renders `text` with one phrase in italic (the last word by default).
// Presentational only: the text itself is unchanged.
export default function Emphasis({ text, phrase, className = '' }) {
  const target = phrase ?? text.trim().split(' ').pop()
  const index = text.lastIndexOf(target)
  if (!target || index === -1) return text

  return (
    <>
      {text.slice(0, index)}
      <em className={`italic ${className}`}>{target}</em>
      {text.slice(index + target.length)}
    </>
  )
}
