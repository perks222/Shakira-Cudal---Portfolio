import { projects } from '../data/projects.js'
import PageHeader from '../components/ui/PageHeader.jsx'
import Section from '../components/ui/Section.jsx'
import Card from '../components/ui/Card.jsx'
import Label from '../components/ui/Label.jsx'
import Tag from '../components/ui/Tag.jsx'
import Button from '../components/ui/Button.jsx'
import StarIcon from '../components/ui/StarIcon.jsx'

// Screenshot, or a clearly marked placeholder when the project has no image yet.
function Preview({ project, className = '' }) {
  if (project.image) {
    return (
      <img
        src={project.image}
        alt={`${project.title} home screen`}
        loading="lazy"
        className={`w-full object-cover object-left-top ${className}`}
      />
    )
  }

  return (
    // PLACEHOLDER: set `image` for this project in src/data/projects.js.
    <div className={`flex flex-col items-center justify-center gap-3 bg-chip p-8 text-center ${className}`}>
      <StarIcon className="h-6 w-6 text-accent" />
      <p className="label-mono">Screenshot placeholder</p>
      <p className="max-w-xs text-sm text-muted">
        Add a {project.title} screenshot to public/images/projects/ and set <code>image</code> in src/data/projects.js
      </p>
    </div>
  )
}

function ProjectLink({ project }) {
  return project.live ? (
    <Button href={project.live}>Visit website ↗</Button>
  ) : (
    project.repo && <Button href={project.repo}>View code on GitHub ↗</Button>
  )
}

function Points({ items }) {
  return (
    <ul className="space-y-3">
      {items.map((point) => (
        <li
          key={point}
          className="relative pl-5 leading-relaxed before:absolute before:left-0 before:text-accent before:content-['–']"
        >
          {point}
        </li>
      ))}
    </ul>
  )
}

function Meta({ project, number }) {
  return (
    <Label className="tabular-nums">
      {String(number).padStart(2, '0')} · {project.type} · {project.year}
    </Label>
  )
}

function FeaturedProject({ project }) {
  return (
    <Card as="article" padded={false} className="grid md:grid-cols-[minmax(0,3fr)_minmax(0,2fr)]">
      <Preview project={project} className="aspect-[16/10] border-b border-line md:aspect-auto md:h-full md:min-h-[420px] md:border-r md:border-b-0" />
      <div className="flex flex-col p-6 sm:p-8">
        <div className="flex flex-wrap items-center gap-3">
          <span className="rounded-full bg-accent px-3 py-1 text-[12px] font-medium text-white">Featured</span>
          <Meta project={project} number={1} />
        </div>
        <h2 className="mt-5 text-[36px] leading-[1.05]">{project.title}</h2>
        <p className="mt-2 text-[17px] text-muted">{project.subtitle}</p>
        <div className="mt-6">
          <Points items={project.points} />
        </div>
        <div className="mt-6 flex flex-wrap gap-2">
          {project.stack.map((tech) => (
            <Tag key={tech}>{tech}</Tag>
          ))}
        </div>
        <div className="mt-8">
          <ProjectLink project={project} />
        </div>
      </div>
    </Card>
  )
}

function ProjectCard({ project, number }) {
  return (
    <Card as="article" padded={false} className="flex flex-col">
      <Preview project={project} className="aspect-[16/10] border-b border-line" />
      <div className="flex flex-1 flex-col p-6">
        <Meta project={project} number={number} />
        <h2 className="mt-4 text-[28px] leading-tight">{project.title}</h2>
        <p className="mt-1 text-muted">{project.subtitle}</p>
        <div className="mt-5 flex-1">
          <Points items={project.points} />
        </div>
        <div className="mt-6 flex flex-wrap gap-2">
          {project.stack.map((tech) => (
            <Tag key={tech}>{tech}</Tag>
          ))}
        </div>
        <div className="mt-8">
          <ProjectLink project={project} />
        </div>
      </div>
    </Card>
  )
}

export default function AcademicWork() {
  const [featured, ...rest] = projects

  return (
    <>
      <PageHeader
        label="Exemplary Academic Work"
        title="Selected projects"
        intro="Web applications I built in college, on my own and with a team. Three of them ship with automated test suites, reflecting my focus on software quality."
      />
      <Section tone="alt">
        <FeaturedProject project={featured} />
        <div className="card-grid mt-5">
          {rest.map((project, index) => (
            <ProjectCard key={project.title} project={project} number={index + 2} />
          ))}
        </div>
      </Section>
    </>
  )
}
