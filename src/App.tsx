import { useEffect, useRef, useState } from 'react';
import { About } from './components/About';
import { ArchitectureMap } from './components/ArchitectureMap';
import { AskArchivist } from './components/AskArchivist';
import { Contact } from './components/Contact';
import { Hero } from './components/Hero';
import { Journey } from './components/Journey';
import { LaunchScreen } from './components/LaunchScreen';
import { MemoryVialPlaceholder } from './components/MemoryVialPlaceholder';
import { ProjectSpellbook } from './components/ProjectSpellbook';
import { Skills } from './components/Skills';

export default function App() {
  const [isOpen, setIsOpen] = useState(false);
  const archiveRef = useRef<HTMLDivElement>(null);

  const openArchive = () => {
    setIsOpen(true);
    window.requestAnimationFrame(() => {
      archiveRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  };

  useEffect(() => {
    const sectionId = window.location.hash.slice(1);

    if (!sectionId) {
      return;
    }

    window.requestAnimationFrame(() => {
      document.getElementById(sectionId)?.scrollIntoView({ block: 'start' });
    });
  }, []);

  return (
    <main className="min-h-screen overflow-hidden bg-[#25283c] text-ink-900">
      <div className="starscape" aria-hidden="true" />
      <div className="ambient-ink" aria-hidden="true" />
      <div className="relative mx-auto max-w-7xl px-3 py-3 sm:px-6 sm:py-5 lg:px-8">
        <LaunchScreen onOpen={openArchive} />
        <div className={`paper-shell ${isOpen ? 'archive-open' : ''}`} ref={archiveRef}>
          <Hero />
          <About />
          <Journey />
          <ProjectSpellbook />
          <Skills />
          <ArchitectureMap />
          <AskArchivist />
          <MemoryVialPlaceholder />
          <Contact />
        </div>
      </div>
    </main>
  );
}
