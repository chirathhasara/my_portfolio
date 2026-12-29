export interface SkillCategory {
  category: string
  items: string[]
}

export const skillCategories: SkillCategory[] = [
  {
    category: 'Programming Languages',
    items: ['JavaScript', 'TypeScript', 'PHP', 'Python', 'Java', 'C', 'C#', 'SQL', 'Kotlin'],
  },
  {
    category: 'Frontend Development',
    items: ['React', 'Next.js', 'HTML', 'CSS', 'Tailwind CSS'],
  },
  {
    category: 'Backend Development',
    items: ['Laravel', 'Spring Boot', 'Node.js', 'Express.js', 'Django'],
  },
  {
    category: 'Databases',
    items: ['PostgreSQL', 'MySQL', 'MongoDB', 'SQLite', 'H2 Database'],
  },
  {
    category: 'DevOps, Tools & Platforms',
    items: [
      'Git',
      'GitHub',
      'Bitbucket',
      'Docker',
      'GitHub Actions',
      'AWS',
      'AWS SES',
      'Postman',
      'VS Code',
      'IntelliJ IDEA',
      'Android Studio',
      'Composer',
      'npm',
    ],
  },
  {
    category: 'Software Engineering & AI Concepts',
    items: [
      'REST API Development',
      'Authentication & Authorization',
      'Role-Based Access Control',
      'Database Design',
      'Queue Processing',
      'Automated Testing',
      'System Design',
      'Large Language Models (LLMs)',
      'Retrieval-Augmented Generation (RAG)',
      'Agentic AI & Multi-Agent Systems',
    ],
  },
]
