export type Project = {
  name: string;
  subtitle: string;
  caseNumber: string;
  summary: string;
  architecture: string;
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
    subtitle: 'TikTok Content Agent',
    caseNumber: '01',
    summary: 'Content intelligence workflow for TikTok performance analysis and strategy support.',
    problem:
      'Creators need a repeatable way to analyse TikTok content performance and support content strategy decisions without guessing from isolated metrics.',
    built:
      'An AI content intelligence system with an Airtable data layer, LLM analysis, routing logic, dashboard output, structured content insights, and a planned ReAct-like AI analyst chat.',
    architecture:
      'Airtable performance data flows through deterministic routing and LLM-assisted analysis into dashboard-ready insights for human review.',
    tech: ['Airtable data layer', 'LLM analysis', 'routing logic', 'dashboard', 'structured content insights'],
    status: 'MVP and dashboard phases implemented. Further automation and analyst chat are planned.',
    interviewValue:
      'Shows applied GenAI product thinking, data pipeline design, LLM-powered analysis, routing, dashboard design and human review workflow.',
    githubUrl: 'https://github.com/lingyun1010/tiktok-content-agent',
  },
  {
    name: 'e-commerce RAG customer support agent',
    subtitle: 'E-commerce RAG Customer Support Agent',
    caseNumber: '02',
    summary: 'RAG and routing workflow for grounded commerce support answers.',
    problem:
      'Small commerce stores need buyer support answers grounded in product, policy and FAQ knowledge while routing uncertain cases to a human.',
    built:
      'A customer support AI agent workflow that uses RAG, intent routing, structured product / policy / FAQ documents, escalation logic, and answers grounded in retrieved knowledge.',
    architecture:
      'Buyer questions are classified, routed to retrieval-backed support answers, or escalated when confidence and risk boundaries require human judgement.',
    tech: ['RAG', 'intent routing', 'product / policy / FAQ docs', 'escalation logic', 'e-commerce support UX'],
    status: 'Core workflow implemented with local structured knowledge. Not yet connected to real Shopify or Etsy APIs.',
    interviewValue:
      'Shows RAG design, retrieval-based answering, routing decisions, escalation boundaries and practical AI support system design.',
    githubUrl: 'https://github.com/lingyun1010/ecommerce-rag-agent',
  },
  {
    name: 'store2knowledge skill',
    subtitle: 'Store2Knowledge Skill',
    caseNumber: '03',
    summary: 'Reusable workflow for turning store information into AI-ready knowledge assets.',
    problem:
      'AI support systems need clean product, policy and FAQ source material before retrieval or agent routing can work well.',
    built:
      'A reusable workflow concept that converts store information into product, policy and FAQ knowledge documents for AI support systems.',
    architecture:
      'Messy store information is shaped into reusable Markdown knowledge assets that can feed RAG systems, support flows and customer-facing assistants.',
    tech: ['Product knowledge document', 'Policy knowledge document', 'FAQ knowledge document', 'reusable workflow', 'RAG support'],
    status: 'MVP completed as a reusable workflow concept.',
    interviewValue:
      'Shows ability to turn messy business/store information into structured AI-ready knowledge assets.',
    githubUrl: 'https://github.com/lingyun1010/store2knowledge-skill',
  },
];
