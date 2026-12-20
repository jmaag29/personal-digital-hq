import { motion, type Variants } from 'motion/react'
import { ButtonLink } from '../components/ui/Button'
import { site } from '../content/site'
import { usePrefersReducedMotion } from '../lib/usePrefersReducedMotion'

const container: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1, delayChildren: 0.1 } },
}

const item: Variants = {
  hidden: { opacity: 0, y: 20, filter: 'blur(6px)' },
  visible: {
    opacity: 1,
    y: 0,
    filter: 'blur(0px)',
    transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] },
  },
}

export function Hero() {
  const reduceMotion = usePrefersReducedMotion()

  return (
    <section id="top" className="relative isolate overflow-hidden">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,var(--border)_1px,transparent_1px),linear-gradient(to_bottom,var(--border)_1px,transparent_1px)] bg-[size:56px_56px] opacity-50 [mask-image:radial-gradient(ellipse_at_center,black_20%,transparent_70%)]" />
        <div className="absolute top-[-10%] left-1/2 h-[480px] w-[720px] -translate-x-1/2 rounded-full bg-accent/20 blur-[120px]" />
      </div>

      <motion.div
        variants={container}
        initial={reduceMotion ? false : 'hidden'}
        animate="visible"
        className="mx-auto flex min-h-[100svh] max-w-[1100px] flex-col justify-center px-5 pt-28 pb-20 sm:px-8"
      >
        <motion.p
          variants={item}
          className="mb-6 inline-flex w-fit items-center gap-2 rounded-full border border-border bg-surface/70 px-3 py-1 text-xs font-medium text-fg-muted backdrop-blur"
        >
          <span className="relative flex size-2">
            <span className="absolute inline-flex size-full animate-ping rounded-full bg-emerald-500 opacity-60 motion-reduce:animate-none" />
            <span className="relative inline-flex size-2 rounded-full bg-emerald-500" />
          </span>
          {site.availability}
        </motion.p>

        <motion.h1
          variants={item}
          className="max-w-4xl text-5xl leading-[1.05] font-semibold text-fg sm:text-6xl lg:text-7xl"
        >
          Hi, I'm {site.name}.
          <br />
          <span className="bg-linear-to-r from-accent to-fuchsia-500 bg-clip-text text-transparent">
            {site.role}.
          </span>
        </motion.h1>

        <motion.p variants={item} className="mt-6 max-w-2xl text-lg leading-relaxed text-fg-muted sm:text-xl">
          {site.tagline}
        </motion.p>

        <motion.div variants={item} className="mt-10 flex flex-wrap items-center gap-3">
          <ButtonLink href="#projects">
            View my work
            <span aria-hidden="true">→</span>
          </ButtonLink>
          <ButtonLink href="#contact" variant="secondary">
            Get in touch
          </ButtonLink>
        </motion.div>
      </motion.div>
    </section>
  )
}
