import { internship, workAreas, clients, qaReports } from '../data/internship.js'
import Container from '../components/ui/Container.jsx'
import PageHeader from '../components/ui/PageHeader.jsx'
import Section from '../components/ui/Section.jsx'
import Card from '../components/ui/Card.jsx'
import Label from '../components/ui/Label.jsx'
import Tag from '../components/ui/Tag.jsx'

const areaTitle = Object.fromEntries(workAreas.map((area) => [area.id, area.title]))

function ClientCard({ client, number }) {
  const report = qaReports.find((item) => item.client === client.name)

  // Subgrid: header, tasks and footer line up with the other cards in the same row.
  return (
    <Card as="article" padded={false} className="row-span-3 grid grid-rows-subgrid gap-y-0">
      <div>
        {client.screenshots.length > 0 && (
          <div className="grid gap-px border-b border-line bg-line">
            {client.screenshots.map((shot) => (
              <a key={shot.src} href={shot.src} target="_blank" rel="noreferrer" className="block overflow-hidden bg-card">
                <img
                  src={shot.src}
                  alt={shot.caption}
                  loading="lazy"
                  className="aspect-[16/10] w-full object-cover object-top transition-transform duration-500 hover:scale-[1.02]"
                />
              </a>
            ))}
          </div>
        )}
        <div className="px-6 pt-6">
          {client.logo && (
            <div className="mb-5 flex h-14 items-center">
              <img
                src={client.logo}
                alt={`${client.name} logo`}
                loading="lazy"
                className={`w-auto object-contain object-left ${
                  client.logoShape === 'square' ? 'h-14' : 'max-h-10 max-w-[170px]'
                }`}
              />
            </div>
          )}
          <div className="flex items-baseline justify-between gap-4">
            <Label className="tabular-nums">{String(number).padStart(2, '0')}</Label>
            <p className="text-sm text-muted">{client.industry}</p>
          </div>
          <h3 className="mt-4 text-[22px] leading-snug">{client.name}</h3>
        </div>
      </div>

      <div className="px-6 pt-4 pb-6">
        <ul className="space-y-3 text-[15px] leading-relaxed">
          {client.tasks.map((task) => (
            <li key={task} className="relative pl-5 before:absolute before:left-0 before:text-accent before:content-['–']">
              {task}
            </li>
          ))}
        </ul>
        {client.screenshots.length > 0 && (
          <ul className="mt-4 space-y-1 text-sm text-muted">
            {client.screenshots.map((shot) => (
              <li key={shot.src}>{shot.caption}</li>
            ))}
          </ul>
        )}
      </div>

      <div className="mx-6 border-t border-line pt-5 pb-6">
        <div className="flex flex-wrap gap-2">
          {client.areas.map((id) => (
            <Tag key={id}>{areaTitle[id]}</Tag>
          ))}
        </div>
        {report && (
          <a
            href={report.url}
            target="_blank"
            rel="noreferrer"
            className="mt-4 inline-flex items-center gap-1.5 text-[15px] font-medium text-accent transition-colors hover:text-accent-dark"
          >
            Read the QA report ↗
          </a>
        )}
      </div>
    </Card>
  )
}

export default function Internship() {
  const facts = [
    ['Role', internship.role],
    ['Company', internship.company, internship.companyUrl],
    ['Period', internship.period],
    ['Websites handled', `${clients.length} client sites`],
  ]

  return (
    <>
      <PageHeader
        label="Internship Learning"
        title="QA internship at Designblue"
        intro="Over four months at a digital agency, I tested client websites before and after release: checking how they look and work on desktop and mobile, how their content systems behave, and how fast they load."
      />

      <div className="bg-paper pb-16 sm:pb-[88px]">
        <Container>
          <dl className="card-grid">
            {facts.map(([term, value, href]) => (
              <Card key={term}>
                <dt className="label-mono">{term}</dt>
                <dd className="mt-2 font-medium text-ink">
                  {href ? (
                    <a
                      href={href}
                      target="_blank"
                      rel="noreferrer"
                      className="underline decoration-line underline-offset-4 transition-colors duration-200 hover:text-accent hover:decoration-accent"
                    >
                      {value}{'\u00a0'}↗
                    </a>
                  ) : (
                    value
                  )}
                </dd>
              </Card>
            ))}
          </dl>
        </Container>
      </div>

      <Section tone="dark" title="What I worked on" italic="worked on" meta="Four kinds of tasks">
        <div className="grid gap-4">
          {workAreas.map((area) => {
            const names = clients.filter((client) => client.areas.includes(area.id)).map((client) => client.name)
            return (
              <Card
                key={area.id}
                className="grid gap-4 sm:p-8 md:grid-cols-[minmax(0,14rem)_minmax(0,1fr)] md:gap-10 lg:grid-cols-[minmax(0,14rem)_minmax(0,1.2fr)_minmax(0,1fr)]"
              >
                <h3 className="text-[24px] leading-tight text-paper">{area.title}</h3>
                <p className="leading-relaxed">{area.text}</p>
                <div className="text-sm md:col-start-2 lg:col-start-auto lg:border-l lg:border-white/10 lg:pl-8">
                  <Label>
                    {names.length} {names.length === 1 ? 'site' : 'sites'}
                  </Label>
                  <p className="mt-2 leading-relaxed text-on-dark">{names.join(', ')}</p>
                </div>
              </Card>
            )
          })}
        </div>
      </Section>

      <Section tone="alt" title="Client work" meta="Tasks and outputs per website">
        <div className="card-grid card-grid-wide">
          {clients.map((client, index) => (
            <ClientCard key={client.name} client={client} number={index + 1} />
          ))}
        </div>
      </Section>

      <Section title="Sample QA reports" italic="QA reports" meta="Internal testing documents written during the internship">
        <div className="card-grid">
          {qaReports.map((report) => (
            <Card
              as="a"
              key={report.url}
              href={report.url}
              target="_blank"
              rel="noreferrer"
              padded={false}
              className="group flex flex-col transition-all duration-200 hover:-translate-y-0.5 hover:border-accent"
            >
              <div className="overflow-hidden border-b border-line bg-white">
                <img
                  src={report.preview}
                  alt={`Cover page of the ${report.title} report`}
                  loading="lazy"
                  className="aspect-[4/3] w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                />
              </div>
              <div className="flex flex-1 flex-col justify-between gap-4 p-6">
                <Label>QA Internal Testing</Label>
                <div>
                  <h3 className="text-[24px] leading-snug">{report.client}</h3>
                  <p className="mt-3 text-[15px] font-medium text-accent">
                    Open report{' '}
                    <span className="inline-block transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5">↗</span>
                  </p>
                </div>
              </div>
            </Card>
          ))}
        </div>
        <p className="mt-8 max-w-3xl border-l-2 border-accent pl-4 text-sm leading-relaxed text-muted">
          <span className="font-medium text-ink-soft">Note:</span> I included these reports only as samples of my QA
          work. They appear solely in this digital portfolio for my practicum and are not shared or used for any other
          purpose.
        </p>
      </Section>
    </>
  )
}
