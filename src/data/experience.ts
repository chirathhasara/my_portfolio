export interface RoleEntry {
  title: string
  period: string
}

export interface ExperienceItem {
  id: string
  company: string
  roles: RoleEntry[]
  summary: string
  highlights: string[]
  technologies: string[]
}

export const experiences: ExperienceItem[] = [
  {
    id: 'link4',
    company: 'Link4 Pvt Ltd',
    roles: [
      { title: 'Associate Software Engineer (ASE)', period: 'October 2026 – Present' },
      { title: 'Software Engineer Intern', period: 'April 2026 – October 2026' },
    ],
    summary:
      'Worked on enterprise electronic invoicing software, contributing to backend APIs, frontend interfaces, database functionality, authentication, testing, and integrations in a modern Laravel and Next.js environment.',
    highlights: [
      'Developed backend APIs with Laravel 13 (PHP 8.3) and frontend interfaces with Next.js 16, React, and Tailwind CSS.',
      'Contributed to UAE electronic invoicing and PEPPOL-related workflows and validation.',
      'Implemented Laravel Sanctum authentication, role-based access control, and automated PHPUnit test suites.',
      'Worked on PostgreSQL and MySQL database migrations, reporting, background queue processing, and AWS SES integrations.',
    ],
    technologies: [
      'Laravel 13',
      'PHP 8.3',
      'Next.js 16',
      'React',
      'Tailwind CSS',
      'PostgreSQL',
      'MySQL',
      'Laravel Sanctum',
      'PHPUnit',
      'AWS SES',
    ],
  },
  {
    id: 'enspirer',
    company: 'Enspirer',
    roles: [{ title: 'Software Developer', period: 'January 2025 – March 2026' }],
    summary:
      'Contributed to full-stack web application development using Laravel, React, and MySQL, including feature development, application maintenance, and collaborative project delivery.',
    highlights: [
      'Built and maintained full-stack web application features using Laravel and React.',
      'Designed and updated relational database schemas and queries in MySQL.',
      'Collaborated within an engineering team on ongoing product delivery and maintenance.',
    ],
    technologies: ['Laravel', 'React', 'MySQL'],
  },
]
