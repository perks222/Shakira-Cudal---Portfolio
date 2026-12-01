import Container from './Container.jsx'

// A content block with a heading on the left (desktop) and content on the right.
export default function Section({ title, aside, children, className = '' }) {
  return (
    <section className={`border-t border-line py-12 sm:py-16 print:py-5 ${className}`}>
      <Container className="grid gap-8 md:grid-cols-[13rem_1fr] md:gap-12 print:grid-cols-[8rem_1fr] print:gap-6">
        <div>
          <h2 className="text-2xl">{title}</h2>
          {aside && <p className="mt-2 text-sm text-taupe">{aside}</p>}
        </div>
        <div>{children}</div>
      </Container>
    </section>
  )
}
