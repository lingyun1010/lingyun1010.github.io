import { Section } from './Section';

export function About() {
  return (
    <Section eyebrow="About" title="Engineer First, Applied AI Next">
      <div className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
        <div className="ink-panel">
          <p className="font-display text-2xl text-ink-900">PhD in Computer Vision</p>
          <p className="mt-3 leading-7 text-ink-700">
            My research background comes from Queen Mary University of London, where I built a deep foundation
            in visual intelligence, experimentation, and technical communication.
          </p>
        </div>
        <div className="ink-panel">
          <p className="font-display text-2xl text-ink-900">7+ Years Software and Big Data Engineering</p>
          <p className="mt-3 leading-7 text-ink-700">
            I bring full-stack and data engineering experience from the UK across Java, JavaScript, React, REST
            APIs, AWS, Docker, PostgreSQL, Solr, testing, deployment, and production-minded engineering habits.
          </p>
          <p className="mt-4 leading-7 text-ink-700">
            I am now positioning that experience toward AI Engineer, GenAI Engineer, Applied AI Engineer,
            AI Product Engineer, and Full-stack AI Engineer roles, with a focus on grounded systems rather than
            inflated claims.
          </p>
        </div>
      </div>
    </Section>
  );
}
