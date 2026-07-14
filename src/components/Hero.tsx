export function Hero() {
  return (
    <section className="hero-page relative isolate grid min-h-[calc(100vh-2rem)] items-center gap-10 px-5 py-12 sm:px-8 lg:grid-cols-[1.08fr_0.92fr] lg:px-12">
      <div className="map-lines" aria-hidden="true" />
      <div className="hero-particles" aria-hidden="true">
        <span />
        <span />
        <span />
        <span />
        <span />
      </div>
      <div className="hero-copy relative z-10 min-w-0 max-w-3xl">
        <p className="eyebrow">Sydney, Australia · Applied AI Field Journal</p>
        <h1 className="font-display text-5xl leading-tight text-ink-900 sm:text-6xl lg:text-7xl">
          <span className="block sm:inline">Lingyun</span> <span className="block sm:inline">Zhao</span>
        </h1>
        <p className="hero-title-line mt-5 max-w-3xl font-display text-2xl leading-snug text-oxblood sm:text-4xl">
          Full-stack Engineer building Applied GenAI systems
        </p>
        <p className="mt-6 max-w-2xl text-lg leading-8 text-ink-700 sm:text-xl">
          PhD in Computer Vision, 7+ years engineering experience, now building practical AI systems with RAG,
          routing, structured knowledge and human-in-the-loop workflows.
        </p>
        <div className="hero-meta-row">
          <span>Sydney, Australia</span>
          <span>RAG</span>
          <span>Routing</span>
          <span>Dashboards</span>
        </div>
        <div className="mt-8 flex flex-wrap gap-3">
          <a className="primary-button" href="#projects">
            Open Case Files
          </a>
          <a className="secondary-button" href="#archivist">
            Ask the Archivist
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
      <div className="relative z-10 mx-auto min-w-0 w-full max-w-md lg:max-w-lg" aria-hidden="true">
        <div className="notebook-emblem">
          <div className="emblem-orbit" />
          <div className="emblem-orbit second" />
          <div className="emblem-page">
            <span className="emblem-sigil">AI</span>
            <p className="emblem-caption">systems notes</p>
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
      <div className="hero-scroll-mark" aria-hidden="true" />
    </section>
  );
}
