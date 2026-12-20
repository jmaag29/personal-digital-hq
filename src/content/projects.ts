export interface Project {
  title: string
  summary: string
  tags: string[]
  year: string
  links: {
    live?: string
    source?: string
  }
  featured?: boolean
}

export const projects: Project[] = [
  {
    title: 'Brand & Marketing in Commercial Printing',
    summary:
      'Developed strategic brand plans and built custom online stores and websites for major corporations and sports teams at a commercial printer. Closed deals averaging $50k while growing market share.',
    tags: ['Branding', 'Marketing', 'E-commerce', 'Strategy'],
    year: 'Commercial printing',
    links: {},
    featured: true,
  },
  {
    title: 'Polish Passport by Descent',
    summary:
      'Using Grok bots to research historical records, scan and translate documents, and coordinate with lawyers to obtain Polish dual citizenship.',
    tags: ['Grok Bot', 'Research', 'Automation'],
    year: 'Ongoing',
    links: {},
  },
  {
    title: 'AI Agent Workflows',
    summary:
      'Designing and running daily AI agents for sales outreach, lead research, content creation, and personal productivity.',
    tags: ['Grok', 'Claude', 'Automation'],
    year: 'Ongoing',
    links: {},
  },
]
