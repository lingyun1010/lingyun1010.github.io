import { useState } from 'react';
import type { Project } from '../data/projects';

type ProjectCardProps = {
  project: Project;
};

export function ProjectCard({ project }: ProjectCardProps) {
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <article className={`project-card ${isExpanded ? 'is-expanded' : ''}`}>
      <div className="screenshot-placeholder">
        <span className="case-file-mark">Case File {project.caseNumber}</span>
        <span className="case-file-title">{project.subtitle}</span>
        <span className="case-file-thread" aria-hidden="true" />
      </div>
      <div className="space-y-5">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-oxblood">Archive dossier</p>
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
          <div className="case-extra">
            <dt className="card-label">Architecture / workflow</dt>
            <dd>{project.architecture}</dd>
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
        <div className="case-actions">
          <button
            aria-expanded={isExpanded}
            className="case-toggle"
            onClick={() => setIsExpanded((current) => !current)}
            type="button"
          >
            {isExpanded ? 'Condense dossier' : 'Inspect workflow'}
          </button>
          <a className="text-link" href={project.githubUrl}>
            View GitHub repo
          </a>
        </div>
      </div>
    </article>
  );
}
