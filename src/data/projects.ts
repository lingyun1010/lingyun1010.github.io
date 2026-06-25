export type Project = {
  name: string;
  subtitle: string;
  problem: string;
  built: string;
  tech: string[];
  status: string;
  interviewValue: string;
  githubUrl: string;
};

export const projects: Project[] = [
  {
    name: 'tiktok-content-agent',
    subtitle: 'AI content intelligence system',
    problem:
      'Creators need a repeatable way to turn short-form performance data into useful content strategy without guessing from isolated metrics.',
    built:
      'A content intelligence workflow with an Airtable data layer, deterministic routing logic, LLM-assisted analysis, dashboard output, and a planned ReAct-like AI analyst chat.',
    tech: ['Airtable', 'LLM analysis', 'routing logic', 'dashboard data', 'agent planning'],
    status: 'Foundation built; AI analyst chat planned for a later phase.',
    interviewValue:
      'Shows applied GenAI thinking around data contracts, evaluation-friendly outputs, and product-facing AI workflows.',
    githubUrl: 'https://github.com/lingyun1010/tiktok-content-agent',
  },
  {
    name: 'e-commerce RAG customer support agent',
    subtitle: 'Structured support assistant',
    problem:
      'Small commerce stores need support answers grounded in product, policy, and FAQ knowledge while routing uncertain cases to a human.',
    built:
      'A RAG customer support concept with intent routing, structured knowledge documents, escalation logic, and a path toward deterministic API-backed answers.',
    tech: ['RAG', 'intent routing', 'knowledge bases', 'escalation logic', 'customer support UX'],
    status: 'Prototype direction defined; not yet connected to live Shopify or Etsy APIs.',
    interviewValue:
      'Demonstrates practical boundaries for GenAI: retrieval for language, APIs for exact commerce facts, and escalation for uncertainty.',
    githubUrl: 'https://github.com/lingyun1010/ecommerce-rag-agent',
  },
  {
    name: 'store2knowledge skill',
    subtitle: 'Reusable store knowledge workflow',
    problem:
      'AI support systems need clean product, policy, and FAQ source material before retrieval or agent routing can work well.',
    built:
      'A reusable workflow that converts store information into structured knowledge documents ready for RAG, support, and content workflows.',
    tech: ['Codex skills', 'knowledge extraction', 'Markdown outputs', 'product data', 'workflow design'],
    status: 'Reusable workflow available for local knowledge-base generation.',
    interviewValue:
      'Shows systems thinking beyond prompts: reusable tooling, repeatable inputs, and clean handoff artifacts.',
    githubUrl: 'https://github.com/lingyun1010/store2knowledge-skill',
  },
];
