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
  name: 'Joseph Maag',
  initials: 'JM',
  role: 'Account Executive & AI Builder',
  location: 'United States',
  availability: 'Open to connecting',
  hero: {
    line1: "I didn't start my career in tech.",
    line2: "Now I can't stop building.",
  },
  tagline:
    "I'm Joseph Maag—a SaaS Account Executive who discovered an unexpected love for technology and tech through Grok Bot. Now I build AI agents, automate real work, and explore what's possible.",
  email: 'Jmaag29@gmail.com',
  // Replace with your public Google Drive, Dropbox, or /resume.pdf link
  resumeUrl: '/Joseph_Maag_Resume_Updated.pdf',
  about: [
    "I didn't start my career in technology, and building with code and AI agents is relatively new for me. Then Grok Bot completely flipped a switch—opening up a love for technology, AI agents, and workflow automation that I didn't know I had in me.",
    "By background, I'm a B2B sales and brand professional. As an Account Executive in SaaS, I manage full sales cycles and have consistently exceeded sales targets. Previously, I was a Brand Manager at a commercial printer, where I developed strategic brand plans, built custom online stores and websites for major corporations and sports teams, and drove market share and revenue growth.",
    "Today I'm channeling that curiosity into real tools—running daily AI agents for sales outreach, lead research, and personal productivity, and using Grok bots to research, scan, translate, and coordinate with lawyers on my Polish dual citizenship by descent. Outside of work, I travel the world and organize trips for friends and family.",
  ],
  facts: [
    { label: 'Role', value: 'Account Executive (SaaS)' },
    { label: 'Track record', value: 'Successful sales professional' },
    { label: 'Focus', value: 'B2B sales, branding & AI agents' },
    { label: 'Current project', value: 'Polish dual citizenship by descent' },
  ] satisfies Fact[],
  nav: [
    { label: 'About', href: '#about' },
    { label: 'Projects', href: '#projects' },
    { label: 'JM Capital', href: '#jm-capital' },
    { label: 'Skills', href: '#skills' },
    { label: 'Trip Planner', href: '#trip-planner' },
    { label: 'Contact', href: '#contact' },
  ] satisfies NavLink[],
  socials: [
    {
      label: 'LinkedIn',
      href: 'https://www.linkedin.com/in/joseph-maag-335517169',
      handle: 'in/joseph-maag',
    },
    { label: 'X', href: 'https://x.com/MaagJoe', handle: '@MaagJoe' },
  ] satisfies SocialLink[],
} as const
