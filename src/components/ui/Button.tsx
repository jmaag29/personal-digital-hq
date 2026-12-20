import type { AnchorHTMLAttributes } from 'react'
import { cn } from '../../lib/cn'

type Variant = 'primary' | 'secondary' | 'ghost'

const variants: Record<Variant, string> = {
  primary:
    'bg-accent text-accent-fg shadow-[0_0_0_1px_var(--glow),0_8px_28px_-8px_var(--glow-strong)] hover:brightness-110 hover:shadow-[0_0_0_1px_var(--glow-strong),0_10px_36px_-6px_var(--glow-strong)]',
  secondary: 'border border-border bg-surface text-fg hover:bg-surface-muted',
  ghost: 'text-fg-muted hover:bg-surface-muted hover:text-fg',
}

interface ButtonLinkProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  variant?: Variant
}

export function ButtonLink({ variant = 'primary', className, ...props }: ButtonLinkProps) {
  return (
    <a
      className={cn(
        'inline-flex min-h-11 items-center justify-center gap-2 rounded-full px-5 py-2.5 text-sm font-medium transition-all duration-200 active:scale-[0.98]',
        variants[variant],
        className,
      )}
      {...props}
    />
  )
}
