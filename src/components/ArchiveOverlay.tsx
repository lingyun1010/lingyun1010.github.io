import type { ComponentType } from 'react';
import { useEffect, useRef } from 'react';
import type { ArchiveObjectVariant } from './ArchiveObject';

type ArchiveOverlayProps = {
  title: string;
  variant: ArchiveObjectVariant;
  Component: ComponentType;
  onClose: () => void;
};

const closeLabels: Record<ArchiveObjectVariant, string> = {
  dossier: 'Close archive file',
  vial: 'Reseal memory vial',
  files: 'Close case drawer',
  map: 'Fold systems map',
  console: 'Close archivist console',
  terminal: 'Close contact terminal',
};

export function ArchiveOverlay({ title, variant, Component, onClose }: ArchiveOverlayProps) {
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    panelRef.current?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [onClose]);

  return (
    <div className="archive-overlay" role="presentation">
      <button aria-label="Close archive panel" className="archive-scrim" onClick={onClose} type="button" />
      <div
        aria-label={title}
        aria-modal="true"
        className={`archive-reveal-panel archive-reveal-${variant}`}
        data-testid="archive-overlay-panel"
        ref={panelRef}
        role="dialog"
        tabIndex={-1}
      >
        <div className="archive-panel-ribbon">
          <p className="eyebrow">Opened archive object</p>
          <button className="archive-close-button" onClick={onClose} type="button">
            {closeLabels[variant]}
          </button>
        </div>
        <div className="archive-panel-body">
          <Component />
        </div>
      </div>
    </div>
  );
}
