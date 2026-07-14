import { Section } from './Section';

export function MemoryVialPlaceholder() {
  return (
    <Section id="memory-vial" eyebrow="Memory Vial Teaser" title="Future Interactive Reveal">
      <div className="memory-teaser grid items-center gap-8 lg:grid-cols-[0.78fr_1.22fr]">
        <div className="memory-vial-card" aria-label="Interactive memory vial teaser">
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
        </div>
        <div className="ink-panel">
          <p className="font-display text-3xl text-ink-900">Memory Vial Reveal</p>
          <p className="mt-3 text-lg leading-8 text-ink-700">
            A future interactive reveal will unfold my AI engineering journey from this memory.
          </p>
          <p className="mt-3 leading-7 text-ink-700">
            For now, the vial acts as a polished teaser: a quiet artifact in the notebook that hints at the
            next chapter without hiding any important project information.
          </p>
          {/* TODO: Phase 3: implement click → shake → crack → smoke → parchment reveal animation. */}
        </div>
      </div>
    </Section>
  );
}
