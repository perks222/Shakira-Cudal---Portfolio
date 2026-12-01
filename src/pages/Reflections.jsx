import { title, intro, chapters, growth, goals, commitment, nextSteps, closing } from '../data/reflections.js'
import Container from '../components/ui/Container.jsx'
import PageHeader from '../components/ui/PageHeader.jsx'
import Section from '../components/ui/Section.jsx'

export default function Reflections() {
  return (
    <>
      <PageHeader label="Reflections on College Life" title={title} intro={intro} />

      <Container className="pb-4">
        <p className="text-sm text-taupe">Lessons learned</p>
      </Container>

      {chapters.map((chapter, index) => (
        <Section key={chapter.title} title={chapter.title} aside={chapter.label}>
          <div className="max-w-2xl space-y-5 text-lg leading-relaxed">
            {chapter.paragraphs.map((text, i) => (
              <p key={i} className={index === 0 && i === 0 ? 'first-letter:float-left first-letter:mr-2 first-letter:font-serif first-letter:text-6xl first-letter:leading-[0.85] first-letter:text-clay' : ''}>
                {text}
              </p>
            ))}
          </div>
        </Section>
      ))}

      <Section title="Personal growth" aside="When I started college, and now">
        <div className="max-w-2xl">
          <div className="hidden grid-cols-2 gap-8 pb-3 text-sm text-taupe sm:grid">
            <p>Then</p>
            <p>Now</p>
          </div>
          <ul>
            {growth.map((row) => (
              <li key={row.then} className="grid gap-1 border-t border-line py-4 sm:grid-cols-2 sm:gap-8">
                <p className="text-taupe">{row.then}</p>
                <p className="font-serif text-xl">{row.now}</p>
              </li>
            ))}
          </ul>
        </div>
      </Section>

      <Section title="Career goals">
        <div className="grid gap-10 sm:grid-cols-2">
          {[goals.shortTerm, goals.longTerm].map((goal) => (
            <div key={goal.label}>
              <p className="text-sm text-taupe">{goal.label}</p>
              <h3 className="mt-2 text-2xl">{goal.title}</h3>
              <p className="mt-3 leading-relaxed">{goal.text}</p>
            </div>
          ))}
        </div>
      </Section>

      <section className="border-t border-line bg-linen/60 py-16 sm:py-24">
        <Container>
          <p className="text-sm text-taupe">Commitment statement</p>
          <blockquote className="mt-6 max-w-3xl font-serif text-3xl leading-snug text-balance sm:text-4xl">
            “{commitment}”
          </blockquote>
        </Container>
      </section>

      <Section title="Next steps">
        <ol className="max-w-2xl">
          {nextSteps.map((step, index) => (
            <li key={step.title} className="grid grid-cols-[2.5rem_1fr] border-b border-line py-5 first:pt-0 last:border-0">
              <span className="pt-1 text-sm text-taupe tabular-nums">{String(index + 1).padStart(2, '0')}</span>
              <div>
                <h3 className="font-sans text-lg font-medium">{step.title}</h3>
                <p className="mt-1 leading-relaxed text-taupe">{step.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </Section>

      <section className="border-t border-line pt-16 sm:pt-24">
        <Container>
          <p className="mx-auto max-w-2xl text-center font-serif text-2xl leading-snug text-balance italic sm:text-3xl">
            {closing}
          </p>
        </Container>
      </section>
    </>
  )
}
