// Project data drives the filterable project cards.
export const projectCategories = [
  'All',
  'Agentic AI',
  'RAG',
  'HealthTech',
  'Full Stack',
]

export const projects = [
  {
    title: 'Autonomous Cross-Silo Knowledge Reconciliation System',
    category: 'Agentic AI / Full Stack / Enterprise AI',
    categories: ['Agentic AI', 'Full Stack', 'Enterprise AI', 'AI'],
    techStack: ['React', 'FastAPI', 'Python', 'SQLite', 'Pydantic', 'Agentic AI', 'NLP'],
    description:
      'An Agentic AI-based system that detects architectural drift and knowledge contradictions by comparing documentation, source code, Jira tickets, and logs. It extracts technical claims, identifies mismatches, calculates severity and confidence scores, and generates suggested actions through a dashboard.',
    features: [
      'Documentation, code, Jira ticket, and log comparison',
      'Technical claim extraction',
      'Contradiction detection',
      'Architectural drift detection',
      'Severity and confidence scoring',
      'Suggested action generation',
      'Dashboard-based reporting',
    ],
    github:
      'https://github.com/ZoomFire/Autonomous-Cross-Silo-Knowledge-Reconciliation-System',
    demo: '',
    gradient: 'from-purple-400 via-fuchsia-400 to-cyan-400',
  },
  {
    title: 'SmartDoc - AI-Powered Document Intelligence',
    category: 'AI / Document Intelligence / RAG',
    categories: ['AI', 'Document Intelligence', 'RAG'],
    techStack: ['Python', 'AI', 'NLP', 'RAG', 'Vector Embeddings', 'LLMs'],
    description:
      'An AI-powered document intelligence system that helps users analyze, understand, and extract insights from documents using modern AI and NLP techniques.',
    features: [
      'Document upload and analysis',
      'AI-based summarization',
      'Information extraction',
      'Intelligent question answering',
      'Document understanding using LLM-based workflows',
    ],
    github: 'https://github.com/ZoomFire/SmartDoc-AI-Powered-Document-Intelligence',
    demo: '',
    gradient: 'from-pink-400 via-violet-400 to-blue-500',
  },
  {
    title: 'AI-Powered Mental Health App',
    category: 'AI / Web App / HealthTech',
    categories: ['AI', 'Web App', 'HealthTech'],
    techStack: ['Python', 'Django', 'Machine Learning', 'NLP', 'AI'],
    description:
      'An AI-powered mental health support application that analyzes user inputs and behavioral signals to detect early signs of mental health concerns and provide useful support resources.',
    features: [
      'User input analysis',
      'NLP-based mental health signal detection',
      'Risk score generation',
      'Support resource recommendation',
      'AI-assisted mental health monitoring',
    ],
    github: 'https://github.com/ZoomFire/-AI-Powered-Mental-Health-App-.git',
    demo: '',
    gradient: 'from-blue-400 via-cyan-400 to-teal-400',
  },
]
