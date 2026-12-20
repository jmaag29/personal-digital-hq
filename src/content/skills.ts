export interface SkillGroup {
  title: string
  description: string
  skills: string[]
}

export const skillGroups: SkillGroup[] = [
  {
    title: 'Sales & CRM',
    description: 'Running full-cycle B2B deals, growing accounts, and keeping pipelines tight.',
    skills: ['B2B Sales', 'Lead Generation', 'Account Management', 'Dynamics 365', 'CRM Systems'],
  },
  {
    title: 'Brand & Marketing',
    description: 'Building brand strategy, online stores, and campaigns that grow market share.',
    skills: ['Brand Strategy', 'Marketing', 'E-commerce / Online Stores', 'Brand Promotion'],
  },
  {
    title: 'AI & Automation',
    description: 'Building agent-driven workflows for research, outreach, and daily ops.',
    skills: ['Grok Bot', 'Claude', 'Grok Build'],
  },
]
