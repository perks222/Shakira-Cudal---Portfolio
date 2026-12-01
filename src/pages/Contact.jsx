import { useState } from 'react'
import { profile } from '../data/profile.js'
import Container from '../components/ui/Container.jsx'

const linkedinLabel = profile.linkedin.replace('https://www.', '').replace(/\/$/, '')

const channels = [
  { label: 'Email', value: profile.email, href: `mailto:${profile.email}`, copy: profile.email },
  { label: 'Phone', value: profile.phone, href: `tel:${profile.phone.replaceAll('-', '')}` },
  { label: 'LinkedIn', value: linkedinLabel, href: profile.linkedin, external: true },
]

function CopyButton({ text }) {
  const [copied, setCopied] = useState(false)

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text)
      setCopied(true)
      setTimeout(() => setCopied(false), 1800)
    } catch {
      // Clipboard can be blocked; the mailto link still works.
    }
  }

  return (
    <button
      type="button"
      onClick={copy}
      className="hidden cursor-pointer rounded-full border border-sand/20 px-3 py-1 text-xs text-sand/70 transition-colors hover:border-clay-light hover:text-clay-light sm:inline-block"
    >
      {copied ? 'Copied' : 'Copy'}
    </button>
  )
}

function ContactRow({ channel }) {
  return (
    <li className="flex items-center gap-4 border-t border-sand/15 py-5 last:border-b">
      <a
        href={channel.href}
        {...(channel.external && { target: '_blank', rel: 'noreferrer' })}
        className="group flex min-w-0 flex-1 flex-col gap-1.5 sm:flex-row sm:items-baseline sm:gap-6"
      >
        <span className="shrink-0 text-xs sm:w-20 tracking-[0.18em] text-sand/50 uppercase">{channel.label}</span>
        <span className="min-w-0 text-[15px] text-sand transition-colors [overflow-wrap:anywhere] group-hover:text-clay-light sm:text-base">
          {channel.value}
        </span>
      </a>
      {channel.copy && <CopyButton text={channel.copy} />}
      <span aria-hidden className="text-sand/40">
        {channel.external ? '↗' : '→'}
      </span>
    </li>
  )
}

export default function Contact() {
  return (
    <section className="-mb-24 bg-espresso text-sand">
      <Container className="flex min-h-[calc(100svh-4rem)] flex-col py-16 sm:py-24">
        <p className="flex items-center gap-3 text-sm text-sand/60">
          <span className="h-px w-8 bg-clay-light" aria-hidden />
          Let&apos;s connect
        </p>

        <h1 className="mt-8 max-w-4xl font-sans text-5xl leading-[0.95] font-semibold tracking-[-0.035em] sm:text-7xl lg:text-8xl">
          Let&apos;s create <span className="text-clay-light">something meaningful.</span>
        </h1>

        <div className="mt-14 grid flex-1 gap-14 lg:mt-20 lg:grid-cols-[1fr_1.3fr] lg:gap-20">
          <div className="min-w-0">
            <p className="max-w-sm text-lg leading-relaxed text-sand/70">
              Whether it&apos;s a project, an opportunity, or simply a conversation about technology, I&apos;d love to
              hear from you.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href={`mailto:${profile.email}`}
                className="group inline-flex items-center gap-3 rounded-full bg-sand px-6 py-3 font-medium text-espresso transition-colors hover:bg-clay-light"
              >
                Send me an email
                <span aria-hidden className="transition-transform group-hover:translate-x-1">
                  →
                </span>
              </a>
              <a
                href={profile.resumeUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-sand/25 px-6 py-3 font-medium text-sand transition-colors hover:border-clay-light hover:text-clay-light"
              >
                View resume ↗
              </a>
            </div>
          </div>

          <ul className="min-w-0 self-start">
            {channels.map((channel) => (
              <ContactRow key={channel.label} channel={channel} />
            ))}
          </ul>
        </div>

        <div className="mt-16 flex flex-wrap items-center gap-x-8 gap-y-3 text-sm text-sand/60">
          <p className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-clay-light" aria-hidden />
            Open to QA opportunities
          </p>
          <p>Based in Manila, Philippines</p>
        </div>
      </Container>
    </section>
  )
}
