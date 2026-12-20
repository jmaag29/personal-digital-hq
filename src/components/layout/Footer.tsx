import { site } from '../../content/site'

const year = new Date().getFullYear()

export function Footer() {
  return (
    <footer className="border-t border-border">
      <div className="mx-auto flex max-w-[1100px] flex-col items-center justify-between gap-3 px-5 py-8 pb-[max(2rem,env(safe-area-inset-bottom))] text-center text-sm text-fg-muted sm:flex-row sm:gap-4 sm:px-8 sm:text-left">
        <p>
          © {year} {site.name}. Built with React, TypeScript, and Tailwind CSS.
        </p>
        <ul className="flex items-center gap-1 sm:gap-3">
          {site.socials.map((social) => (
            <li key={social.label}>
              <a
                href={social.href}
                target="_blank"
                rel="noreferrer"
                className="inline-flex min-h-11 min-w-11 items-center justify-center px-2 transition-colors hover:text-fg"
              >
                {social.label}
              </a>
            </li>
          ))}
          <li>
            <a
              href="#top"
              className="inline-flex min-h-11 items-center px-2 transition-colors hover:text-fg"
            >
              Back to top ↑
            </a>
          </li>
        </ul>
      </div>
    </footer>
  )
}
