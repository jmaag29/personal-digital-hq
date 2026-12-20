import { useState } from 'react'
import { Section } from '../components/layout/Section'
import { ButtonLink } from '../components/ui/Button'
import { Reveal } from '../components/ui/Reveal'
import { site } from '../content/site'

export function Contact() {
  const [copied, setCopied] = useState(false)

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(site.email)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      window.location.href = `mailto:${site.email}`
    }
  }

  return (
    <Section id="contact" className="pt-8 pb-28 sm:pt-12 sm:pb-36">
      <Reveal>
        <div className="relative isolate overflow-hidden rounded-3xl border border-border bg-surface px-6 py-14 text-center shadow-sm sm:px-12 sm:py-20">
          <div
            aria-hidden="true"
            className="absolute bottom-[-40%] left-1/2 -z-10 h-[360px] w-[640px] -translate-x-1/2 rounded-full bg-accent/15 blur-[100px]"
          />
          <div
            aria-hidden="true"
            className="absolute inset-x-12 top-0 h-px bg-linear-to-r from-transparent via-accent/50 to-transparent"
          />
          <p className="mb-3 inline-flex items-center gap-3 font-mono text-xs font-medium tracking-[0.2em] text-accent uppercase">
            <span aria-hidden="true" className="h-px w-8 bg-linear-to-r from-transparent to-accent" />
            Contact
            <span aria-hidden="true" className="h-px w-8 bg-linear-to-l from-transparent to-accent" />
          </p>
          <h2 className="mx-auto max-w-2xl text-3xl font-semibold text-fg sm:text-5xl">
            Let's build something great together.
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-lg text-fg-muted">
            Have a project, a role, or just an idea worth talking through? My inbox is always open.
          </p>

          <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
            <ButtonLink href={`mailto:${site.email}`}>Say hello</ButtonLink>
            <button
              type="button"
              onClick={copyEmail}
              className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full border border-border bg-surface px-5 py-2.5 text-sm font-medium text-fg transition-all duration-200 hover:bg-surface-muted active:scale-[0.98]"
            >
              {copied ? 'Copied!' : site.email}
            </button>
            <span className="sr-only" aria-live="polite">
              {copied ? 'Email address copied to clipboard' : ''}
            </span>
          </div>

          <ul className="mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-1 text-sm sm:mt-10">
            {site.socials.map((social) => (
              <li key={social.label}>
                <a
                  href={social.href}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex min-h-11 items-center px-2 text-fg-muted transition-colors hover:text-fg"
                >
                  <span className="font-medium text-fg">{social.label}</span> {social.handle}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </Reveal>
    </Section>
  )
}
