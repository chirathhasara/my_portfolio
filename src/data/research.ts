export interface ResearchItem {
  id: string
  title: string
  status: 'Published' | 'Accepted' | 'Presented' | 'Under review' | 'In progress'
  summary: string
  image: string
  imageAlt: string
  topics: string[]
  tools: string[]
  conferences: {
    acronym: string
    name: string
  }[]
  url?: string
}

export const researchItems: ResearchItem[] = [
  {
    id: 'adaptive-dynamic-array',
    title: 'Design and Evaluation of an Adaptive Dynamic Array with Predictive Resizing',
    status: 'In progress',
    summary:
      'An ongoing research project focused on designing and evaluating a dynamic array data structure that adapts its resizing behavior using predictive techniques to balance time performance and memory efficiency.',
    image: `${import.meta.env.BASE_URL}images/research-dynamic-array.svg`,
    imageAlt: 'Adaptive dynamic array growth curve and Bayesian optimization visualization',
    topics: [
      'Capacity-aware growth strategies',
      'Resize-history-aware growth models',
      'Insertion-velocity-aware growth',
      'Hybrid growth equations',
      'Mathematical modelling',
      'Bayesian Optimization for parameter selection',
      'Time & space complexity analysis',
      'Performance benchmarking',
    ],
    tools: [
      'Java',
      'Python',
      'Data Structures & Algorithms',
      'Algorithm Analysis',
      'Mathematical Modelling',
      'Bayesian Optimization',
    ],
    conferences: [
      {
        acronym: 'ICCMM 2026',
        name: 'International Conference on Mathematics and Mathematical Sciences',
      },
      {
        acronym: 'ICATC 2026',
        name: 'International Conference on Advances in Technology and Computing',
      },
    ],
  },
]
