import { Section } from './Section';

export function MemoryVialPlaceholder() {
  return (
    <Section eyebrow="Memory Vial Reveal" title="Project Journey Placeholder">
      <div className="grid items-center gap-6 lg:grid-cols-[0.78fr_1.22fr]">
        <div className="memory-vial-card" aria-label="Static memory vial placeholder">
          <div className="vial-neck" />
          <div className="vial-glass">
            <div className="vial-shine" />
            <div className="vial-liquid" />
          </div>
        </div>
        <div className="ink-panel">
          <p className="font-display text-2xl text-ink-900">An interactive project journey reveal will be added here.</p>
          <p className="mt-3 leading-7 text-ink-700">
            This section is intentionally static in the foundation phase so the site remains fast, deployable,
            and easy to iterate.
          </p>
          {/* Future phase: replace this placeholder with a MemoryVialReveal component that handles the complex vial-breaking project reveal animation. */}
        </div>
      </div>
    </Section>
  );
}
