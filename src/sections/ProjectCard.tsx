import { motion } from 'motion/react'
import { Tag } from '../components/ui/Tag'
import type { Project } from '../content/projects'
import { usePrefersReducedMotion } from '../lib/usePrefersReducedMotion'

function ArrowIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="size-4 transition-transform duration-200 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5" aria-hidden="true">
      <path d="M7 17 17 7M7 7h10v10" />
    </svg>
  )
}

export function ProjectCard({ project }: { project: Project }) {
  const reduceMotion = usePrefersReducedMotion()

  return (
    <motion.article
      whileHover={reduceMotion ? undefined : { y: -4 }}
      transition={{ type: 'spring', stiffness: 300, damping: 24 }}
      className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-surface/85 p-6 shadow-sm backdrop-blur-sm transition-[border-color,box-shadow] duration-300 hover:border-accent/50 hover:shadow-[0_0_0_1px_var(--glow),0_18px_48px_-16px_var(--glow-strong)]"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-8 top-0 h-px bg-linear-to-r from-transparent via-accent/45 to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -right-24 size-48 rounded-full bg-accent/10 opacity-0 blur-3xl transition-opacity duration-500 group-hover:opacity-100"
      />

      <div className="flex items-center justify-between gap-4 font-mono text-[11px] tracking-wider text-fg-muted uppercase">
        <span>{project.year}</span>
        {project.featured && (
          <span className="rounded-full bg-accent-soft px-2.5 py-0.5 font-medium text-accent">Featured</span>
        )}
      </div>

      <h3 className="mt-3 text-xl font-semibold text-fg">{project.title}</h3>
      <p className="mt-2 flex-1 leading-relaxed text-fg-muted">{project.summary}</p>

      <ul className="mt-5 flex flex-wrap gap-2" aria-label="Technologies">
        {project.tags.map((tag) => (
          <li key={tag}>
            <Tag>{tag}</Tag>
          </li>
        ))}
      </ul>

      {(project.links.live || project.links.source) && (
        <div className="mt-6 flex items-center gap-5 text-sm font-medium">
          {project.links.live && (
            <a href={project.links.live} target="_blank" rel="noreferrer" className="group/link inline-flex items-center gap-1 text-accent">
              Live site <ArrowIcon />
              <span className="sr-only">for {project.title}</span>
            </a>
          )}
          {project.links.source && (
            <a href={project.links.source} target="_blank" rel="noreferrer" className="group/link inline-flex items-center gap-1 text-fg-muted transition-colors hover:text-fg">
              Source <ArrowIcon />
              <span className="sr-only">for {project.title}</span>
            </a>
          )}
        </div>
      )}
    </motion.article>
  )
}
