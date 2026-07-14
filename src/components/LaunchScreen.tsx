import { useEffect } from 'react';
import type { KeyboardEvent } from 'react';

type LaunchScreenProps = {
  onOpen: () => void;
};

export function LaunchScreen({ onOpen }: LaunchScreenProps) {
  useEffect(() => {
    const handleDocumentKeyDown = (event: globalThis.KeyboardEvent) => {
      if (event.key === 'Enter') {
        onOpen();
      }
    };

    document.addEventListener('keydown', handleDocumentKeyDown);
    return () => document.removeEventListener('keydown', handleDocumentKeyDown);
  }, [onOpen]);

  const handleKeyDown = (event: KeyboardEvent<HTMLButtonElement>) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      onOpen();
    }
  };

  return (
    <section className="launch-screen" aria-label="Portfolio launch screen">
      <div className="launch-terminal">
        <div className="terminal-bar" aria-hidden="true">
          <span />
          <span />
          <span />
        </div>
        <p className="terminal-prompt">lingyun@genai-archive ~ zsh</p>
        <button className="launch-command" type="button" onClick={onOpen} onKeyDown={handleKeyDown}>
          <span aria-hidden="true">$</span> Press Enter to Open Archive
        </button>
        <p className="launch-note">AI engineering archive ready. Choose a module, inspect a system, or ask the archivist.</p>
      </div>
    </section>
  );
}
