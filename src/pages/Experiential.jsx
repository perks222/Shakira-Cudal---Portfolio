import { experiences } from '../data/experiential.js'
import PageHeader from '../components/ui/PageHeader.jsx'
import Section from '../components/ui/Section.jsx'
import Card from '../components/ui/Card.jsx'
import Label from '../components/ui/Label.jsx'
import Reveal from '../components/ui/Reveal.jsx'
import Button from '../components/ui/Button.jsx'

// Photos show uncropped at their own shape. `caption` is optional; `alt` describes the image.
function Photos({ photos }) {
  if (photos.length === 0) return null

  return (
    <div className={photos.length === 1 ? '' : 'grid gap-5 sm:grid-cols-2'}>
      {photos.map((photo) => (
        <Card as="figure" key={photo.src} padded={false}>
          <a href={photo.src} target="_blank" rel="noreferrer" className="block overflow-hidden">
            <img
              src={photo.src}
              alt={photo.alt ?? photo.caption ?? ''}
              width={photo.width}
              height={photo.height}
              loading="lazy"
              className="block h-auto w-full transition-transform duration-500 hover:scale-[1.02]"
            />
          </a>
          {photo.caption && <figcaption className="px-5 py-4 text-sm text-muted">{photo.caption}</figcaption>}
        </Card>
      ))}
    </div>
  )
}

function Experience({ item, number, tone }) {
  return (
    <Section tone={tone}>
      <div className="grid gap-10 lg:grid-cols-[1fr_1.5fr] lg:gap-14">
        <Reveal>
          <Label>
            {String(number).padStart(2, '0')} · {item.kind}
          </Label>
          <h2 className="mt-4 text-[34px] leading-[1.1] sm:text-[44px]">{item.name}</h2>
          <p className="mt-3 text-muted">{item.context}</p>
          {item.period && <p className="mt-1 text-sm text-muted">{item.period}</p>}
          {item.link && (
            <div className="mt-6">
              <Button href={item.link.url} variant="secondary">
                {item.link.label} ↗
              </Button>
            </div>
          )}
        </Reveal>

        <div className="space-y-5">
          <Photos photos={item.photos} />

          {item.description && (
            <Reveal>
              <p className="text-base leading-relaxed text-ink-soft">{item.description}</p>
            </Reveal>
          )}

          {item.roles.map((role) => (
            <Card as="article" key={role.title}>
              <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
                <h3 className="text-[24px] leading-snug">{role.title}</h3>
                <Label className="tabular-nums">{role.period}</Label>
              </div>
              <ul className="mt-4 space-y-2">
                {role.points.map((point) => (
                  <li
                    key={point}
                    className="relative pl-5 leading-relaxed before:absolute before:left-0 before:text-accent before:content-['–']"
                  >
                    {point}
                  </li>
                ))}
              </ul>
            </Card>
          ))}

          <Card className="border-accent/30 sm:p-8">
            <Label>What it taught me</Label>
            <p className="mt-4 font-serif text-[22px] leading-snug text-ink italic">{item.learned}</p>
          </Card>
        </div>
      </div>

    </Section>
  )
}

export default function Experiential() {
  return (
    <>
      <PageHeader
        label="Experiential Learning"
        title="Beyond the classroom"
        intro="Some of my most important lessons in college did not come from a course. They came from leading a student publication and from serving a community."
      />
      {experiences.map((item, index) => (
        <Experience key={item.id} item={item} number={index + 1} tone={index % 2 === 0 ? 'alt' : 'paper'} />
      ))}
    </>
  )
}
