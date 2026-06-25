import { Section } from './Section';

export function Contact() {
  return (
    <Section eyebrow="Contact" title="Open to Applied AI Engineering Roles">
      <div className="grid gap-6 lg:grid-cols-[1fr_0.9fr]">
        <div className="ink-panel">
          <p className="text-lg leading-8 text-ink-700">
            I am Sydney-based and open to AI Engineer, Applied AI Engineer, GenAI Engineer, AI Product
            Engineer, and Full-stack AI Engineer opportunities where strong software engineering meets
            practical GenAI product work.
          </p>
        </div>
        <div className="ink-panel">
          <ul className="space-y-3 text-ink-700">
            <li>
              <span className="card-label">LinkedIn</span>
              <a className="text-link ml-2" href="https://www.linkedin.com/in/lingyun-zhao-syd">
                linkedin.com/in/lingyun-zhao-syd
              </a>
            </li>
            <li>
              <span className="card-label">GitHub</span>
              <a className="text-link ml-2" href="https://github.com/lingyun1010">
                github.com/lingyun1010
              </a>
            </li>
            <li>
              <span className="card-label">Email</span>
              <a className="text-link ml-2" href="mailto:hello@example.com">
                placeholder
              </a>
            </li>
          </ul>
        </div>
      </div>
    </Section>
  );
}
