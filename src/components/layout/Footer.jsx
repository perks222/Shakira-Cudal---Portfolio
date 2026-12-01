import { useLocation } from 'react-router-dom'
import { profile } from '../../data/profile.js'
import Container from '../ui/Container.jsx'
import Reveal from '../ui/Reveal.jsx'

const year = new Date().getFullYear()

const pill =
  'inline-flex items-center gap-2 rounded-full border border-white/25 px-5 py-2.5 text-[15px] text-paper transition-all duration-200 hover:-translate-y-0.5 hover:border-accent-light hover:text-accent-light'

export default function Footer() {
  const { pathname } = useLocation()
  // The contact page already shows this panel's content.
  const showPanel = pathname !== '/contact'

  return (
    <footer className="bg-paper pt-16 pb-8 sm:pt-[88px] print:hidden">
      <Container>
        {showPanel && (
          <Reveal className="grid gap-10 rounded-[28px] bg-ink p-8 sm:p-12 lg:grid-cols-[1.4fr_1fr] lg:items-end lg:p-14">
            <div>
              <p className="label-mono text-accent-light">{profile.shortName}</p>
              <p className="mt-4 font-serif text-[36px] leading-[1.08] tracking-[-0.02em] text-paper sm:text-[48px]">
                Let&apos;s create something <em className="text-accent-light italic">meaningful.</em>
              </p>
              <p className="mt-4 text-on-dark">{profile.role}</p>
            </div>
            <div className="flex flex-wrap gap-3 lg:justify-end">
              <a href={`mailto:${profile.email}`} className={pill}>
                {profile.email}
              </a>
              <a href={profile.linkedin} target="_blank" rel="noreferrer" className={pill}>
                LinkedIn ↗
              </a>
            </div>
          </Reveal>
        )}
        <p className="mt-8 text-center text-xs text-muted">
          © {year} {profile.name}
        </p>
      </Container>
    </footer>
  )
}
