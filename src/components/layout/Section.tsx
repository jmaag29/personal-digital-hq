import type { ReactNode } from 'react'
import { cn } from '../../lib/cn'
import { Reveal } from '../ui/Reveal'

interface SectionProps {
  id: string
  eyebrow?: string
  title?: string
  description?: string
  children: ReactNode
  className?: string
}

export function Section({ id, eyebrow, title, description, children, className }: SectionProps) {
  const headingId = title ? `${id}-heading` : undefined

  return (
    <section
      id={id}
      aria-labelledby={headingId}
      className={cn('mx-auto w-full max-w-[1100px] px-5 py-20 sm:px-8 sm:py-28', className)}
    >
      {title && (
        <Reveal className="mb-12 max-w-2xl">
          {eyebrow && (
            <p className="mb-3 text-sm font-medium tracking-wide text-accent uppercase">{eyebrow}</p>
          )}
          <h2 id={headingId} className="text-3xl font-semibold text-fg sm:text-4xl">
            {title}
          </h2>
          {description && <p className="mt-4 text-lg text-fg-muted">{description}</p>}
        </Reveal>
      )}
      {children}
    </section>
  )
}
