import { Section } from '../components/layout/Section'
import { Card } from '../components/ui/Card'
import { Reveal } from '../components/ui/Reveal'
import { Tag } from '../components/ui/Tag'

interface Initiative {
  title: string
  status: string
  summary: string
  tags: string[]
}

const initiatives: Initiative[] = [
  {
    title: 'Trading Dashboard',
    status: 'In development',
    summary:
      'A unified workspace for monitoring watchlists, market regimes, and position context without jumping across disconnected tabs.',
    tags: ['Dashboard', 'Watchlists', 'Workflows'],
  },
  {
    title: 'Signal Analysis',
    status: 'Prototype',
    summary:
      'Structured pipelines for organizing technical, macro, and sentiment inputs into repeatable review checklists.',
    tags: ['Signals', 'Data Pipelines', 'Analysis'],
  },
  {
    title: 'Automated Research',
    status: 'Research',
    summary:
      'AI agent workflows that scan filings, earnings transcripts, and news catalysts to produce concise daily research briefs.',
    tags: ['AI Agents', 'Research', 'Automation'],
  },
]

interface Milestone {
  phase: string
  title: string
  status: 'Completed' | 'Active' | 'Next'
  description: string
}

const milestones: Milestone[] = [
  {
    phase: '01',
    title: 'Research Agent',
    status: 'Completed',
    description:
      'Initial agent build for scanning earnings transcripts, filings, and market news into structured notes.',
  },
  {
    phase: '02',
    title: 'Signal Analysis Workflow',
    status: 'Completed',
    description:
      'Prototype pipeline for organizing technical, macro, and sentiment inputs into a repeatable setup review.',
  },
  {
    phase: '03',
    title: 'Daily Brief Automation',
    status: 'Completed',
    description:
      'Automated morning summary compiling overnight catalysts, watchlist updates, and key calendar events.',
  },
  {
    phase: '04',
    title: 'Dashboard Prototype',
    status: 'Active',
    description:
      'Internal trading-floor view bringing watchlists, agent briefs, and market context into one workspace.',
  },
  {
    phase: '05',
    title: 'Backtesting Framework',
    status: 'Active',
    description:
      'Structured historical review process for testing rule consistency and documenting workflow edge cases.',
  },
  {
    phase: '06',
    title: 'Ongoing Agent Experiments',
    status: 'Next',
    description:
      'Continuous refinement of multi-agent coordination, prompt evaluation, and new research tooling.',
  },
]

export function JmCapital() {
  return (
    <Section
      id="jm-capital"
      eyebrow="JM Capital"
      title="AI Trading Team"
      description="An independent initiative focused on building AI-powered trading workflows, structured market analysis, and automated research tools."
    >
      <div className="grid gap-5 md:grid-cols-3">
        {initiatives.map((item, index) => (
          <Reveal key={item.title} delay={index * 0.08}>
            <Card className="flex h-full flex-col justify-between transition-all duration-300 hover:-translate-y-1 hover:border-accent/40 hover:shadow-[0_12px_36px_-12px_var(--glow)]">
              <div>
                <span className="font-mono text-[11px] font-medium tracking-[0.14em] text-fg-muted uppercase">
                  {item.status}
                </span>
                <h3 className="mt-3 text-lg font-semibold tracking-tight text-fg">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-fg-muted">{item.summary}</p>
              </div>
              <ul className="mt-5 flex flex-wrap gap-2">
                {item.tags.map((tag) => (
                  <li key={tag}>
                    <Tag>{tag}</Tag>
                  </li>
                ))}
              </ul>
            </Card>
          </Reveal>
        ))}
      </div>

      <div className="mt-14">
        <Reveal>
          <div className="mb-6 flex items-center gap-3">
            <h3 className="font-mono text-xs font-medium tracking-[0.18em] text-fg-muted uppercase">
              Process &amp; Milestones
            </h3>
            <span
              aria-hidden="true"
              className="h-px flex-1 bg-linear-to-r from-border via-accent/30 to-transparent"
            />
          </div>
        </Reveal>

        <ol className="relative space-y-4 before:pointer-events-none before:absolute before:top-3 before:bottom-3 before:left-[15px] before:w-px before:bg-linear-to-b before:from-accent/60 before:via-border before:to-transparent sm:space-y-5">
          {milestones.map((milestone, index) => (
            <Reveal key={milestone.title} delay={index * 0.05}>
              <li className="relative pl-11">
                <span
                  aria-hidden="true"
                  className={
                    milestone.status === 'Active'
                      ? 'absolute top-5 left-[9px] size-3.5 rounded-full border-2 border-accent bg-bg shadow-[0_0_12px_var(--glow-strong)]'
                      : milestone.status === 'Completed'
                        ? 'absolute top-5 left-[10px] size-3 rounded-full bg-accent shadow-[0_0_10px_var(--glow)]'
                        : 'absolute top-5 left-[10px] size-3 rounded-full border border-border bg-surface'
                  }
                />
                <Card className="p-4 sm:p-5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-baseline gap-2.5">
                      <span className="font-mono text-xs text-fg-muted">{milestone.phase}</span>
                      <h4 className="text-base font-semibold tracking-tight text-fg">
                        {milestone.title}
                      </h4>
                    </div>
                    <Tag className="px-2.5 py-0.5 font-mono text-[10px] tracking-wider uppercase">
                      {milestone.status}
                    </Tag>
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-fg-muted">
                    {milestone.description}
                  </p>
                </Card>
              </li>
            </Reveal>
          ))}
        </ol>
      </div>
    </Section>
  )
}
