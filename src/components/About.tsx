import { Section } from './Section';

export function About() {
  return (
    <Section id="profile" eyebrow="Profile Dossier" title="Lingyun Zhao">
      <div className="profile-dossier">
        <div>
          <p className="font-display text-3xl text-ink-900">Full-stack engineer building Applied GenAI systems</p>
          <p className="mt-3 text-lg leading-8 text-ink-700">Sydney, Australia</p>
        </div>
        <dl>
          <div>
            <dt>Research foundation</dt>
            <dd>PhD in Computer Vision</dd>
          </div>
          <div>
            <dt>Engineering experience</dt>
            <dd>7+ years software / big data engineering experience</dd>
          </div>
          <div>
            <dt>Current focus</dt>
            <dd>RAG, LLM routing, structured knowledge, dashboards, APIs and human-in-the-loop workflows</dd>
          </div>
        </dl>
      </div>
    </Section>
  );
}
