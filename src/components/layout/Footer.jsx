import { profile } from '../../data/profile.js'
import Container from '../ui/Container.jsx'
import TextLink from '../ui/TextLink.jsx'

const year = new Date().getFullYear()

export default function Footer() {
  return (
    <footer className="mt-24 border-t border-line print:hidden">
      <Container className="grid gap-10 py-12 sm:grid-cols-2">
        <div>
          <p className="font-serif text-2xl">{profile.shortName}</p>
          <p className="mt-2 text-sm text-taupe">{profile.role}</p>
        </div>
        <ul className="flex flex-col gap-2 text-sm sm:items-end">
          <li>
            <TextLink href={`mailto:${profile.email}`}>{profile.email}</TextLink>
          </li>
          <li>
            <TextLink href={profile.linkedin}>LinkedIn</TextLink>
          </li>
          <li>
            <TextLink href={profile.github}>GitHub</TextLink>
          </li>
        </ul>
      </Container>
      <Container>
        <p className="border-t border-line py-6 text-xs text-taupe">
          © {year} {profile.name}
        </p>
      </Container>
    </footer>
  )
}
