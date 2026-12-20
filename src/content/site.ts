export interface NavLink {
  label: string
  href: `#${string}`
}

export interface SocialLink {
  label: string
  href: string
  handle: string
}

export interface Fact {
  label: string
  value: string
}

export const site = {
  name: 'Joe Maag',
  initials: 'JM',
  role: 'Software Engineer',
  location: 'United States',
  availability: 'Open to new projects',
  tagline: 'I design and build thoughtful digital products that are fast, accessible, and a pleasure to use.',
  email: 'hello@example.com',
  about: [
    "I'm a software engineer who enjoys working where product, design, and engineering meet. I like turning fuzzy ideas into clear, well-crafted tools that people actually want to use.",
    'Most of my work lives on the web: interfaces built with React and TypeScript, backed by pragmatic APIs and a strong focus on performance, accessibility, and maintainability.',
    "When I'm not shipping, I'm usually tinkering with side projects, reading about systems design, or exploring new tools worth adding to the kit.",
  ],
  facts: [
    { label: 'Focus', value: 'Web & product engineering' },
    { label: 'Based in', value: 'United States' },
    { label: 'Currently', value: 'Building this HQ' },
    { label: 'Interests', value: 'Design systems, DX, automation' },
  ] satisfies Fact[],
  nav: [
    { label: 'About', href: '#about' },
    { label: 'Projects', href: '#projects' },
    { label: 'Skills', href: '#skills' },
    { label: 'Contact', href: '#contact' },
  ] satisfies NavLink[],
  socials: [
    { label: 'GitHub', href: 'https://github.com/', handle: '@yourhandle' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/', handle: 'in/yourhandle' },
    { label: 'X', href: 'https://x.com/', handle: '@yourhandle' },
  ] satisfies SocialLink[],
} as const
