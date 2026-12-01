import Container from './Container.jsx'
import Emphasis from './Emphasis.jsx'
import Reveal from './Reveal.jsx'
import { ToneContext } from './tone.js'

const tones = {
  paper: 'bg-paper',
  alt: 'bg-paper-alt',
  dark: 'bg-ink text-on-dark',
}

// Section with the header pattern: mono label, Fraunces heading (one italic phrase),
// optional right-aligned meta. `tone` sets the background: paper, alt or dark.
export default function Section({ label, title, italic, meta, tone = 'paper', className = '', children }) {
  const dark = tone === 'dark'

  return (
    <ToneContext value={tone}>
      <section className={`${tones[tone]} py-16 sm:py-[88px] print:py-4 ${className}`}>
        <Container>
          {title && (
            <Reveal className="mb-10 flex flex-wrap items-end justify-between gap-x-8 gap-y-3 sm:mb-12 print:mb-3">
              <div>
                {label && <p className={`label-mono mb-3 ${dark ? 'text-accent-light' : ''}`}>{label}</p>}
                <h2 className={`text-[34px] leading-[1.1] sm:text-[44px] print:text-2xl ${dark ? 'text-paper' : ''}`}>
                  <Emphasis text={title} phrase={italic} />
                </h2>
              </div>
              {meta && <p className={`text-sm ${dark ? 'text-on-dark' : 'text-muted'}`}>{meta}</p>}
            </Reveal>
          )}
          {children}
        </Container>
      </section>
    </ToneContext>
  )
}
