import type { Project } from '../data/projects';

type ProjectCardProps = {
  project: Project;
};

export function ProjectCard({ project }: ProjectCardProps) {
  return (
    <article className="project-card">
      <div className="screenshot-placeholder">
        <span className="case-file-mark">Case File</span>
        <span className="case-file-title">{project.subtitle}</span>
      </div>
      <div className="space-y-5">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-oxblood">Spellbook entry</p>
          <h3 className="mt-2 font-display text-3xl text-ink-900">{project.name}</h3>
        </div>
        <dl className="space-y-4 text-sm leading-6 text-ink-700">
          <div>
            <dt className="card-label">Problem</dt>
            <dd>{project.problem}</dd>
          </div>
          <div>
            <dt className="card-label">What I Built</dt>
            <dd>{project.built}</dd>
          </div>
          <div>
            <dt className="card-label">Tech / Concepts</dt>
            <dd className="mt-2 flex flex-wrap gap-2">
              {project.tech.map((item) => (
                <span className="skill-chip" key={item}>
                  {item}
                </span>
              ))}
            </dd>
          </div>
          <div>
            <dt className="card-label">Current Status</dt>
            <dd>{project.status}</dd>
          </div>
          <div>
            <dt className="card-label">Interview Value</dt>
            <dd>{project.interviewValue}</dd>
          </div>
        </dl>
        <a className="text-link" href={project.githubUrl}>
          View GitHub repo
        </a>
      </div>
    </article>
  );
}
