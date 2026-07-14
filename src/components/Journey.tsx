import { journeySteps } from '../data/journey';
import { Section } from './Section';

export function Journey() {
  return (
    <Section id="journey" eyebrow="AI Engineering Journey" title="Versioned Path Into Applied GenAI">
      <ol className="journey-timeline" aria-label="AI engineering journey phases">
        {journeySteps.map((step) => (
          <li className="journey-step" key={step.phase}>
            <p className="journey-phase">{step.phase}</p>
            <h3>{step.title}</h3>
            <p>{step.note}</p>
          </li>
        ))}
      </ol>
    </Section>
  );
}
