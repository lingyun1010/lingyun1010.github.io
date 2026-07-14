import { projects } from '../data/projects';
import { ProjectCard } from './ProjectCard';
import { Section } from './Section';

export function ProjectSpellbook() {
  return (
    <Section id="projects" eyebrow="Case Files" title="Applied AI Work Under Investigation">
      <div className="case-file-stack">
        {projects.map((project) => (
          <ProjectCard key={project.name} project={project} />
        ))}
      </div>
    </Section>
  );
}
