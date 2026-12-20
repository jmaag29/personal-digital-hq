import { Section } from '../components/layout/Section'
import { Card } from '../components/ui/Card'
import { Reveal } from '../components/ui/Reveal'
import { site } from '../content/site'

export function About() {
  return (
    <Section id="about" eyebrow="About" title="A little about me">
      <div className="grid gap-10 md:grid-cols-[1.4fr_1fr] md:gap-14">
        <div className="space-y-5 text-lg leading-relaxed text-fg-muted">
          {site.about.map((paragraph, index) => (
            <Reveal key={paragraph} delay={index * 0.08}>
              <p>{paragraph}</p>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.15}>
          <Card className="p-0">
            <dl className="divide-y divide-border">
              {site.facts.map((fact) => (
                <div key={fact.label} className="flex items-baseline justify-between gap-6 px-6 py-4">
                  <dt className="text-sm text-fg-muted">{fact.label}</dt>
                  <dd className="text-right text-sm font-medium text-fg">{fact.value}</dd>
                </div>
              ))}
            </dl>
          </Card>
        </Reveal>
      </div>
    </Section>
  )
}
