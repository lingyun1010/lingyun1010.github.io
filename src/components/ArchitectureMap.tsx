import { Section } from './Section';

const nodes = [
  {
    title: 'User Input',
    note: 'A question, task, or support request enters the system.',
  },
  {
    title: 'Router',
    note: 'Router decides the path based on intent, risk, and available context.',
  },
  {
    title: 'RAG / API / Escalation',
    note: 'RAG handles knowledge-based answers; API handles live or structured data; escalation handles low-confidence or high-stakes cases.',
  },
  {
    title: 'Dashboard / Human Review',
    note: 'Outputs stay visible for review, iteration, and product decisions.',
  },
];

export function ArchitectureMap() {
  return (
    <Section id="architecture" eyebrow="Architecture Map" title="A Grounded AI System Sketch">
      <div className="map-card" aria-label="Static architecture flow from user input to review">
        {nodes.map((node, index) => (
          <div className="map-node-group" key={node.title}>
            <div className="map-node">
              <span>{node.title}</span>
              <small>{node.note}</small>
            </div>
            {index < nodes.length - 1 ? <div className="map-arrow" aria-hidden="true" /> : null}
          </div>
        ))}
      </div>
    </Section>
  );
}
