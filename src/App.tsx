import type { ComponentType } from 'react';
import { useEffect, useRef, useState } from 'react';
import { About } from './components/About';
import { ArchitectureMap } from './components/ArchitectureMap';
import { AskArchivist } from './components/AskArchivist';
import { Contact } from './components/Contact';
import { LaunchScreen } from './components/LaunchScreen';
import { MemoryVialPlaceholder } from './components/MemoryVialPlaceholder';
import { ProjectSpellbook } from './components/ProjectSpellbook';

type ArchiveModuleId = 'profile' | 'memory' | 'cases' | 'map' | 'archivist' | 'contact';

type ArchiveModule = {
  id: ArchiveModuleId;
  label: string;
  title: string;
  command: string;
  summary: string;
  Component: ComponentType;
};

const archiveModules: ArchiveModule[] = [
  {
    id: 'profile',
    label: 'Profile',
    title: 'Profile Dossier',
    command: 'open profile-dossier',
    summary: 'Full-stack engineer building Applied GenAI systems in Sydney.',
    Component: About,
  },
  {
    id: 'memory',
    label: 'Memory',
    title: 'Memory Vial',
    command: 'inspect memory-vial',
    summary: "Click the vial to reveal Lingyun's AI engineering journey.",
    Component: MemoryVialPlaceholder,
  },
  {
    id: 'cases',
    label: 'Case Files',
    title: 'Case Files',
    command: 'list case-files',
    summary: 'Three applied AI portfolio systems with selectable detail panels.',
    Component: ProjectSpellbook,
  },
  {
    id: 'map',
    label: 'Map',
    title: 'Systems Map',
    command: 'trace systems-map',
    summary: 'A compact routing model from user input to review workflow.',
    Component: ArchitectureMap,
  },
  {
    id: 'archivist',
    label: 'Archivist',
    title: 'Ask the Archivist',
    command: 'ask archivist',
    summary: 'Curated Q&A for recruiters and AI engineering reviewers.',
    Component: AskArchivist,
  },
  {
    id: 'contact',
    label: 'Contact',
    title: 'Contact Terminal',
    command: 'cat contact.md',
    summary: 'GitHub, LinkedIn, location and target roles.',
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
  const [activeModule, setActiveModule] = useState<ArchiveModuleId>('profile');
  const archiveRef = useRef<HTMLDivElement>(null);
  const activeModuleConfig = archiveModules.find((item) => item.id === activeModule) ?? archiveModules[0];
  const ActiveModule = activeModuleConfig.Component;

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

              <nav className="archive-mini-nav" aria-label="Archive modules">
                {archiveModules.map((module) => (
                  <button
                    aria-current={activeModule === module.id ? 'page' : undefined}
                    key={module.id}
                    onClick={() => selectModule(module.id)}
                    type="button"
                  >
                    {module.label}
                  </button>
                ))}
              </nav>

              <div className="archive-workspace">
                <div className="archive-module-grid" aria-label="Archive dashboard modules">
                  {archiveModules.map((module) => (
                    <button
                      aria-pressed={activeModule === module.id}
                      className="archive-module-tile"
                      key={module.id}
                      onClick={() => selectModule(module.id)}
                      type="button"
                    >
                      <span className="card-label">{module.title}</span>
                      <strong>{module.command}</strong>
                      <small>{module.summary}</small>
                    </button>
                  ))}
                </div>

                <div className="archive-active-panel" key={activeModule}>
                  <ActiveModule />
                </div>
              </div>
            </section>
          </div>
        )}
      </div>
    </main>
  );
}
