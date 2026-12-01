import { projects } from '../data/projects.js'
import Container from '../components/ui/Container.jsx'
import PageHeader from '../components/ui/PageHeader.jsx'
import Tag from '../components/ui/Tag.jsx'
import Button from '../components/ui/Button.jsx'

// Screenshot in a quiet frame, or a simple title plate when there is no image yet.
function Preview({ project }) {
  if (project.image) {
    return (
      <div className="overflow-hidden rounded-xl border border-line bg-linen">
        <img
          src={project.image}
          alt={`${project.title} home screen`}
          loading="lazy"
          className="aspect-[16/9] w-full object-cover object-top"
        />
      </div>
    )
  }

  return (
    <div className="flex aspect-[2/1] items-end justify-between gap-6 rounded-xl border border-line bg-linen p-8 sm:aspect-[3/1] sm:p-10">
      <p className="font-serif text-4xl text-espresso/80 italic sm:text-5xl">{project.title}</p>
      <p className="hidden text-right text-sm text-taupe sm:block">{project.subtitle}</p>
    </div>
  )
}

function Project({ project, number }) {
  return (
    <article className="border-t border-line py-14 sm:py-20">
      <Container>
        <Preview project={project} />

        <div className="mt-10 grid gap-8 md:grid-cols-[1fr_1.4fr] md:gap-14">
          <div>
            <p className="text-sm text-taupe tabular-nums">
              {String(number).padStart(2, '0')} · {project.type} · {project.year}
            </p>
            <h2 className="mt-3 text-4xl">{project.title}</h2>
            <p className="mt-2 text-lg text-taupe">{project.subtitle}</p>

            <div className="mt-6 flex flex-wrap gap-2">
              {project.stack.map((tech) => (
                <Tag key={tech}>{tech}</Tag>
              ))}
            </div>

            <div className="mt-8 flex flex-wrap gap-3">
              {project.live && <Button href={project.live}>View live site ↗</Button>}
              {project.repo && (
                <Button href={project.repo} variant={project.live ? 'secondary' : 'primary'}>
                  View code on GitHub ↗
                </Button>
              )}
            </div>
          </div>

          <ul className="space-y-4">
            {project.points.map((point) => (
              <li
                key={point}
                className="relative pl-5 leading-relaxed before:absolute before:left-0 before:text-clay before:content-['–']"
              >
                {point}
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </article>
  )
}

export default function AcademicWork() {
  return (
    <>
      <PageHeader
        label="Exemplary Academic Work"
        title="Selected projects"
        intro="Web applications I built in college, on my own and with a team. Three of them ship with automated test suites, reflecting my focus on software quality."
      />
      {projects.map((project, index) => (
        <Project key={project.title} project={project} number={index + 1} />
      ))}
    </>
  )
}
