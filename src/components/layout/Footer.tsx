import { site } from '../../content/site'

const year = new Date().getFullYear()

export function Footer() {
  return (
    <footer className="border-t border-border">
      <div className="mx-auto flex max-w-[1100px] flex-col items-center justify-between gap-4 px-5 py-8 text-sm text-fg-muted sm:flex-row sm:px-8">
        <p>
          © {year} {site.name}. Built with React, TypeScript, and Tailwind CSS.
        </p>
        <ul className="flex items-center gap-5">
          {site.socials.map((social) => (
            <li key={social.label}>
              <a
                href={social.href}
                target="_blank"
                rel="noreferrer"
                className="transition-colors hover:text-fg"
              >
                {social.label}
              </a>
            </li>
          ))}
          <li>
            <a href="#top" className="transition-colors hover:text-fg">
              Back to top ↑
            </a>
          </li>
        </ul>
      </div>
    </footer>
  )
}
