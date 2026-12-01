import { experiences } from '../data/experiential.js'
import Container from '../components/ui/Container.jsx'
import PageHeader from '../components/ui/PageHeader.jsx'

function Photos({ photos }) {
  if (photos.length === 0) return null

  return (
    <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {photos.map((photo) => (
        <figure key={photo.src}>
          <a href={photo.src} target="_blank" rel="noreferrer" className="block overflow-hidden rounded-lg border border-line">
            <img
              src={photo.src}
              alt={photo.caption}
              loading="lazy"
              className="aspect-[4/3] w-full bg-linen object-cover transition-transform duration-500 hover:scale-[1.02]"
            />
          </a>
          <figcaption className="mt-2 text-sm text-taupe">{photo.caption}</figcaption>
        </figure>
      ))}
    </div>
  )
}

function Experience({ item, number }) {
  return (
    <article className="border-t border-line py-14 sm:py-20">
      <Container>
        <div className="grid gap-8 md:grid-cols-[1fr_1.5fr] md:gap-14">
          <div>
            <p className="text-sm text-taupe tabular-nums">
              {String(number).padStart(2, '0')} · {item.kind}
            </p>
            <h2 className="mt-3 text-4xl">{item.name}</h2>
            <p className="mt-2 text-taupe">{item.context}</p>
            {item.period && <p className="mt-1 text-sm text-taupe">{item.period}</p>}
          </div>

          <div>
            {item.description && <p className="text-lg leading-relaxed">{item.description}</p>}

            {item.roles.length > 0 && (
              <ol className="relative space-y-8 border-l border-line pl-6">
                {item.roles.map((role) => (
                  <li key={role.title} className="relative">
                    <span aria-hidden className="absolute top-2 -left-[1.72rem] h-2 w-2 rounded-full bg-clay" />
                    <div className="flex flex-wrap items-baseline justify-between gap-x-6">
                      <h3 className="text-2xl">{role.title}</h3>
                      <p className="text-sm text-taupe tabular-nums">{role.period}</p>
                    </div>
                    <ul className="mt-3 space-y-2">
                      {role.points.map((point) => (
                        <li
                          key={point}
                          className="relative pl-5 leading-relaxed before:absolute before:left-0 before:text-clay before:content-['–']"
                        >
                          {point}
                        </li>
                      ))}
                    </ul>
                  </li>
                ))}
              </ol>
            )}

            <div className="mt-10 rounded-xl bg-linen/70 p-6 sm:p-8">
              <p className="text-sm text-taupe">What it taught me</p>
              <p className="mt-3 font-serif text-xl leading-relaxed">{item.learned}</p>
            </div>
          </div>
        </div>

        <Photos photos={item.photos} />
      </Container>
    </article>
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
        <Experience key={item.id} item={item} number={index + 1} />
      ))}
    </>
  )
}
