export type SkillGroup = {
  title: string;
  skills: string[];
};

export const skillGroups: SkillGroup[] = [
  {
    title: 'Applied GenAI',
    skills: ['RAG', 'LLM workflows', 'intent routing', 'agent design', 'prompt engineering', 'evaluation-aware outputs'],
  },
  {
    title: 'Backend & Data',
    skills: ['Java', 'REST APIs', 'PostgreSQL', 'Solr', 'big data engineering', 'data modelling'],
  },
  {
    title: 'Frontend & Product UI',
    skills: ['React', 'TypeScript', 'JavaScript', 'dashboard UX', 'responsive UI', 'product prototyping'],
  },
  {
    title: 'Cloud & Engineering Practice',
    skills: ['AWS', 'Docker', 'testing', 'deployment', 'CI-ready workflows', 'technical documentation'],
  },
];
