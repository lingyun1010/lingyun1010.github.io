import { useState } from 'react';
import { archivistQuestions } from '../data/archivist';
import { Section } from './Section';

export function AskArchivist() {
  const [activeIndex, setActiveIndex] = useState(0);
  const active = archivistQuestions[activeIndex];

  return (
    <Section id="archivist" eyebrow="Ask the Archivist" title="AI Project Archivist">
      <div className="archivist-panel">
        <div className="archivist-console" aria-label="Curated AI project archivist questions">
          <div className="terminal-bar" aria-hidden="true">
            <span />
            <span />
            <span />
          </div>
          <p className="terminal-prompt">archive.assistant / curated answers</p>
          <div className="archivist-questions" role="tablist" aria-label="Preset questions">
            {archivistQuestions.map((item, index) => (
              <button
                aria-controls="archivist-answer"
                aria-selected={activeIndex === index}
                className="archivist-question"
                key={item.question}
                onClick={() => setActiveIndex(index)}
                role="tab"
                type="button"
              >
                {item.question}
              </button>
            ))}
          </div>
        </div>
        <article className="archivist-answer" id="archivist-answer" key={active.question} role="tabpanel">
          <p className="card-label">Selected archive note</p>
          <h3>{active.question}</h3>
          <p>{active.answer}</p>
        </article>
      </div>
    </Section>
  );
}
