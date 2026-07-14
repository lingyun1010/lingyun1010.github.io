import type { ReactNode } from 'react';

export type ArchiveObjectVariant = 'dossier' | 'vial' | 'files' | 'map' | 'console' | 'terminal';

type ArchiveObjectProps = {
  id: string;
  title: string;
  command: string;
  summary: string;
  variant: ArchiveObjectVariant;
  isActive: boolean;
  onOpen: () => void;
};

const objectGlyphs: Record<ArchiveObjectVariant, ReactNode> = {
  dossier: (
    <span className="archive-object-visual dossier-object" aria-hidden="true">
      <span />
      <span />
    </span>
  ),
  vial: (
    <span className="archive-object-visual vial-object" aria-hidden="true">
      <span />
      <span />
      <span />
    </span>
  ),
  files: (
    <span className="archive-object-visual files-object" aria-hidden="true">
      <span />
      <span />
      <span />
    </span>
  ),
  map: (
    <span className="archive-object-visual map-object" aria-hidden="true">
      <span />
      <span />
      <span />
    </span>
  ),
  console: (
    <span className="archive-object-visual console-object" aria-hidden="true">
      <span />
      <span />
      <span />
    </span>
  ),
  terminal: (
    <span className="archive-object-visual terminal-object" aria-hidden="true">
      <span />
      <span />
      <span />
    </span>
  ),
};

export function ArchiveObject({ id, title, command, summary, variant, isActive, onOpen }: ArchiveObjectProps) {
  return (
    <button
      aria-pressed={isActive}
      className={`archive-object archive-object-${variant}`}
      data-testid={`archive-object-${id}`}
      onClick={onOpen}
      type="button"
    >
      {objectGlyphs[variant]}
      <span className="archive-object-copy">
        <span className="card-label">{title}</span>
        <strong>{command}</strong>
        <small>{summary}</small>
      </span>
    </button>
  );
}
