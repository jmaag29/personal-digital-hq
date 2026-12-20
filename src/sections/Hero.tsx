import { motion, type Variants } from 'motion/react'
import { ButtonLink } from '../components/ui/Button'
import { site } from '../content/site'
import { usePrefersReducedMotion } from '../lib/usePrefersReducedMotion'

const container: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12, delayChildren: 0.12 } },
}

const item: Variants = {
  hidden: { opacity: 0, y: 24, filter: 'blur(6px)' },
  visible: {
    opacity: 1,
    y: 0,
    filter: 'blur(0px)',
    transition: { duration: 0.75, ease: [0.22, 1, 0.36, 1] },
  },
}

export function Hero() {
  const reduceMotion = usePrefersReducedMotion()

  return (
    <section id="top" className="relative isolate overflow-hidden">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,var(--border)_1px,transparent_1px),linear-gradient(to_bottom,var(--border)_1px,transparent_1px)] bg-[size:64px_64px] opacity-45 [mask-image:radial-gradient(ellipse_at_50%_40%,black_25%,transparent_75%)]" />
        <div className="absolute top-[-16%] left-1/2 h-[640px] w-[960px] -translate-x-1/2 rounded-full bg-[#1d3d6e]/10 blur-[140px] dark:bg-[#2b4f85]/50" />
        <div className="absolute top-[28%] right-[-10%] h-[420px] w-[420px] rounded-full bg-[#1d3d6e]/5 blur-[120px] dark:bg-[#2b4f85]/30" />
        <div className="absolute inset-x-0 bottom-0 h-40 bg-linear-to-t from-bg to-transparent" />
      </div>

      <motion.div
        variants={container}
        initial={reduceMotion ? false : 'hidden'}
        animate="visible"
        className="mx-auto flex min-h-[110svh] max-w-[1100px] flex-col justify-center px-5 pt-32 pb-24 sm:px-8 sm:pt-40 sm:pb-32"
      >
        <div className="grid items-center gap-12 lg:grid-cols-[1.25fr_0.75fr] lg:gap-16">
          <div>
            <motion.p
              variants={item}
              className="mb-8 inline-flex w-fit items-center gap-2.5 rounded-full border border-accent/30 bg-surface/80 px-3.5 py-1.5 text-xs font-medium tracking-wide text-fg-muted backdrop-blur"
            >
              <span className="relative flex size-2">
                <span className="absolute inline-flex size-full animate-ping rounded-full bg-accent opacity-70 motion-reduce:animate-none" />
                <span className="relative inline-flex size-2 rounded-full bg-accent" />
              </span>
              {site.availability}
            </motion.p>

            <motion.h1
              variants={item}
              className="text-5xl leading-[1.03] font-semibold text-fg sm:text-6xl lg:text-7xl"
            >
              {site.hero.line1}
              <br />
              <span className="bg-linear-to-r from-[#0a1a33] via-[#1d3d6e] to-[#3a5a8c] bg-clip-text text-transparent dark:from-white dark:via-[#dbe4f2] dark:to-[#8fa6c8]">
                {site.hero.line2}
              </span>
            </motion.h1>

            <motion.p
              variants={item}
              className="mt-7 max-w-2xl text-lg leading-relaxed text-fg-muted sm:text-xl sm:leading-relaxed"
            >
              {site.tagline}
            </motion.p>

            <motion.div variants={item} className="mt-10 flex flex-wrap items-center gap-4">
              <ButtonLink href="#projects" className="px-7 py-3.5 text-base">
                View my work
                <span aria-hidden="true">→</span>
              </ButtonLink>
              <ButtonLink href="#contact" variant="secondary" className="px-7 py-3.5 text-base">
                Get in touch
              </ButtonLink>
            </motion.div>
          </div>

          <motion.div variants={item} className="flex justify-center lg:justify-end">
            <div className="relative w-64 sm:w-72 lg:w-full lg:max-w-[340px]">
              <div
                aria-hidden="true"
                className="absolute -inset-3 -z-10 rounded-[2rem] bg-linear-to-tr from-[#13294b]/15 via-transparent to-[#13294b]/10 blur-xl dark:from-white/15 dark:via-transparent dark:to-[#3a5a8c]/30"
              />
              <img
                src="/joseph.jpg"
                alt={site.name}
                width={680}
                height={850}
                className="aspect-[4/5] w-full rounded-3xl border border-border object-cover object-top shadow-2xl shadow-[#07142b]/15 ring-1 ring-white/60 dark:border-white/15 dark:shadow-black/50 dark:ring-white/10"
              />
            </div>
          </motion.div>
        </div>

        <motion.a
          variants={item}
          href="#about"
          aria-label="Scroll to About section"
          className="mt-16 inline-flex w-fit items-center gap-2 text-xs font-medium tracking-widest text-fg-muted uppercase transition-colors hover:text-accent lg:mt-20"
        >
          <span>Scroll to explore</span>
          <span aria-hidden="true">↓</span>
        </motion.a>
      </motion.div>
    </section>
  )
}
