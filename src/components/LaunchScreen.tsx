import type { KeyboardEvent } from 'react';

type LaunchScreenProps = {
  onOpen: () => void;
};

export function LaunchScreen({ onOpen }: LaunchScreenProps) {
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
          <span aria-hidden="true">$</span> Press Enter to Open Portfolio
        </button>
        <p className="launch-note">AI engineering archive loaded. Field journal access remains available below.</p>
      </div>
    </section>
  );
}
