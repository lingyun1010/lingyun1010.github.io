import { About } from './components/About';
import { ArchitectureMap } from './components/ArchitectureMap';
import { Contact } from './components/Contact';
import { Hero } from './components/Hero';
import { MemoryVialPlaceholder } from './components/MemoryVialPlaceholder';
import { ProjectSpellbook } from './components/ProjectSpellbook';
import { Skills } from './components/Skills';

export default function App() {
  return (
    <main className="min-h-screen overflow-hidden bg-[#25283c] text-ink-900">
      <div className="starscape" aria-hidden="true" />
      <div className="ambient-ink" aria-hidden="true" />
      <div className="relative mx-auto max-w-7xl px-3 py-3 sm:px-6 sm:py-5 lg:px-8">
        <div className="paper-shell">
          <Hero />
          <About />
          <MemoryVialPlaceholder />
          <ProjectSpellbook />
          <Skills />
          <ArchitectureMap />
          <Contact />
        </div>
      </div>
    </main>
  );
}
