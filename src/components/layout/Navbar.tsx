import { AnimatePresence, motion } from 'motion/react'
import { useEffect, useState, type ReactNode } from 'react'
import { site } from '../../content/site'
import { cn } from '../../lib/cn'
import { ThemeToggle } from '../ui/ThemeToggle'

function useActiveSection(ids: string[]) {
  const [active, setActive] = useState<string | null>(null)

  useEffect(() => {
    const update = () => {
      const threshold = window.innerHeight * 0.35
      const atBottom =
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4
      let current: string | null = atBottom ? (ids.at(-1) ?? null) : null
      if (!atBottom) {
        for (const id of ids) {
          const element = document.getElementById(id)
          if (element && element.getBoundingClientRect().top <= threshold) current = id
        }
      }
      setActive(current)
    }
    update()
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    return () => {
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
    }
  }, [ids])

  return active
}

const sectionIds = site.nav.map((link) => link.href.slice(1))

const socialIcons: Record<string, ReactNode> = {
  LinkedIn: (
    <path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5ZM3 9.75h4v11H3v-11Zm6.5 0h3.84v1.5h.05c.53-.95 1.84-1.95 3.8-1.95 4.06 0 4.81 2.6 4.81 5.98v5.47h-4v-4.85c0-1.16-.02-2.65-1.66-2.65-1.66 0-1.92 1.26-1.92 2.57v4.93h-4v-11Z" />
  ),
  X: (
    <path d="M17.75 3h3.07l-6.7 7.66L22 21h-6.17l-4.83-6.32L5.47 21H2.4l7.17-8.2L2 3h6.33l4.37 5.77L17.75 3Zm-1.08 16.17h1.7L7.4 4.74H5.58l11.09 14.43Z" />
  ),
}

function ContactBar() {
  return (
    <div className="border-b border-border/70 bg-surface/60 backdrop-blur-lg">
      <div className="mx-auto flex h-10 max-w-[1100px] items-center justify-between gap-4 px-3 font-mono text-xs tracking-wide text-fg-muted sm:h-9 sm:px-8 sm:text-[11px]">
        <span className="hidden items-center gap-2 uppercase sm:inline-flex">
          <span aria-hidden="true" className="size-1.5 rounded-full bg-accent shadow-[0_0_8px_var(--glow)]" />
          {site.availability}
        </span>
        <ul className="flex w-full items-center justify-between gap-2 sm:w-auto sm:justify-end sm:gap-3">
          <li className="min-w-0">
            <a
              href={`mailto:${site.email}`}
              className="flex h-10 items-center gap-2 truncate px-2 transition-colors hover:text-fg sm:h-9 sm:gap-1.5"
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="size-3.5 shrink-0" aria-hidden="true">
                <rect x="3" y="5" width="18" height="14" rx="2" />
                <path d="m3 7 9 6 9-6" />
              </svg>
              <span className="truncate">{site.email}</span>
            </a>
          </li>
          <li className="flex shrink-0 items-center sm:gap-1">
            {site.socials.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noreferrer"
                aria-label={`${social.label} (${social.handle})`}
                className="flex h-10 min-w-11 items-center justify-center gap-1.5 px-2 transition-colors hover:text-fg sm:h-9 sm:min-w-0"
              >
                <svg viewBox="0 0 24 24" fill="currentColor" className="size-4 shrink-0 sm:size-3.5" aria-hidden="true">
                  {socialIcons[social.label]}
                </svg>
                <span className="hidden sm:inline">{social.handle}</span>
              </a>
            ))}
          </li>
        </ul>
      </div>
    </div>
  )
}

export function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const active = useActiveSection(sectionIds)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!open) return
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false)
    }
    const onResize = () => {
      if (window.innerWidth >= 768) setOpen(false)
    }
    window.addEventListener('keydown', onKey)
    window.addEventListener('resize', onResize)
    return () => {
      window.removeEventListener('keydown', onKey)
      window.removeEventListener('resize', onResize)
    }
  }, [open])

  return (
    <header
      className={cn(
        'fixed inset-x-0 top-0 z-50 border-b transition-colors duration-300',
        open
          ? 'border-border bg-bg/95 backdrop-blur-lg'
          : scrolled
            ? 'border-border bg-bg/75 backdrop-blur-lg'
            : 'border-transparent bg-transparent',
      )}
    >
      <ContactBar />
      <div
        aria-hidden="true"
        className={cn(
          'pointer-events-none absolute inset-x-0 bottom-0 h-px bg-linear-to-r from-transparent via-accent/40 to-transparent transition-opacity duration-300',
          scrolled ? 'opacity-100' : 'opacity-0',
        )}
      />
      <nav
        aria-label="Primary"
        className="mx-auto flex h-16 max-w-[1100px] items-center justify-between px-5 sm:px-8"
      >
        <a
          href="#top"
          className="flex min-h-11 items-center gap-2.5 font-display text-base font-semibold text-fg"
          onClick={() => setOpen(false)}
        >
          <span className="inline-flex size-8 items-center justify-center rounded-lg bg-accent text-sm tracking-tight text-accent-fg shadow-[0_0_16px_var(--glow)]">
            {site.initials}
          </span>
          <span className="tracking-tight">{site.name}</span>
        </a>

        <div className="flex items-center gap-2">
          <ul className="hidden items-center gap-1 md:flex">
            {site.nav.map((link) => {
              const isActive = active === link.href.slice(1)
              return (
                <li key={link.href}>
                  <a
                    href={link.href}
                    aria-current={isActive ? 'true' : undefined}
                    className={cn(
                      'relative rounded-full px-3.5 py-2 text-sm font-medium transition-colors',
                      isActive ? 'text-fg' : 'text-fg-muted hover:text-fg',
                    )}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="nav-active"
                        className="absolute inset-0 -z-10 rounded-full bg-surface-muted"
                        transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                      />
                    )}
                    {link.label}
                  </a>
                </li>
              )
            })}
          </ul>

          <a
            href={site.resumeUrl}
            target="_blank"
            rel="noreferrer"
            className="hidden items-center gap-1 rounded-full border border-border bg-surface px-3.5 py-1.5 text-xs font-medium text-fg transition-colors hover:border-accent/50 hover:bg-surface-muted md:inline-flex"
          >
            Resume
            <span aria-hidden="true" className="text-fg-muted">↗</span>
          </a>

          <ThemeToggle />

          <button
            type="button"
            className="inline-flex size-11 items-center justify-center rounded-full border border-border text-fg-muted transition-colors hover:bg-surface-muted hover:text-fg md:hidden"
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((value) => !value)}
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" className="size-[18px]" aria-hidden="true">
              {open ? <path d="M18 6 6 18M6 6l12 12" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
            </svg>
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden border-t border-border md:hidden"
          >
            <ul className="flex flex-col gap-1 px-5 py-4">
              {site.nav.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={() => setOpen(false)}
                    className={cn(
                      'block rounded-xl px-4 py-3 text-base font-medium transition-colors hover:bg-surface-muted',
                      active === link.href.slice(1) ? 'text-fg' : 'text-fg-muted',
                    )}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
              <li className="mt-2 border-t border-border pt-2">
                <a
                  href={site.resumeUrl}
                  target="_blank"
                  rel="noreferrer"
                  onClick={() => setOpen(false)}
                  className="flex items-center justify-between rounded-xl px-4 py-3 text-base font-medium text-fg transition-colors hover:bg-surface-muted"
                >
                  <span>View Resume</span>
                  <span aria-hidden="true" className="text-fg-muted">↗</span>
                </a>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
