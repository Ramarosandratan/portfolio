export interface Project {
  id: string;
  technologies: string[];
  codeUrl?: string;
  image?: string;
}

export const projects: Project[] = [
  {
    id: 'workflows-orange',
    technologies: ['Angular', 'TypeScript', 'Java', 'Quarkus', 'Kogito', 'PostgreSQL', 'BPMN 2.0'],
  },
  {
    id: 'pronostics-hippiques',
    technologies: ['PHP', 'Symfony', 'Vue.js', 'Doctrine', 'Docker', 'PHPUnit'],
    codeUrl: 'https://github.com/Ramarosandratan/Pronostics',
  },
  {
    id: 'api-quincaillerie',
    technologies: ['TypeScript', 'Node.js', 'Express', 'Prisma', 'PostgreSQL', 'Vitest'],
    codeUrl: 'https://github.com/Ramarosandratan/gestion-quincaillerie-mga',
  },
  {
    id: 'assistant-recherche-emploi',
    technologies: ['Python', 'Playwright', 'API OpenAI', 'Streamlit', 'Supabase'],
    codeUrl: 'https://github.com/Ramarosandratan/robot-job-application',
  },
];
