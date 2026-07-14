import { useState } from 'react';
import { Section } from './Section';

const mapNodes = [
  ['User Input', 'Customer question, content request or analyst prompt'],
  ['Router', 'Chooses the best path based on intent and confidence'],
  ['RAG', 'Handles knowledge-grounded answers'],
  ['API', 'Handles live or structured system data'],
  ['Escalation', 'Handles low-confidence or high-stakes cases'],
  ['Dashboard / Human Review', 'Supports monitoring, review and iteration'],
];

export function ArchitectureMap() {
  const [activeNode, setActiveNode] = useState(mapNodes[0][0]);
  const activeExplanation = mapNodes.find(([title]) => title === activeNode)?.[1] ?? mapNodes[0][1];

  return (
    <Section id="architecture" eyebrow="Architecture Map" title="A Grounded AI System Sketch">
      <div className="systems-map-shell">
        <div className="map-card" aria-label="Interactive architecture flow from user input to review">
          {mapNodes.map(([title], index) => (
            <button
              aria-pressed={activeNode === title}
              className={`map-node ${title === 'Router' ? 'map-node-router' : ''} ${
                ['RAG', 'API', 'Escalation'].includes(title) ? 'map-node-route' : ''
              }`}
              key={title}
              onClick={() => setActiveNode(title)}
              onFocus={() => setActiveNode(title)}
              onMouseEnter={() => setActiveNode(title)}
              type="button"
            >
              <span>{title}</span>
              <small>{mapNodes[index][1]}</small>
            </button>
          ))}
        </div>
        <aside className="map-explanation" aria-live="polite">
          <p className="card-label">Selected node</p>
          <h3>{activeNode}</h3>
          <p>{activeExplanation}</p>
        </aside>
      </div>
    </Section>
  );
}
