import { internship, workAreas, clients, qaReports } from '../data/internship.js'
import Container from '../components/ui/Container.jsx'
import PageHeader from '../components/ui/PageHeader.jsx'
import Section from '../components/ui/Section.jsx'
import Tag from '../components/ui/Tag.jsx'

const areaTitle = Object.fromEntries(workAreas.map((area) => [area.id, area.title]))

function ClientEntry({ client, number }) {
  const report = qaReports.find((item) => item.client === client.name)

  return (
    <article className="grid gap-4 border-b border-line py-8 first:pt-0 last:border-0 sm:grid-cols-[2.5rem_1fr]">
      <p className="pt-1.5 text-sm text-taupe tabular-nums">{String(number).padStart(2, '0')}</p>
      <div>
        <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
          <h3 className="text-2xl">{client.name}</h3>
          <p className="text-sm text-taupe">{client.industry}</p>
        </div>

        <ul className="mt-4 space-y-1.5">
          {client.tasks.map((task) => (
            <li key={task} className="relative pl-5 before:absolute before:left-0 before:text-clay before:content-['–']">
              {task}
            </li>
          ))}
        </ul>

        <div className="mt-5 flex flex-wrap items-center gap-2">
          {client.areas.map((id) => (
            <Tag key={id}>{areaTitle[id]}</Tag>
          ))}
          {report && (
            <a
              href={report.url}
              target="_blank"
              rel="noreferrer"
              className="ml-auto text-sm text-clay transition-colors hover:text-clay-dark"
            >
              Read the QA report ↗
            </a>
          )}
        </div>

        {client.screenshots.length > 0 && (
          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            {client.screenshots.map((shot) => (
              <figure key={shot.src}>
                <a href={shot.src} target="_blank" rel="noreferrer" className="block overflow-hidden rounded-lg border border-line">
                  <img
                    src={shot.src}
                    alt={shot.caption}
                    loading="lazy"
                    className="aspect-[4/3] w-full bg-linen object-cover object-top transition-transform duration-500 hover:scale-[1.02]"
                  />
                </a>
                <figcaption className="mt-2 text-sm text-taupe">{shot.caption}</figcaption>
              </figure>
            ))}
          </div>
        )}
      </div>
    </article>
  )
}

export default function Internship() {
  return (
    <>
      <PageHeader
        label="Internship Learning"
        title="QA internship at Designblue"
        intro="Over four months at a digital agency, I tested client websites before and after release: checking how they look and work on desktop and mobile, how their content systems behave, and how fast they load."
      />

      <Container className="pb-12 sm:pb-16">
        <dl className="grid gap-6 border-t border-line pt-6 text-sm sm:grid-cols-4">
          <div>
            <dt className="text-taupe">Role</dt>
            <dd className="mt-1">{internship.role}</dd>
          </div>
          <div>
            <dt className="text-taupe">Company</dt>
            <dd className="mt-1">{internship.company}</dd>
          </div>
          <div>
            <dt className="text-taupe">Period</dt>
            <dd className="mt-1">{internship.period}</dd>
          </div>
          <div>
            <dt className="text-taupe">Websites handled</dt>
            <dd className="mt-1">{clients.length} client sites</dd>
          </div>
        </dl>
      </Container>

      <Section title="What I worked on" aside="Four kinds of tasks">
        <div className="grid gap-x-10 gap-y-10 sm:grid-cols-2">
          {workAreas.map((area) => {
            const names = clients.filter((client) => client.areas.includes(area.id)).map((client) => client.name)
            return (
              <div key={area.id}>
                <h3 className="text-xl">{area.title}</h3>
                <p className="mt-2 leading-relaxed text-taupe">{area.text}</p>
                <p className="mt-3 text-sm">
                  <span className="text-taupe">{names.length} {names.length === 1 ? 'site' : 'sites'}: </span>
                  {names.join(', ')}
                </p>
              </div>
            )
          })}
        </div>
      </Section>

      <Section title="Client work" aside="Tasks and outputs per website">
        {clients.map((client, index) => (
          <ClientEntry key={client.name} client={client} number={index + 1} />
        ))}
      </Section>

      <Section title="Sample QA reports" aside="Internal testing documents written during the internship">
        <div className="grid gap-4 sm:grid-cols-2">
          {qaReports.map((report) => (
            <a
              key={report.url}
              href={report.url}
              target="_blank"
              rel="noreferrer"
              className="group flex min-h-44 flex-col justify-between rounded-xl border border-line bg-linen/60 p-6 transition-colors hover:border-clay"
            >
              <p className="text-xs tracking-wide text-taupe uppercase">QA Internal Testing</p>
              <div>
                <h3 className="text-2xl">{report.client}</h3>
                <p className="mt-3 text-sm text-clay">
                  Open report <span className="inline-block transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5">↗</span>
                </p>
              </div>
            </a>
          ))}
        </div>
      </Section>
    </>
  )
}
