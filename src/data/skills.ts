export interface SkillItem {
  name: string
  iconUrl?: string
  invertOnDark?: boolean
}

export interface SkillCategory {
  id: string
  shortLabel: string
  category: string
  items: SkillItem[]
}

const DEVICON = 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons'

export const skillCategories: SkillCategory[] = [
  {
    id: 'languages',
    shortLabel: 'Languages',
    category: 'Programming Languages',
    items: [
      { name: 'JavaScript', iconUrl: `${DEVICON}/javascript/javascript-original.svg` },
      { name: 'TypeScript', iconUrl: `${DEVICON}/typescript/typescript-original.svg` },
      { name: 'PHP', iconUrl: `${DEVICON}/php/php-original.svg` },
      { name: 'Python', iconUrl: `${DEVICON}/python/python-original.svg` },
      { name: 'Java', iconUrl: `${DEVICON}/java/java-original.svg` },
      { name: 'C', iconUrl: `${DEVICON}/c/c-original.svg` },
      { name: 'C#', iconUrl: `${DEVICON}/csharp/csharp-original.svg` },
      { name: 'SQL', iconUrl: `${DEVICON}/azuresqldatabase/azuresqldatabase-original.svg` },
      { name: 'Kotlin', iconUrl: `${DEVICON}/kotlin/kotlin-original.svg` },
    ],
  },
  {
    id: 'frontend',
    shortLabel: 'Frontend',
    category: 'Frontend Development',
    items: [
      { name: 'React', iconUrl: `${DEVICON}/react/react-original.svg` },
      { name: 'Next.js', iconUrl: `${DEVICON}/nextjs/nextjs-original.svg`, invertOnDark: true },
      { name: 'HTML', iconUrl: `${DEVICON}/html5/html5-original.svg` },
      { name: 'CSS', iconUrl: `${DEVICON}/css3/css3-original.svg` },
      { name: 'Tailwind CSS', iconUrl: `${DEVICON}/tailwindcss/tailwindcss-original.svg` },
    ],
  },
  {
    id: 'backend',
    shortLabel: 'Backend',
    category: 'Backend Development',
    items: [
      { name: 'Laravel', iconUrl: `${DEVICON}/laravel/laravel-original.svg` },
      { name: 'Spring Boot', iconUrl: `${DEVICON}/spring/spring-original.svg` },
      { name: 'Node.js', iconUrl: `${DEVICON}/nodejs/nodejs-original.svg` },
      { name: 'Express.js', iconUrl: `${DEVICON}/express/express-original.svg`, invertOnDark: true },
      { name: 'Django', iconUrl: `${DEVICON}/django/django-plain.svg`, invertOnDark: true },
    ],
  },
  {
    id: 'databases',
    shortLabel: 'Databases',
    category: 'Databases',
    items: [
      { name: 'PostgreSQL', iconUrl: `${DEVICON}/postgresql/postgresql-original.svg` },
      { name: 'MySQL', iconUrl: `${DEVICON}/mysql/mysql-original.svg` },
      { name: 'MongoDB', iconUrl: `${DEVICON}/mongodb/mongodb-original.svg` },
      { name: 'SQLite', iconUrl: `${DEVICON}/sqlite/sqlite-original.svg` },
      { name: 'H2 Database' },
    ],
  },
  {
    id: 'devops',
    shortLabel: 'DevOps & Tools',
    category: 'DevOps, Tools & Platforms',
    items: [
      { name: 'Git', iconUrl: `${DEVICON}/git/git-original.svg` },
      { name: 'GitHub', iconUrl: `${DEVICON}/github/github-original.svg`, invertOnDark: true },
      { name: 'Bitbucket', iconUrl: `${DEVICON}/bitbucket/bitbucket-original.svg` },
      { name: 'Docker', iconUrl: `${DEVICON}/docker/docker-original.svg` },
      { name: 'GitHub Actions', iconUrl: `${DEVICON}/githubactions/githubactions-original.svg` },
      {
        name: 'AWS',
        iconUrl: `${DEVICON}/amazonwebservices/amazonwebservices-plain-wordmark.svg`,
        invertOnDark: true,
      },
      { name: 'AWS SES' },
      { name: 'Postman', iconUrl: `${DEVICON}/postman/postman-original.svg` },
      { name: 'VS Code', iconUrl: `${DEVICON}/vscode/vscode-original.svg` },
      { name: 'IntelliJ IDEA', iconUrl: `${DEVICON}/intellij/intellij-original.svg` },
      { name: 'Android Studio', iconUrl: `${DEVICON}/androidstudio/androidstudio-original.svg` },
      { name: 'Composer', iconUrl: `${DEVICON}/composer/composer-original.svg` },
      { name: 'npm', iconUrl: `${DEVICON}/npm/npm-original-wordmark.svg` },
    ],
  },
  {
    id: 'concepts',
    shortLabel: 'Engineering & AI',
    category: 'Software Engineering & AI Concepts',
    items: [
      { name: 'REST API Development' },
      { name: 'Authentication & Authorization' },
      { name: 'Role-Based Access Control' },
      { name: 'Database Design' },
      { name: 'Queue Processing' },
      { name: 'Automated Testing' },
      { name: 'System Design' },
      { name: 'Large Language Models (LLMs)' },
      { name: 'Retrieval-Augmented Generation (RAG)' },
      { name: 'Agentic AI & Multi-Agent Systems' },
    ],
  },
]

export const marqueeSkills: SkillItem[] = [
  { name: 'React', iconUrl: `${DEVICON}/react/react-original.svg` },
  { name: 'Next.js', iconUrl: `${DEVICON}/nextjs/nextjs-original.svg`, invertOnDark: true },
  { name: 'TypeScript', iconUrl: `${DEVICON}/typescript/typescript-original.svg` },
  { name: 'Laravel', iconUrl: `${DEVICON}/laravel/laravel-original.svg` },
  { name: 'PHP', iconUrl: `${DEVICON}/php/php-original.svg` },
  { name: 'Python', iconUrl: `${DEVICON}/python/python-original.svg` },
  { name: 'Java', iconUrl: `${DEVICON}/java/java-original.svg` },
  { name: 'Tailwind CSS', iconUrl: `${DEVICON}/tailwindcss/tailwindcss-original.svg` },
  { name: 'PostgreSQL', iconUrl: `${DEVICON}/postgresql/postgresql-original.svg` },
  { name: 'MySQL', iconUrl: `${DEVICON}/mysql/mysql-original.svg` },
  { name: 'Node.js', iconUrl: `${DEVICON}/nodejs/nodejs-original.svg` },
  { name: 'Spring Boot', iconUrl: `${DEVICON}/spring/spring-original.svg` },
  { name: 'Docker', iconUrl: `${DEVICON}/docker/docker-original.svg` },
  { name: 'Git', iconUrl: `${DEVICON}/git/git-original.svg` },
  {
    name: 'AWS',
    iconUrl: `${DEVICON}/amazonwebservices/amazonwebservices-plain-wordmark.svg`,
    invertOnDark: true,
  },
]
