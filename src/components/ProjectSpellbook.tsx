import { projects } from '../data/projects';
import { ProjectCard } from './ProjectCard';
import { Section } from './Section';

export function ProjectSpellbook() {
  return (
    <Section id="projects" eyebrow="Project Spellbook" title="Applied AI Work in Progress">
      <div className="grid gap-6">
        {projects.map((project) => (
          <ProjectCard key={project.name} project={project} />
        ))}
      </div>
    </Section>
  );
}
