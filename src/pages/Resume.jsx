import { profile } from '../data/profile.js'
import { summary, education, experience, skills } from '../data/resume.js'
import { projects } from '../data/projects.js'
import Container from '../components/ui/Container.jsx'
import Section from '../components/ui/Section.jsx'
import Button from '../components/ui/Button.jsx'
import Card from '../components/ui/Card.jsx'
import Label from '../components/ui/Label.jsx'
import Tag from '../components/ui/Tag.jsx'
import TextLink from '../components/ui/TextLink.jsx'
import Reveal from '../components/ui/Reveal.jsx'
import Emphasis from '../components/ui/Emphasis.jsx'
import { useTone } from '../components/ui/tone.js'

// One resume entry card: title + date, organization, then bullets.
function Entry({ title, meta, org, orgSize = 'text-sm', logo, eyebrow, children }) {
  const dark = useTone() === 'dark'
  return (
    <Card as="article" className="break-inside-avoid print:border-0 print:p-0">
      {logo && <img src={logo} alt="" aria-hidden="true" className="mb-4 h-14 w-14 object-contain print:hidden" />}
      {eyebrow && <p className="mb-1.5 text-sm font-medium text-muted">{eyebrow}</p>}
      <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
        <h3 className={`text-[22px] leading-snug print:text-base ${dark ? 'text-paper' : ''}`}>{title}</h3>
        {meta && <Label className="tabular-nums">{meta}</Label>}
      </div>
      {org && <p className={`mt-1 ${orgSize} ${dark ? 'text-on-dark' : 'text-muted'}`}>{org}</p>}
      {children}
    </Card>
  )
}

function Points({ items }) {
  const dark = useTone() === 'dark'
  return (
    <ul className="mt-4 space-y-2.5 print:mt-2 print:space-y-1">
      {items.map((item) => (
        <li
          key={item}
          className={`relative pl-5 leading-relaxed before:absolute before:left-0 before:content-['–'] ${
            dark ? 'before:text-accent-light' : 'before:text-accent'
          }`}
        >
          {item}
        </li>
      ))}
    </ul>
  )
}

export default function Resume() {
  const linkedinLabel = profile.linkedin.replace('https://www.', '').replace(/\/$/, '')

  return (
    <>
      <header className="bg-paper pt-16 pb-14 sm:pt-24 sm:pb-[72px] print:pt-0 print:pb-4">
        <Container>
          <Reveal>
            <p className="label-mono mb-5 print:hidden">Electronic Resume</p>
            <h1 className="text-[44px] leading-[1.02] sm:text-[64px] print:text-3xl">
              <Emphasis text={profile.name} />
            </h1>
            <ul className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-[15px] text-muted print:mt-2">
              <li>{profile.phone}</li>
              <li>
                <TextLink href={`mailto:${profile.email}`}>{profile.email}</TextLink>
              </li>
              <li>
                <TextLink href={profile.linkedin}>{linkedinLabel}</TextLink>
              </li>
            </ul>
            <div className="mt-8 flex flex-wrap gap-3 print:hidden">
              <Button href={profile.resumeUrl}>Open PDF version ↗</Button>
            </div>
          </Reveal>
        </Container>
      </header>

      <Section tone="alt" title="Summary">
        <Reveal>
          <p className="max-w-3xl text-base leading-relaxed text-ink-soft">{summary}</p>
        </Reveal>
      </Section>

      <Section tone="dark" title="Experience">
        <div className="grid gap-5 print:gap-3">
          {experience.map((job) => (
            <Entry key={job.title} title={job.title} meta={job.period} org={job.org}>
              <Points items={job.points} />
            </Entry>
          ))}
        </div>
      </Section>

      <Section title="Education">
        <div className="card-grid print:gap-3">
          {education.map((item) => (
            <Entry
              key={item.program}
              title={item.program}
              meta={item.period}
              org={`${item.school} · ${item.location}`}
              logo={item.logo}
              eyebrow={item.level}
            >
              <p className="mt-3 text-sm text-ink-soft italic">{item.note}</p>
            </Entry>
          ))}
        </div>
      </Section>

      <Section tone="alt" title="Projects">
        <div className="grid gap-5 md:grid-cols-2 print:gap-3">
          {projects.map((project) => (
            <Entry
              key={project.title}
              title={
                <>
                  <span className="block text-accent">{project.title}</span>
                  <span className="mt-1 block font-sans text-[15px] leading-snug tracking-normal text-ink-soft">
                    {project.subtitle}
                  </span>
                </>
              }
              meta={project.year}
              org={project.stack.join(' · ')}
              orgSize="mt-2 text-[12px] tracking-wide"
            >
              <Points items={project.points} />
            </Entry>
          ))}
        </div>
      </Section>

      <Section title="Technical skills">
        <dl className="grid gap-4 print:gap-2">
          {skills.map((group) => (
            <Card
              key={group.group}
              className="grid break-inside-avoid gap-4 sm:p-7 md:grid-cols-[14rem_1fr] md:items-center md:gap-10 print:border-0 print:p-0"
            >
              <dt>
                <Label>{group.group}</Label>
              </dt>
              <dd className="flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <Tag key={item}>{item}</Tag>
                ))}
              </dd>
            </Card>
          ))}
        </dl>
      </Section>
    </>
  )
}
