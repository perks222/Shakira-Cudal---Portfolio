import { Link } from 'react-router-dom'
import { profile } from '../data/profile.js'
import { internship, clients } from '../data/internship.js'
import { projects } from '../data/projects.js'
import Container from '../components/ui/Container.jsx'
import Section from '../components/ui/Section.jsx'
import Button from '../components/ui/Button.jsx'
import Card from '../components/ui/Card.jsx'
import Label from '../components/ui/Label.jsx'
import Reveal from '../components/ui/Reveal.jsx'
import StarIcon from '../components/ui/StarIcon.jsx'

const portfolioIndex = [
  {
    to: '/resume',
    title: 'Electronic Resume',
    text: 'Education, experience and skills, with a printable version.',
  },
  {
    to: '/internship',
    title: 'Internship Learning',
    text: 'QA and CMS work for client websites at Designblue, with sample reports.',
  },
  {
    to: '/academic-work',
    title: 'Exemplary Academic Work',
    text: 'Individual and group projects built during college.',
  },
  {
    to: '/reflections',
    title: 'Reflections on College Life',
    text: 'Lessons learned, career goals and next steps.',
  },
  {
    to: '/experiential',
    title: 'Experiential Learning',
    text: 'Organization work and learning outside the classroom.',
  },
]

function HeroPhoto() {
  return (
    <div className="relative mx-auto w-full max-w-[420px] pb-8 lg:mx-0 lg:ml-auto">
      <div aria-hidden className="absolute inset-0 bottom-8 translate-x-3 translate-y-3 rounded-[28px] bg-accent sm:translate-x-5 sm:translate-y-5" />
      <div className="relative aspect-[4/5] overflow-hidden rounded-[28px] border border-line bg-paper-alt">
        {profile.photo ? (
          <img src={profile.photo} alt={profile.name} className="h-full w-full object-cover" />
        ) : (
          // PLACEHOLDER: set `photo` in src/data/profile.js to show your picture here.
          <div className="m-4 flex h-[calc(100%-2rem)] flex-col items-center justify-center gap-3 rounded-[20px] border-2 border-dashed border-line p-6 text-center">
            <StarIcon className="h-6 w-6 text-accent" />
            <p className="label-mono">Photo placeholder</p>
            <p className="max-w-[14rem] text-sm text-muted">
              Add your photo to public/images/ and set <code>photo</code> in src/data/profile.js
            </p>
          </div>
        )}
      </div>

      <div className="absolute bottom-0 -left-2 max-w-[17rem] rounded-[20px] border border-line bg-card p-4 shadow-[0_12px_32px_-12px_rgba(26,26,26,0.25)] sm:-left-6">
        <p className="label-mono">Most recently</p>
        <p className="mt-1.5 text-[15px] leading-snug font-medium text-ink">{internship.role}</p>
        <p className="mt-0.5 text-sm text-muted">{internship.company}</p>
      </div>
    </div>
  )
}

function ArrowLink({ to, children }) {
  return (
    <Link to={to} className="group inline-flex items-center gap-2 text-[15px] transition-colors duration-200">
      {children}
      <span aria-hidden className="transition-transform duration-200 group-hover:translate-x-1">
        →
      </span>
    </Link>
  )
}

export default function Home() {
  const [firstName, lastName] = profile.shortName.split(' ')

  return (
    <>
      <header className="bg-paper py-16 sm:py-[88px]">
        <Container className="grid items-center gap-16 lg:grid-cols-[1.15fr_0.85fr]">
          <Reveal>
            <p className="inline-flex items-center gap-2 rounded-full border border-line px-3.5 py-1.5 text-[13px] text-ink-soft">
              <span aria-hidden className="h-1.5 w-1.5 rounded-full bg-accent" />
              Information Systems · Quality Assurance
            </p>
            <h1 className="mt-7 text-[clamp(56px,8vw,104px)] leading-[0.98]">
              {firstName}
              <br />
              <em className="text-accent italic">{lastName}.</em>
            </h1>
            <p className="mt-7 max-w-[34rem] text-[19px] leading-relaxed text-ink-soft">
              I explore the intersection of systems, development and software quality, turning requirements into
              digital experiences that are functional, reliable and thoughtfully built.
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <Button to="/resume">View resume</Button>
              <Button to="/internship" variant="secondary">
                Internship work
              </Button>
            </div>
            <dl className="mt-10 text-sm">
              <dt className="label-mono">Studying</dt>
              <dd className="mt-1.5 text-ink-soft">BS Information Systems, De La Salle-College of Saint Benilde</dd>
            </dl>
          </Reveal>

          <Reveal>
            <HeroPhoto />
          </Reveal>
        </Container>
      </header>

      <Section tone="dark" label={internship.company} title="Internship" meta={internship.period}>
        <Reveal>
          <p className="max-w-2xl text-[17px] leading-relaxed">
            Manual front-end, CMS, cross-device and performance testing for client websites across healthcare,
            finance, real estate, retail, energy and aviation.
          </p>
        </Reveal>
        <Reveal>
          <p className="mt-10 text-[15px] text-paper">
            Client websites I tested during my internship:
          </p>
        </Reveal>
        <ul className="card-grid card-grid-wide mt-5">
          {clients.map((client) => (
            <Card as="li" key={client.name} padded={false} className="flex items-center gap-5 p-4">
              <div className="flex h-16 w-28 shrink-0 items-center justify-center rounded-[14px] bg-card px-3">
                {client.logo && (
                  <img
                    src={client.logo}
                    alt={`${client.name} logo`}
                    loading="lazy"
                    className={`w-auto object-contain ${client.logoShape === 'square' ? 'h-12' : 'max-h-8 max-w-full'}`}
                  />
                )}
              </div>
              <div className="min-w-0">
                <p className="font-serif text-[19px] leading-tight text-paper">{client.name}</p>
                <Label className="mt-2">{client.industry}</Label>
              </div>
            </Card>
          ))}
        </ul>
        <div className="mt-10 text-accent-light hover:text-paper">
          <ArrowLink to="/internship">Tasks, outputs and QA reports</ArrowLink>
        </div>
      </Section>

      <Section tone="alt" label="Academic work" title="Selected projects" meta="2026">
        <div className="card-grid">
          {projects.map((project) => (
            <Card as={Link} key={project.title} to="/academic-work" padded={false} className="group flex flex-col">
              {project.image ? (
                <img
                  src={project.image}
                  alt={`${project.title} home screen`}
                  loading="lazy"
                  className="aspect-[16/10] w-full border-b border-line object-cover object-top"
                />
              ) : (
                <div className="flex aspect-[16/10] items-end border-b border-line bg-chip p-6">
                  <p className="font-serif text-3xl text-ink/80 italic">{project.title}</p>
                </div>
              )}
              <div className="flex flex-1 items-end justify-between gap-4 p-6">
                <div>
                  <p className="font-serif text-2xl text-ink transition-colors group-hover:text-accent">{project.title}</p>
                  <p className="mt-1 text-sm text-muted">
                    {project.subtitle} · {project.type}
                  </p>
                </div>
                <span aria-hidden className="text-muted transition-transform group-hover:translate-x-1 group-hover:text-accent">
                  →
                </span>
              </div>
            </Card>
          ))}
        </div>
      </Section>

      <Section title="In this portfolio" italic="portfolio">
        <ol className="grid gap-3 sm:grid-cols-2">
          {portfolioIndex.map((item, index) => (
            <li key={item.to} className="flex">
              <Card
                as={Link}
                to={item.to}
                padded={false}
                className="group flex w-full items-center gap-5 px-5 py-4 transition-colors hover:border-accent"
              >
                <Label className="shrink-0 tabular-nums">{String(index + 1).padStart(2, '0')}</Label>
                <span className="min-w-0 flex-1">
                  <span className="block font-serif text-[19px] leading-tight text-ink transition-colors group-hover:text-accent">
                    {item.title}
                  </span>
                  <span className="mt-1 block text-sm text-muted">{item.text}</span>
                </span>
                <span aria-hidden className="shrink-0 text-muted transition-transform group-hover:translate-x-1 group-hover:text-accent">
                  →
                </span>
              </Card>
            </li>
          ))}
        </ol>
      </Section>
    </>
  )
}
