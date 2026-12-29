export type ProjectFilter = 'All' | 'Enterprise' | 'Agentic AI' | 'Full-Stack'

export interface Project {
  id: string
  title: string
  category: string
  filterGroup: Exclude<ProjectFilter, 'All'>
  status: 'Production' | 'Completed' | 'In progress' | 'Concept'
  summary: string
  highlights: string[]
  stack: string[]
  image: string
  imageAlt: string
  note?: string
  githubUrl?: string
  liveUrl?: string
}

export const projects: Project[] = [
  {
    id: 'electronic-invoicing-platform',
    title: 'Electronic Invoicing Platform',
    category: 'Professional · Link4',
    filterGroup: 'Enterprise',
    status: 'Production',
    summary:
      'Enterprise electronic invoicing platform work, including UAE e-invoicing workflows, PEPPOL integrations, backend APIs, and modern frontend interfaces.',
    highlights: [
      'Backend API development with Laravel 13 (PHP 8.3) and frontend interfaces with Next.js 16.',
      'UAE e-invoicing, UAE PINT-related workflows, and PEPPOL integration.',
      'Laravel Sanctum authentication, role-based access control, PostgreSQL migrations, PHPUnit testing, queues, and reporting.',
    ],
    stack: [
      'Laravel 13',
      'PHP 8.3',
      'Next.js 16',
      'React',
      'Tailwind CSS',
      'PostgreSQL',
      'MySQL',
    ],
    image: `${import.meta.env.BASE_URL}projects/e-invoicing.svg`,
    imageAlt: 'Electronic invoicing verification and API workflow visualization',
    note: 'Enterprise project — private repository.',
  },
  {
    id: 'support-ticket-agentic-ai',
    title: 'Support Ticket Project (Agentic AI)',
    category: 'Agentic AI',
    filterGroup: 'Agentic AI',
    status: 'In progress',
    summary:
      'An Agentic AI support-ticket system exploring intelligent ticket handling and multi-step agent workflows.',
    highlights: [
      'Focused on applying Agentic AI patterns to support-ticket triage and resolution workflows.',
      'Architecture, agent roles, and technical stack documentation currently being finalized.',
    ],
    stack: ['Agentic AI', 'LLMs'],
    image: `${import.meta.env.BASE_URL}projects/support-ticket-ai.jpg`,
    imageAlt: 'Agentic AI support ticket routing network visualization',
  },
  {
    id: 'ai-agent-software-team',
    title: 'AI Agent Software Team',
    category: 'Agentic AI',
    filterGroup: 'Agentic AI',
    status: 'Concept',
    summary:
      'An experimental multi-agent system where specialized AI agents communicate and collaborate toward a shared software-development goal.',
    highlights: [
      'Explores structured agent-to-agent conversations as a core part of the experience.',
      'Targets AI-assisted software planning and collaborative development workflows.',
    ],
    stack: ['Multi-Agent Systems', 'Agentic AI', 'LLMs'],
    image: `${import.meta.env.BASE_URL}projects/agent-team.jpg`,
    imageAlt: 'Multi-agent AI software engineering collaboration visualization',
  },
  {
    id: 'supplynet-x',
    title: 'SupplyNet X: AI-Driven Supply Chain Intelligence Platform',
    category: 'Full-Stack & AI',
    filterGroup: 'Full-Stack',
    status: 'Completed',
    summary:
      'An AI-driven supply chain intelligence platform managing end-to-end workflows from supplier raw-material delivery through warehousing, production, branch distribution, and sales tracking.',
    highlights: [
      'End-to-end operational workflows covering suppliers, warehousing, production, and branch distribution.',
      'Sales tracking, sales forecasting, and management-level anomaly detection.',
      'Designed for data-driven operational decision support.',
    ],
    stack: ['Laravel', 'React', 'Flask', 'MySQL'],
    image: `${import.meta.env.BASE_URL}projects/supplynet-x.svg`,
    imageAlt: 'SupplyNet X logistics and forecasting analytics visualization',
  },
  {
    id: 'find-a-lawyer',
    title: 'Find a Lawyer: Online Legal Consultation Platform',
    category: 'Full-Stack Group Project',
    filterGroup: 'Full-Stack',
    status: 'Completed',
    summary:
      'A full-stack web platform enabling citizens to discover lawyers and book online legal consultations via Zoom.',
    highlights: [
      'Lawyer search, availability/calendar management, appointment booking, and payment management.',
      'Integrated online consultations through Zoom with role-based dashboards for lawyers and citizens.',
      'Contributed across frontend development, backend development, and database design.',
    ],
    stack: ['Laravel', 'React', 'MySQL', 'Zoom'],
    image: `${import.meta.env.BASE_URL}projects/find-a-lawyer.jpg`,
    imageAlt: 'Online legal consultation and video appointment platform visualization',
  },
]
