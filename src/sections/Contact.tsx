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
    <Section id="contact" className="pt-8 pb-20 sm:pt-12 sm:pb-28">
      <Reveal>
        <div className="relative isolate overflow-hidden rounded-3xl border border-border bg-surface/85 px-6 py-12 text-center shadow-sm backdrop-blur-sm sm:px-12 sm:py-16">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute bottom-[-45%] left-1/2 -z-10 h-[340px] w-[620px] -translate-x-1/2 rounded-full bg-[#1d3d6e]/10 blur-[100px] dark:bg-[#2b4f85]/35"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-12 top-0 h-px bg-linear-to-r from-transparent via-accent/50 to-transparent"
          />

          <p className="mb-4 inline-flex items-center gap-3 font-mono text-xs font-medium tracking-[0.2em] text-accent uppercase">
            <span aria-hidden="true" className="h-px w-8 bg-linear-to-r from-transparent to-accent" />
            Contact
            <span aria-hidden="true" className="h-px w-8 bg-linear-to-l from-transparent to-accent" />
          </p>

          <h2 className="mx-auto max-w-2xl text-3xl leading-[1.08] font-semibold text-fg sm:text-5xl">
            Let's build something great together.
          </h2>

          <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-fg-muted sm:mt-5 sm:text-lg">
            Have a project, a role, or just an idea worth talking through? My inbox is always open.
          </p>

          <div className="mx-auto mt-8 flex max-w-xs flex-col items-stretch justify-center gap-3 sm:mt-10 sm:max-w-none sm:flex-row sm:items-center">
            <ButtonLink href={`mailto:${site.email}`} className="px-7 py-3">
              Say hello
              <span aria-hidden="true">→</span>
            </ButtonLink>
            <button
              type="button"
              onClick={copyEmail}
              className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full border border-border bg-bg/70 px-6 py-3 text-sm font-medium text-fg transition-all duration-200 hover:border-accent/40 hover:bg-surface-muted active:scale-[0.98]"
            >
              {copied ? 'Copied!' : site.email}
            </button>
            <span className="sr-only" aria-live="polite">
              {copied ? 'Email address copied to clipboard' : ''}
            </span>
          </div>

          <ul className="mx-auto mt-8 flex max-w-md flex-wrap items-center justify-center gap-x-6 gap-y-2 border-t border-border/70 pt-6 text-sm sm:mt-10 sm:pt-7">
            {site.socials.map((social) => (
              <li key={social.label}>
                <a
                  href={social.href}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex min-h-11 items-center gap-1.5 rounded-full px-3 text-fg-muted transition-colors hover:bg-surface-muted/70 hover:text-fg"
                >
                  <span className="font-medium text-fg">{social.label}</span>
                  <span>{social.handle}</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </Reveal>
    </Section>
  )
}
