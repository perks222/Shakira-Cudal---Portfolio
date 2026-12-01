import { useState } from 'react'
import { profile } from '../data/profile.js'
import Container from '../components/ui/Container.jsx'
import Button from '../components/ui/Button.jsx'
import Reveal from '../components/ui/Reveal.jsx'
import StarIcon from '../components/ui/StarIcon.jsx'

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
      className="hidden cursor-pointer rounded-full border border-white/20 px-3 py-1 text-xs text-on-dark transition-colors duration-200 hover:border-accent-light hover:text-accent-light sm:inline-block"
    >
      {copied ? 'Copied' : 'Copy'}
    </button>
  )
}

function ContactRow({ channel }) {
  return (
    <li className="flex items-center gap-4 rounded-[20px] border border-white/10 bg-dark-card p-5">
      <a
        href={channel.href}
        {...(channel.external && { target: '_blank', rel: 'noreferrer' })}
        className="group flex min-w-0 flex-1 flex-col gap-1.5"
      >
        <span className="label-mono text-accent-light">{channel.label}</span>
        <span className="min-w-0 text-[15px] text-paper transition-colors duration-200 [overflow-wrap:anywhere] group-hover:text-accent-light sm:text-base">
          {channel.value}
        </span>
      </a>
      {channel.copy && <CopyButton text={channel.copy} />}
      <span aria-hidden className="text-on-dark">
        {channel.external ? '↗' : '→'}
      </span>
    </li>
  )
}

export default function Contact() {
  return (
    <section className="bg-paper pt-10 sm:pt-16">
      <Container>
        <Reveal className="grid gap-12 rounded-[28px] bg-ink p-8 text-on-dark sm:p-12 lg:grid-cols-[1.2fr_1fr] lg:gap-16 lg:p-16">
          <div className="min-w-0">
            <p className="flex items-center gap-2.5">
              <StarIcon className="h-3.5 w-3.5 text-accent-light" />
              <span className="label-mono text-accent-light">Let&apos;s connect</span>
            </p>

            <h1 className="mt-6 text-[clamp(44px,6vw,76px)] leading-[1] text-paper">
              Let&apos;s create something <em className="text-accent-light italic">meaningful.</em>
            </h1>

            <p className="mt-7 max-w-md text-[19px] leading-relaxed">
              Whether it&apos;s a project, an opportunity, or simply a conversation about technology, I&apos;d love to
              hear from you.
            </p>

            <div className="mt-9 flex flex-wrap gap-3">
              <Button href={`mailto:${profile.email}`} external={false} variant="light">
                Send me an email →
              </Button>
              <Button href={profile.resumeUrl} variant="outline-light">
                View resume ↗
              </Button>
            </div>

            <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-3 text-sm">
              <p className="flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-accent-light" aria-hidden />
                Open to QA opportunities
              </p>
              <p>Based in Manila, Philippines</p>
            </div>
          </div>

          <div className="min-w-0 lg:self-center">
            <ul className="space-y-3">
              {channels.map((channel) => (
                <ContactRow key={channel.label} channel={channel} />
              ))}
            </ul>
          </div>
        </Reveal>
      </Container>
    </section>
  )
}
