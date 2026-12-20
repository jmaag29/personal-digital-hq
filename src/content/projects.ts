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
    title: 'Personal Digital HQ',
    summary:
      'This site: a fast, themeable single-page home base built with React, TypeScript, Tailwind CSS, and Motion.',
    tags: ['React', 'TypeScript', 'Tailwind', 'Motion'],
    year: '2026',
    links: { source: 'https://github.com/' },
    featured: true,
  },
  {
    title: 'Habit Ledger',
    summary:
      'A minimal habit tracker with streaks, offline support, and a keyboard-first interface designed for daily use.',
    tags: ['PWA', 'IndexedDB', 'React'],
    year: '2025',
    links: { live: 'https://example.com/', source: 'https://github.com/' },
  },
  {
    title: 'Snippet Vault',
    summary:
      'A searchable library for code snippets and prompts, with tagging, fuzzy search, and one-click copy.',
    tags: ['TypeScript', 'Vite', 'Search'],
    year: '2025',
    links: { source: 'https://github.com/' },
  },
  {
    title: 'Release Radar',
    summary:
      'A small automation that watches dependencies across repos and posts a weekly digest of notable updates.',
    tags: ['Node.js', 'Automation', 'GitHub API'],
    year: '2024',
    links: { source: 'https://github.com/' },
  },
  {
    title: 'Quiet Focus',
    summary:
      'A distraction-free focus timer with ambient soundscapes, session history, and gentle end-of-session nudges.',
    tags: ['React', 'Web Audio', 'Animation'],
    year: '2024',
    links: { live: 'https://example.com/' },
  },
]
