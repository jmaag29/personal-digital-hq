import { Section } from '../components/layout/Section'
import { Card } from '../components/ui/Card'
import { Reveal } from '../components/ui/Reveal'
import { Tag } from '../components/ui/Tag'
import { skillGroups } from '../content/skills'

export function Skills() {
  return (
    <Section
      id="skills"
      eyebrow="Skills"
      title="Tools of the trade"
      description="The stack I reach for most often, and the practices that keep work moving."
    >
      <div className="grid gap-5 md:grid-cols-3">
        {skillGroups.map((group, index) => (
          <Reveal key={group.title} delay={index * 0.08} className="h-full">
            <Card className="h-full">
              <h3 className="text-lg font-semibold text-fg">{group.title}</h3>
              <p className="mt-1.5 text-sm text-fg-muted">{group.description}</p>
              <ul className="mt-5 flex flex-wrap gap-2">
                {group.skills.map((skill) => (
                  <li key={skill}>
                    <Tag className="px-3 py-1 text-sm">{skill}</Tag>
                  </li>
                ))}
              </ul>
            </Card>
          </Reveal>
        ))}
      </div>
    </Section>
  )
}
