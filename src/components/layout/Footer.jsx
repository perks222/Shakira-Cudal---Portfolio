import { profile } from '../../data/profile.js'

const year = new Date().getFullYear()

// Temporary footer. Styled in the UI step.
export default function Footer() {
  return (
    <footer className="border-t border-line">
      <p className="mx-auto max-w-5xl px-6 py-6 text-sm text-taupe">
        © {year} {profile.shortName}
      </p>
    </footer>
  )
}
