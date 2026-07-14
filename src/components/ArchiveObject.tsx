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
      <span className="dossier-tab" />
      <span className="dossier-fold" />
      <span className="dossier-line dossier-line-one" />
      <span className="dossier-line dossier-line-two" />
      <span className="dossier-seal" />
    </span>
  ),
  vial: (
    <span className="archive-object-visual vial-object" aria-hidden="true">
      <span className="vial-smoke-puff" />
      <span className="vial-smoke-puff" />
      <span className="vial-smoke-puff" />
      <span className="vial-liquid-mark" />
    </span>
  ),
  files: (
    <span className="archive-object-visual files-object" aria-hidden="true">
      <span className="file-sheet file-sheet-back" />
      <span className="file-sheet file-sheet-mid" />
      <span className="file-sheet file-sheet-front" />
      <span className="file-stamp">CASE</span>
    </span>
  ),
  map: (
    <span className="archive-object-visual map-object" aria-hidden="true">
      <svg viewBox="0 0 180 120" role="img">
        <path d="M18 27 C42 16, 64 31, 88 21 S134 10, 162 23 L158 96 C133 84, 113 102, 88 90 S42 104, 20 91 Z" />
        <path d="M59 24 L56 93" />
        <path d="M115 18 L111 92" />
        <path className="map-route" d="M31 76 C55 41, 82 75, 102 45 S134 33, 151 66" />
        <circle cx="31" cy="76" r="4" />
        <circle cx="102" cy="45" r="4" />
        <circle cx="151" cy="66" r="4" />
      </svg>
    </span>
  ),
  console: (
    <span className="archive-object-visual console-object" aria-hidden="true">
      <span className="console-screen" />
      <span className="console-prompt">$ ask</span>
      <span className="console-line" />
      <span className="console-cursor" />
    </span>
  ),
  terminal: (
    <span className="archive-object-visual terminal-object" aria-hidden="true">
      <span className="terminal-flap" />
      <span className="terminal-note-line">$ cat contact.md</span>
      <span className="terminal-note-rule" />
      <span className="terminal-note-rule short" />
    </span>
  ),
};

const actionLabels: Record<ArchiveObjectVariant, string> = {
  dossier: 'Open dossier',
  vial: 'Inspect memory',
  files: 'Pull case file',
  map: 'Unfold map',
  console: 'Query archivist',
  terminal: 'Read contact note',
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
        <strong>{actionLabels[variant]}</strong>
        <span className="archive-object-command">{command}</span>
        <small>{summary}</small>
      </span>
    </button>
  );
}
