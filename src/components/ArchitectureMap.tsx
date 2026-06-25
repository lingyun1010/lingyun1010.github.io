import { Section } from './Section';

const nodes = ['User Input', 'Router', 'RAG / API / Escalation', 'Dashboard / Human Review'];

export function ArchitectureMap() {
  return (
    <Section eyebrow="Architecture Map" title="A Grounded AI System Sketch">
      <div className="map-card" aria-label="Static architecture flow from user input to review">
        {nodes.map((node, index) => (
          <div className="map-node-group" key={node}>
            <div className="map-node">{node}</div>
            {index < nodes.length - 1 ? <div className="map-arrow" aria-hidden="true" /> : null}
          </div>
        ))}
      </div>
    </Section>
  );
}
