import { useState } from 'react';
import { projects } from '../data/projects';
import { Section } from './Section';

export function ProjectSpellbook() {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeProject = projects[activeIndex];

  const renderProjectDetails = (project: typeof activeProject, isMobile = false) => (
    <article className={isMobile ? 'case-file-detail case-file-detail-mobile' : 'case-file-detail'} key={project.name}>
      <p className="card-label">Case File {project.caseNumber}</p>
      <h3>{project.subtitle}</h3>
      <p className="case-file-summary">{project.summary}</p>
      <dl>
        <div>
          <dt>Problem</dt>
          <dd>{project.problem}</dd>
        </div>
        <div>
          <dt>What I built</dt>
          <dd>{project.built}</dd>
        </div>
        <div>
          <dt>Architecture / workflow</dt>
          <dd>{project.architecture}</dd>
        </div>
        <div>
          <dt>Tech and concepts</dt>
          <dd className="case-tech-list">
            {project.tech.map((item) => (
              <span className="skill-chip" key={item}>
                {item}
              </span>
            ))}
          </dd>
        </div>
        <div>
          <dt>Current status</dt>
          <dd>{project.status}</dd>
        </div>
        <div>
          <dt>Interview value</dt>
          <dd>{project.interviewValue}</dd>
        </div>
      </dl>
      <a className="text-link" href={project.githubUrl}>
        View GitHub repo
      </a>
    </article>
  );

  return (
    <Section id="projects" eyebrow="Case Files" title="Applied AI Work Under Investigation">
      <div className="case-files-console">
        <div className="case-file-list" aria-label="Selectable case files">
          {projects.map((project, index) => (
            <div className="case-file-accordion-item" key={project.name}>
              <button
                aria-expanded={activeIndex === index}
                className="case-file-tile"
                onClick={() => setActiveIndex(index)}
                type="button"
              >
                <span className="card-label">Case File {project.caseNumber}</span>
                <strong>{project.subtitle}</strong>
                <small>{project.summary}</small>
              </button>
              {activeIndex === index && renderProjectDetails(project, true)}
            </div>
          ))}
        </div>

        {renderProjectDetails(activeProject)}
      </div>
    </Section>
  );
}
