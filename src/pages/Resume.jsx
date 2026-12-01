import { profile } from '../data/profile.js'
import { summary, education, experience, skills } from '../data/resume.js'
import { projects } from '../data/projects.js'
import Container from '../components/ui/Container.jsx'
import Section from '../components/ui/Section.jsx'
import Button from '../components/ui/Button.jsx'
import TextLink from '../components/ui/TextLink.jsx'

// One resume entry: title + date on the first line, organization below, then bullets.
function Entry({ title, meta, org, children }) {
  return (
    <article className="break-inside-avoid border-b border-line pb-8 last:border-0 last:pb-0 print:pb-3">
      <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
        <h3 className="text-xl print:text-base">{title}</h3>
        {meta && <p className="text-sm text-taupe tabular-nums">{meta}</p>}
      </div>
      {org && <p className="mt-1 text-sm text-taupe">{org}</p>}
      {children}
    </article>
  )
}

function Points({ items }) {
  return (
    <ul className="mt-4 space-y-2.5 print:mt-2 print:space-y-1">
      {items.map((item) => (
        <li key={item} className="relative pl-5 leading-relaxed before:absolute before:left-0 before:text-clay before:content-['–']">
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
      <header className="pt-16 pb-12 sm:pt-24 sm:pb-16 print:pt-0 print:pb-4">
        <Container>
          <p className="mb-5 text-sm text-taupe print:hidden">Electronic Resume</p>
          <h1 className="text-4xl leading-[1.1] sm:text-6xl print:text-3xl">{profile.name}</h1>
          <ul className="mt-5 flex flex-wrap gap-x-6 gap-y-2 text-sm text-taupe print:mt-2">
            <li>{profile.phone}</li>
            <li>
              <TextLink href={`mailto:${profile.email}`}>{profile.email}</TextLink>
            </li>
            <li>
              <TextLink href={profile.linkedin}>{linkedinLabel}</TextLink>
            </li>
          </ul>
          <div className="mt-8 flex flex-wrap gap-3 print:hidden">
            <Button href={profile.resumeUrl}>Open PDF version</Button>
            <Button variant="secondary" onClick={() => window.print()}>
              Print / Save as PDF
            </Button>
          </div>
        </Container>
      </header>

      <Section title="Summary">
        <p className="max-w-2xl text-lg leading-relaxed print:text-base">{summary}</p>
      </Section>

      <Section title="Experience">
        <div className="space-y-8 print:space-y-3">
          {experience.map((job) => (
            <Entry key={job.title} title={job.title} meta={job.period} org={job.org}>
              <Points items={job.points} />
            </Entry>
          ))}
        </div>
      </Section>

      <Section title="Education">
        <div className="space-y-8 print:space-y-3">
          {education.map((item) => (
            <Entry key={item.program} title={item.program} meta={item.period} org={`${item.school} · ${item.location}`}>
              <p className="mt-2 text-sm italic">{item.note}</p>
            </Entry>
          ))}
        </div>
      </Section>

      <Section title="Projects">
        <div className="space-y-8 print:space-y-3">
          {projects.map((project) => (
            <Entry
              key={project.title}
              title={`${project.title}: ${project.subtitle}`}
              meta={project.year}
              org={project.stack.join(' · ')}
            >
              <Points items={project.points} />
            </Entry>
          ))}
        </div>
      </Section>

      <Section title="Technical skills">
        <dl className="space-y-6 print:space-y-2">
          {skills.map((group) => (
            <div key={group.group} className="break-inside-avoid">
              <dt className="text-sm font-medium">{group.group}</dt>
              <dd className="mt-1 leading-relaxed text-taupe print:text-espresso">{group.items.join(', ')}</dd>
            </div>
          ))}
        </dl>
      </Section>
    </>
  )
}
