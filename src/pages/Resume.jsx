import { useState } from 'react'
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

// Page images of public/docs/cudal-resume.pdf. Re-render them when the PDF changes.
const resumePages = ['/images/resume/resume-page-1.jpg', '/images/resume/resume-page-2.jpg']

// One-page-at-a-time preview of the PDF, with arrows to switch pages.
// Clicking the page opens the full PDF.
function ResumePreview() {
  const [page, setPage] = useState(0)
  const last = resumePages.length - 1
  const arrow =
    'grid h-9 w-9 cursor-pointer place-items-center rounded-full border border-line bg-card text-base transition-colors hover:border-accent hover:text-accent disabled:pointer-events-none disabled:opacity-30'

  return (
    <figure className="rounded-[24px] border border-line bg-paper-alt p-4 sm:p-5 print:hidden">
      <a
        href={profile.resumeUrl}
        target="_blank"
        rel="noreferrer"
        className="group relative block overflow-hidden rounded-xl border border-line bg-white shadow-[0_12px_32px_-16px_rgba(0,0,0,0.25)]"
      >
        <img
          src={resumePages[page]}
          alt={`Resume page ${page + 1} of ${resumePages.length}. Opens the PDF.`}
          className="aspect-[8.5/11] w-full object-cover object-top"
        />
        <span className="absolute inset-x-0 bottom-0 bg-ink/80 py-2.5 text-center text-sm font-medium text-paper opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100">
          Open full PDF ↗
        </span>
      </a>
      <figcaption className="mt-4 flex items-center justify-between">
        <button type="button" className={arrow} onClick={() => setPage(page - 1)} disabled={page === 0} aria-label="Previous page">
          ←
        </button>
        <span className="label-mono tabular-nums" aria-live="polite">
          Page {page + 1} / {resumePages.length}
        </span>
        <button type="button" className={arrow} onClick={() => setPage(page + 1)} disabled={page === last} aria-label="Next page">
          →
        </button>
      </figcaption>
      {/* Preload the other pages so switching is instant. */}
      {resumePages.map((src) => (
        <link key={src} rel="preload" as="image" href={src} />
      ))}
    </figure>
  )
}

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
      <header className="bg-paper pt-16 pb-16 sm:pt-24 sm:pb-[88px] print:pt-0 print:pb-4">
        <Container>
          <div className="grid items-center gap-12 lg:grid-cols-[minmax(0,1fr)_400px] lg:gap-16 print:block">
            <Reveal>
              <p className="label-mono mb-5 print:hidden">Electronic Resume</p>
              <h1 className="text-[44px] leading-[1.02] sm:text-[64px] print:text-3xl">
                <Emphasis text={profile.name} />
              </h1>

              <dl className="mt-10 max-w-md border-t border-line text-[15px] print:mt-2 print:border-0">
                {[
                  ['Phone', profile.phone],
                  ['Email', <TextLink href={`mailto:${profile.email}`}>{profile.email}</TextLink>],
                  ['LinkedIn', <TextLink href={profile.linkedin}>{linkedinLabel}</TextLink>],
                ].map(([term, value]) => (
                  <div key={term} className="grid grid-cols-[6rem_1fr] items-baseline gap-4 border-b border-line py-3.5 print:border-0 print:py-0.5">
                    <dt className="label-mono">{term}</dt>
                    <dd className="min-w-0 break-words text-ink-soft">{value}</dd>
                  </div>
                ))}
              </dl>

              <div className="mt-8 flex flex-col items-start gap-3 print:hidden">
                <Button href={profile.resumeUrl}>Open PDF version ↗</Button>
                <Button href={profile.resumeUrl} download="Cudal-Princess-Shakira-Resume.pdf" variant="secondary">
                  Download resume (PDF) ↓
                </Button>
              </div>
            </Reveal>

            <Reveal className="mx-auto w-full max-w-[400px] lg:mx-0">
              <ResumePreview />
            </Reveal>
          </div>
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
