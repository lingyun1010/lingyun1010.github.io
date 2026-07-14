import { Section } from './Section';

const routeNodes = [
  ['RAG', 'Handles knowledge-based answers grounded in retrieved project or store information.'],
  ['API', 'Handles live or structured system data when exact facts should come from software.'],
  ['Escalation', 'Handles low-confidence or high-stakes cases that need human judgement.'],
];

export function ArchitectureMap() {
  return (
    <Section id="architecture" eyebrow="Architecture Map" title="A Grounded AI System Sketch">
      <div className="map-card" aria-label="Hand-drawn architecture flow from user input to review">
        <div className="map-node">
          <span>User Input</span>
          <small>A question, task, or support request enters the archive.</small>
        </div>
        <div className="map-arrow" aria-hidden="true" />
        <div className="map-node map-node-router">
          <span>Router</span>
          <small>Decides the best path for each request based on intent, risk and available context.</small>
        </div>
        <div className="map-branch" aria-label="Router decision paths">
          {routeNodes.map(([title, note]) => (
            <div className="map-node map-node-route" key={title}>
              <span>{title}</span>
              <small>{note}</small>
            </div>
          ))}
        </div>
        <div className="map-arrow" aria-hidden="true" />
        <div className="map-node">
          <span>Dashboard / Human Review</span>
          <small>Supports review, monitoring, iteration and product decisions.</small>
        </div>
      </div>
    </Section>
  );
}
