import Container from './Container.jsx'
import Emphasis from './Emphasis.jsx'
import Reveal from './Reveal.jsx'

// Top of every inner page: mono label, large Fraunces title with one italic phrase, intro.
export default function PageHeader({ label, title, italic, intro, children }) {
  return (
    <header className="bg-paper pt-16 pb-14 sm:pt-24 sm:pb-[72px]">
      <Container>
        <Reveal>
          {label && <p className="label-mono mb-5">{label}</p>}
          <h1 className="max-w-4xl text-[44px] leading-[1.02] sm:text-[64px]">
            <Emphasis text={title} phrase={italic} />
          </h1>
          {intro && <p className="mt-6 max-w-2xl text-[19px] leading-relaxed text-ink-soft">{intro}</p>}
          {children && <div className="mt-8 flex flex-wrap gap-3">{children}</div>}
        </Reveal>
      </Container>
    </header>
  )
}
