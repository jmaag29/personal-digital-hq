export interface SkillGroup {
  title: string
  description: string
  skills: string[]
}

export const skillGroups: SkillGroup[] = [
  {
    title: 'Frontend',
    description: 'Interfaces that feel fast and stay maintainable.',
    skills: ['React', 'TypeScript', 'Tailwind CSS', 'Motion', 'Accessibility', 'Vite'],
  },
  {
    title: 'Backend & Data',
    description: 'Pragmatic services and the data behind them.',
    skills: ['Node.js', 'REST & GraphQL', 'PostgreSQL', 'SQLite', 'Serverless'],
  },
  {
    title: 'Tooling & Practice',
    description: 'The habits that keep projects shipping.',
    skills: ['Git', 'CI/CD', 'Testing', 'Performance', 'Design systems', 'AI-assisted dev'],
  },
]
