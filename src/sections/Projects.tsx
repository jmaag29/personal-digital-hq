import { Section } from '../components/layout/Section'
import { Reveal } from '../components/ui/Reveal'
import { projects } from '../content/projects'
import { ProjectCard } from './ProjectCard'

export function Projects() {
  return (
    <Section
      id="projects"
      eyebrow="Projects"
      title="Selected work"
      description="A few things I've built recently, from polished products to small tools that scratch an itch."
    >
      <div className="grid gap-5 md:grid-cols-2">
        {projects.map((project, index) => (
          <Reveal
            key={project.title}
            delay={(index % 2) * 0.08}
            className={project.featured ? 'md:col-span-2' : undefined}
          >
            <ProjectCard project={project} />
          </Reveal>
        ))}
      </div>
    </Section>
  )
}
