export function Hero() {
  return (
    <section className="relative isolate grid min-h-[calc(100vh-2rem)] items-center gap-10 px-5 py-12 sm:px-8 lg:grid-cols-[1.08fr_0.92fr] lg:px-12">
      <div className="map-lines" aria-hidden="true" />
      <div className="relative z-10 max-w-3xl">
        <p className="eyebrow">Sydney, Australia</p>
        <h1 className="font-display text-5xl leading-tight text-ink-900 sm:text-6xl lg:text-7xl">
          Lingyun Zhao
        </h1>
        <p className="mt-5 font-display text-2xl leading-snug text-oxblood sm:text-3xl">
          Full-stack Software Engineer → Applied GenAI Engineer
        </p>
        <p className="mt-6 max-w-2xl text-lg leading-8 text-ink-700">
          I build practical AI product foundations: retrieval-aware systems, structured knowledge workflows,
          data-backed dashboards, and full-stack interfaces that make GenAI useful without overclaiming what
          the model should do.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <a className="primary-button" href="#projects">
            View Projects
          </a>
          <a className="secondary-button" href="https://github.com/lingyun1010" aria-label="GitHub profile">
            GitHub
          </a>
          <a
            className="secondary-button"
            href="https://www.linkedin.com/in/lingyun-zhao-syd"
            aria-label="LinkedIn profile"
          >
            LinkedIn
          </a>
        </div>
      </div>
      <div className="relative z-10 mx-auto w-full max-w-md lg:max-w-lg" aria-hidden="true">
        <div className="notebook-emblem">
          <div className="emblem-orbit" />
          <div className="emblem-page">
            <span className="emblem-sigil">AI</span>
            <div className="emblem-rule" />
            <div className="emblem-rule short" />
            <div className="emblem-sketch">
              <span>Router</span>
              <span>RAG</span>
              <span>UX</span>
            </div>
          </div>
        </div>
      </div>
      <div className="absolute bottom-6 left-5 right-5 z-10 h-px bg-ink-700/20 sm:left-8 sm:right-8 lg:left-12 lg:right-12" />
    </section>
  );
}
