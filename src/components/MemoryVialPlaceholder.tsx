import { useState } from 'react';
import { Section } from './Section';

const journeyPhases = [
  'Phase 0: Full-stack and big data engineering foundation',
  'Phase 1: E-commerce RAG customer support agent',
  'Phase 2: TikTok content intelligence system',
  'Phase 3: Store2Knowledge reusable workflow',
  'Next: ReAct-like analyst chat, evaluation, observability and production readiness',
];

export function MemoryVialPlaceholder() {
  const [isRevealed, setIsRevealed] = useState(false);

  return (
    <Section id="memory-vial" eyebrow="Memory Vial" title="AI Engineering Journey">
      <div className={`memory-teaser memory-reveal ${isRevealed ? 'is-revealed' : ''}`}>
        <button
          aria-expanded={isRevealed}
          className="memory-vial-card"
          data-testid="memory-vial-reveal"
          onClick={() => setIsRevealed(true)}
          type="button"
        >
          <span className="vial-particle one" />
          <span className="vial-particle two" />
          <span className="vial-particle three" />
          <div className="vial-aura" />
          <div className="vial-neck">
            <span />
          </div>
          <div className="vial-glass">
            <div className="vial-smoke smoke-one" />
            <div className="vial-smoke smoke-two" />
            <div className="vial-shine" />
            <div className="vial-liquid">
              <span />
            </div>
          </div>
          <span className="mt-5 font-mono text-sm font-bold uppercase tracking-[0.18em] text-ink-700">
            {isRevealed ? 'Memory opened' : 'Click vial to reveal'}
          </span>
        </button>
        <div className="memory-parchment" aria-live="polite">
          <p className="card-label">{isRevealed ? 'Parchment decoded' : 'Closed archive note'}</p>
          <p className="mt-3 font-display text-3xl text-ink-900">
            {isRevealed ? 'AI Engineering Journey' : 'The vial is sealed.'}
          </p>
          {isRevealed ? (
            <ol className="mt-5 grid gap-3">
              {journeyPhases.map((phase) => (
                <li key={phase}>{phase}</li>
              ))}
            </ol>
          ) : (
            <p className="mt-4 leading-7 text-ink-700">
              Open the memory vial to reveal the staged path from engineering foundation to applied GenAI systems.
            </p>
          )}
          {/* TODO: Phase 4: add shake -> crack -> shatter -> smoke -> parchment reveal. */}
        </div>
      </div>
    </Section>
  );
}
