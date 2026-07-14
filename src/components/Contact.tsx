import { Section } from './Section';

export function Contact() {
  return (
    <Section id="contact" eyebrow="Terminal Contact" title="Open to Applied AI Engineering Roles">
      <div className="terminal-contact">
        <div className="terminal-bar" aria-hidden="true">
          <span />
          <span />
          <span />
        </div>
        <p className="terminal-prompt">$ cat contact.md</p>
        <dl>
          <div>
            <dt>GitHub</dt>
            <dd>
              <a className="text-link" href="https://github.com/lingyun1010">
                https://github.com/lingyun1010
              </a>
            </dd>
          </div>
          <div>
            <dt>Location</dt>
            <dd>Sydney, Australia</dd>
          </div>
          <div>
            <dt>Target roles</dt>
            <dd>AI Engineer, GenAI Engineer, Applied AI Engineer, AI Product Engineer, Full-stack AI Engineer</dd>
          </div>
          <div>
            <dt>LinkedIn</dt>
            <dd>
              <a className="text-link" href="https://www.linkedin.com/in/lingyun-zhao-syd">
                linkedin.com/in/lingyun-zhao-syd
              </a>
            </dd>
          </div>
          <div>
            <dt>Email</dt>
            <dd>
              <a className="text-link" href="mailto:hello@example.com">
                placeholder
              </a>
            </dd>
          </div>
        </dl>
      </div>
    </Section>
  );
}
