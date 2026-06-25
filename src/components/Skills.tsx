import { skillGroups } from '../data/skills';
import { Section } from './Section';

export function Skills() {
  return (
    <Section eyebrow="Technical Skills" title="Practical Systems Toolkit">
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {skillGroups.map((group) => (
          <article className="ink-panel" key={group.title}>
            <h3 className="font-display text-2xl text-ink-900">{group.title}</h3>
            <ul className="mt-4 space-y-2">
              {group.skills.map((skill) => (
                <li className="flex gap-2 text-sm leading-6 text-ink-700" key={skill}>
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-brass" />
                  <span>{skill}</span>
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </Section>
  );
}
