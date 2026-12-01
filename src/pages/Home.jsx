import { Link } from 'react-router-dom'
import { profile } from '../data/profile.js'
import { internship, clients } from '../data/internship.js'
import { projects } from '../data/projects.js'
import Container from '../components/ui/Container.jsx'
import Section from '../components/ui/Section.jsx'
import Button from '../components/ui/Button.jsx'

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

function RowLink({ to, children }) {
  return (
    <Link
      to={to}
      className="group flex items-baseline justify-between gap-6 border-b border-line py-5 transition-colors hover:text-clay"
    >
      {children}
      <span aria-hidden className="text-taupe transition-transform group-hover:translate-x-1 group-hover:text-clay">
        →
      </span>
    </Link>
  )
}

export default function Home() {
  return (
    <>
      <header className="pt-20 pb-16 sm:pt-32 sm:pb-24">
        <Container>
          <p className="mb-6 text-sm text-taupe">Information Systems · Quality Assurance</p>
          <h1 className="text-6xl leading-none sm:text-8xl">
            {profile.shortName.split(' ')[0]}
            <br />
            <span className="italic">{profile.shortName.split(' ')[1]}.</span>
          </h1>
          <p className="mt-8 max-w-xl text-lg leading-relaxed text-taupe">
            I explore the intersection of systems, development and software quality, turning requirements into
            digital experiences that are functional, reliable and thoughtfully built.
          </p>
          <div className="mt-10 flex flex-wrap gap-3">
            <Button to="/resume">View resume</Button>
            <Button to="/internship" variant="secondary">
              Internship work
            </Button>
          </div>

          <dl className="mt-16 grid max-w-2xl gap-6 border-t border-line pt-6 text-sm sm:grid-cols-2">
            <div>
              <dt className="text-taupe">Studying</dt>
              <dd className="mt-1">BS Information Systems, De La Salle-College of Saint Benilde</dd>
            </div>
            <div>
              <dt className="text-taupe">Most recently</dt>
              <dd className="mt-1">
                {internship.role}, {internship.company}
              </dd>
            </div>
          </dl>
        </Container>
      </header>

      <Section title="Internship" aside={internship.period}>
        <p className="max-w-2xl leading-relaxed">
          Manual front-end, CMS, cross-device and performance testing for client websites across healthcare,
          finance, real estate, retail, energy and aviation.
        </p>
        <ul className="mt-8 grid gap-x-10 sm:grid-cols-2">
          {clients.map((client) => (
            <li key={client.name} className="flex items-baseline justify-between gap-4 border-b border-line py-3">
              <span>{client.name}</span>
              <span className="shrink-0 text-xs text-taupe">{client.industry}</span>
            </li>
          ))}
        </ul>
        <Link to="/internship" className="mt-8 inline-block text-sm text-clay hover:text-clay-dark">
          Tasks, outputs and QA reports →
        </Link>
      </Section>

      <Section title="Selected projects" aside="2026">
        <div>
          {projects.map((project) => (
            <RowLink key={project.title} to="/academic-work">
              <span>
                <span className="font-serif text-2xl">{project.title}</span>
                <span className="mt-1 block text-sm text-taupe">
                  {project.subtitle} · {project.type}
                </span>
              </span>
            </RowLink>
          ))}
        </div>
      </Section>

      <Section title="In this portfolio">
        <ol>
          {portfolioIndex.map((item, index) => (
            <li key={item.to}>
              <RowLink to={item.to}>
                <span className="flex gap-5">
                  <span className="w-6 shrink-0 pt-1 text-sm text-taupe tabular-nums">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <span>
                    <span className="text-lg">{item.title}</span>
                    <span className="mt-1 block text-sm text-taupe">{item.text}</span>
                  </span>
                </span>
              </RowLink>
            </li>
          ))}
        </ol>
      </Section>
    </>
  )
}
