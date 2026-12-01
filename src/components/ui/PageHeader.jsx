import Container from './Container.jsx'

// Top of every inner page: small label, large serif title, short intro.
export default function PageHeader({ label, title, intro, children }) {
  return (
    <header className="pt-16 pb-12 sm:pt-24 sm:pb-16">
      <Container>
        {label && <p className="mb-5 text-sm text-taupe">{label}</p>}
        <h1 className="max-w-3xl text-4xl leading-[1.1] sm:text-6xl">{title}</h1>
        {intro && <p className="mt-6 max-w-2xl text-lg leading-relaxed text-taupe">{intro}</p>}
        {children && <div className="mt-8 flex flex-wrap gap-3">{children}</div>}
      </Container>
    </header>
  )
}
