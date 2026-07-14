import type { ComponentType } from 'react';
import { useCallback, useEffect, useRef, useState } from 'react';
import { About } from './components/About';
import { ArchitectureMap } from './components/ArchitectureMap';
import { ArchiveObject, type ArchiveObjectVariant } from './components/ArchiveObject';
import { ArchiveOverlay } from './components/ArchiveOverlay';
import { AskArchivist } from './components/AskArchivist';
import { Contact } from './components/Contact';
import { LaunchScreen } from './components/LaunchScreen';
import { MemoryVialPlaceholder } from './components/MemoryVialPlaceholder';
import { ProjectSpellbook } from './components/ProjectSpellbook';

type ArchiveModuleId = 'profile' | 'memory' | 'cases' | 'map' | 'archivist' | 'contact';

type ArchiveModule = {
  id: ArchiveModuleId;
  title: string;
  command: string;
  summary: string;
  variant: ArchiveObjectVariant;
  Component: ComponentType;
};

const archiveModules: ArchiveModule[] = [
  {
    id: 'profile',
    title: 'Profile Dossier',
    command: 'open profile-dossier',
    summary: 'Full-stack engineer building Applied GenAI systems in Sydney.',
    variant: 'dossier',
    Component: About,
  },
  {
    id: 'memory',
    title: 'Memory Vial',
    command: 'inspect memory-vial',
    summary: "Click the vial to reveal Lingyun's AI engineering journey.",
    variant: 'vial',
    Component: MemoryVialPlaceholder,
  },
  {
    id: 'cases',
    title: 'Case Files',
    command: 'list case-files',
    summary: 'Three applied AI portfolio systems with selectable detail panels.',
    variant: 'files',
    Component: ProjectSpellbook,
  },
  {
    id: 'map',
    title: 'Systems Map',
    command: 'trace systems-map',
    summary: 'A compact routing model from user input to review workflow.',
    variant: 'map',
    Component: ArchitectureMap,
  },
  {
    id: 'archivist',
    title: 'Ask the Archivist',
    command: 'ask archivist',
    summary: 'Curated Q&A for recruiters and AI engineering reviewers.',
    variant: 'console',
    Component: AskArchivist,
  },
  {
    id: 'contact',
    title: 'Contact Terminal',
    command: 'cat contact.md',
    summary: 'GitHub, LinkedIn, location and target roles.',
    variant: 'terminal',
    Component: Contact,
  },
];

const hashToModule: Record<string, ArchiveModuleId> = {
  profile: 'profile',
  about: 'profile',
  'memory-vial': 'memory',
  memory: 'memory',
  projects: 'cases',
  cases: 'cases',
  architecture: 'map',
  map: 'map',
  archivist: 'archivist',
  contact: 'contact',
};

export default function App() {
  const [isOpen, setIsOpen] = useState(false);
  const [activeModule, setActiveModule] = useState<ArchiveModuleId | null>(null);
  const archiveRef = useRef<HTMLDivElement>(null);
  const activeModuleConfig = archiveModules.find((item) => item.id === activeModule) ?? null;

  const openArchive = () => {
    setIsOpen(true);
    window.requestAnimationFrame(() => {
      archiveRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  };

  const selectModule = (moduleId: ArchiveModuleId) => {
    setActiveModule(moduleId);
    window.history.replaceState(null, '', `#${moduleId}`);
  };

  const closeModule = useCallback(() => {
    setActiveModule(null);
    window.history.replaceState(null, '', window.location.pathname);
  }, []);

  useEffect(() => {
    const sectionId = window.location.hash.slice(1);
    const requestedModule = hashToModule[sectionId];

    if (!requestedModule) {
      return;
    }

    setActiveModule(requestedModule);
    setIsOpen(true);
    window.requestAnimationFrame(() => {
      archiveRef.current?.scrollIntoView({ block: 'start' });
    });
  }, []);

  return (
    <main className="min-h-screen overflow-hidden bg-[#25283c] text-ink-900">
      <div className="starscape" aria-hidden="true" />
      <div className="ambient-ink" aria-hidden="true" />
      <div className="relative mx-auto max-w-7xl px-3 py-3 sm:px-6 sm:py-5 lg:px-8">
        {!isOpen && <LaunchScreen onOpen={openArchive} />}
        {isOpen && (
          <div className="paper-shell archive-open" ref={archiveRef}>
            <section className="archive-dashboard" aria-labelledby="archive-dashboard-title">
              <div className="archive-dashboard-header">
                <p className="eyebrow">AI Engineering Archive</p>
                <h1 id="archive-dashboard-title">Lingyun Zhao</h1>
                <p>
                  Full-stack engineer building Applied GenAI systems with RAG, routing, structured knowledge,
                  dashboards, APIs and human-in-the-loop workflows.
                </p>
              </div>

              <div className={`archive-desk ${activeModuleConfig ? 'is-dimmed' : ''}`}>
                <div className="archive-desk-surface" aria-label="Archive desk objects">
                  {archiveModules.map((module) => (
                    <ArchiveObject
                      command={module.command}
                      id={module.id}
                      isActive={activeModule === module.id}
                      key={module.id}
                      onOpen={() => selectModule(module.id)}
                      summary={module.summary}
                      title={module.title}
                      variant={module.variant}
                    />
                  ))}
                </div>
              </div>

              {activeModuleConfig && (
                <ArchiveOverlay
                  Component={activeModuleConfig.Component}
                  onClose={closeModule}
                  title={activeModuleConfig.title}
                  variant={activeModuleConfig.variant}
                />
              )}
            </section>
          </div>
        )}
      </div>
    </main>
  );
}
