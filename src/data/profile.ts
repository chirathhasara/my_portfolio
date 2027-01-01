export const profile = {
  name: 'Chirath Hasara',
  monogram: 'CH.',
  title: 'Software Engineer',
  location: 'Kiribathgoda, Sri Lanka',
  availability: 'Open to Software Engineering Opportunities',
  greeting: "Hi, I'm Chirath Hasara.",
  heroHeadline:
    'Software Engineer building practical software and exploring intelligent systems.',
  tagline:
    "I develop web applications and backend systems, and I'm interested in building reliable, scalable software. I also explore algorithm optimization and collaborative AI-agent systems.",
  bio: 'Software Engineer with experience in full-stack and backend development, enterprise software, and database-driven applications. Interested in system design, cloud computing, and Agentic AI, with an academic research background in adaptive dynamic array algorithms and optimization.',
  focusAreas: [
    'Full-Stack & Backend Systems',
    'Enterprise Software & APIs',
    'System Design & Cloud Computing',
    'Agentic AI & Algorithm Optimization',
  ],
  email: 'chirathhasara2001@gmail.com',
  github: 'https://github.com/chirathhasara',
  linkedin: 'https://www.linkedin.com/in/chirath-hasara-26692b2a1',
  cvUrl: `${import.meta.env.BASE_URL}Chirath_Hasara_CV.pdf`,
} as const

export interface EducationItem {
  institution: string
  degree: string
  faculty?: string
  location?: string
  period: string
  notes?: string
}

export const education: EducationItem[] = [
  {
    institution: 'Sabaragamuwa University of Sri Lanka',
    degree: 'B.Sc. (Hons) in Computer Science and Technology',
    faculty: 'Faculty of Applied Sciences and Technology',
    location: 'Belihuloya, Sri Lanka',
    period: '2022 – 2026 (Expected)',
  },
  {
    institution: 'G.C.E. Advanced Level',
    degree: 'Physical Science Stream',
    period: '2020',
  },
]

export interface CredentialItem {
  title: string
  organization: string
  year: string
  details: string
}

export const certifications: CredentialItem[] = [
  {
    title: 'ICCMM 2026 — Conference Certificate',
    organization: 'International Conference on Mathematics and Mathematical Sciences',
    year: '2026',
    details: 'Certificate of conference participation and research involvement at ICCMM 2026.',
  },
  {
    title: 'ICATC 2026 — Conference Certificate',
    organization: 'International Conference on Advances in Technology and Computing',
    year: '2026',
    details: 'Certificate of conference participation and research involvement at ICATC 2026.',
  },
  {
    title: 'Agile and Scrum Fundamentals Certificate',
    organization: 'Udemy',
    year: '2025',
    details: 'Agile methodologies, Scrum framework, sprint planning, and team collaboration.',
  },
  {
    title: 'Idea Forge Competition — Participant',
    organization: 'University of Kelaniya',
    year: '2024',
    details: 'Participated in a university-organized innovation and idea development competition.',
  },
]

export const activities = [
  {
    title: 'Chess',
    details:
      'Won district-level tournaments and participated in an All-Island Chess Competition.',
  },
  {
    title: 'Announcing & Debating',
    details:
      'Participated in debate competitions and served as an event announcer, building communication and presentation skills.',
  },
] as const
