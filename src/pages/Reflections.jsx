import { title, intro, chapters, growth, goals, commitment, nextSteps, closing } from '../data/reflections.js'
import PageHeader from '../components/ui/PageHeader.jsx'
import Section from '../components/ui/Section.jsx'
import Card from '../components/ui/Card.jsx'
import Label from '../components/ui/Label.jsx'
import Reveal from '../components/ui/Reveal.jsx'
import StarIcon from '../components/ui/StarIcon.jsx'

export default function Reflections() {
  return (
    <>
      <PageHeader label="Reflections on College Life" title={title} italic="at a time" intro={intro} />

      <Section tone="alt" title="Lessons learned">
        <div className="grid gap-5 md:grid-cols-2">
          {chapters.map((chapter) => (
            <Card as="article" key={chapter.title} className="sm:p-8">
              <Label>{chapter.label}</Label>
              <h3 className="mt-4 text-[28px] leading-tight">{chapter.title}</h3>
              <div className="mt-5 space-y-4 text-[16px] leading-relaxed">
                {chapter.paragraphs.map((text, i) => (
                  <p key={i}>{text}</p>
                ))}
              </div>
            </Card>
          ))}
        </div>
      </Section>

      <Section title="Personal growth" italic="growth" meta="When I started college, and now">
        <ul className="card-grid">
          {growth.map((row) => (
            <Card as="li" key={row.then} className="flex flex-col">
              <Label className="text-muted">Then</Label>
              <p className="mt-2 text-muted">{row.then}</p>
              <div className="my-5 h-px bg-line" aria-hidden />
              <Label>Now</Label>
              <p className="mt-2 font-serif text-[22px] leading-snug text-ink">{row.now}</p>
            </Card>
          ))}
        </ul>
      </Section>

      <Section tone="alt" title="Career goals">
        <div className="card-grid">
          {[goals.shortTerm, goals.longTerm].map((goal) => (
            <Card key={goal.label} className="sm:p-8">
              <Label>{goal.label}</Label>
              <h3 className="mt-4 text-[28px] leading-tight">{goal.title}</h3>
              <p className="mt-4 leading-relaxed">{goal.text}</p>
            </Card>
          ))}
        </div>
      </Section>

      <Section>
        <Reveal className="rounded-[24px] bg-accent p-8 text-white sm:p-12 lg:p-16">
          <div className="flex items-center gap-3">
            <StarIcon className="h-5 w-5 text-white" />
            <p className="label-mono text-white/80">Commitment statement</p>
          </div>
          <blockquote className="mt-8 max-w-4xl font-serif text-[24px] leading-snug tracking-[-0.01em] italic sm:text-[28px]">
            “{commitment}”
          </blockquote>
        </Reveal>
      </Section>

      <Section tone="alt" title="Next steps">
        <ol className="card-grid">
          {nextSteps.map((step, index) => (
            <Card as="li" key={step.title} className="flex flex-col">
              <Label className="tabular-nums">{String(index + 1).padStart(2, '0')}</Label>
              <h3 className="mt-5 font-sans text-[17px] leading-snug font-medium">{step.title}</h3>
              <p className="mt-2 leading-relaxed text-muted">{step.text}</p>
            </Card>
          ))}
        </ol>
      </Section>

      <Section>
        <Reveal>
          <p className="mx-auto max-w-3xl text-center font-serif text-[26px] leading-snug text-balance text-ink italic sm:text-[32px]">
            {closing}
          </p>
        </Reveal>
      </Section>
    </>
  )
}
