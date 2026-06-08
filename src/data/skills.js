import { FaAws, FaCode, FaDatabase, FaDocker, FaGithub, FaPython, FaReact } from 'react-icons/fa'
import {
  SiCplusplus,
  SiDjango,
  SiFastapi,
  SiFlask,
  SiHuggingface,
  SiLangchain,
  SiMongodb,
  SiPostgresql,
  SiPostman,
  SiSqlite,
  SiVite,
} from 'react-icons/si'
import { TbApi, TbBrain, TbBrandGit, TbRobot, TbWorldWww } from 'react-icons/tb'

// Add, remove, or reorder skills here. Percentages power the progress bars.
export const skillCategories = [
  {
    category: 'Programming Languages and AI Tools',
    accent: 'from-cyan-400 to-blue-500',
    skills: [
      { name: 'Python', percentage: 88, icon: FaPython },
      { name: 'C++', percentage: 84, icon: SiCplusplus },
      { name: 'SQL', percentage: 80, icon: FaDatabase },
      { name: 'Codex', percentage: 82, icon: TbRobot },
      { name: 'Claude', percentage: 78, icon: TbBrain },
      { name: 'Cursor', percentage: 80, icon: FaCode },
      { name: 'GitHub Copilot', percentage: 82, icon: FaGithub },
    ],
  },
  {
    category: 'AI and Machine Learning',
    accent: 'from-purple-400 to-pink-500',
    skills: [
      { name: 'LLMs', percentage: 84, icon: TbBrain },
      { name: 'LangChain', percentage: 80, icon: SiLangchain },
      { name: 'LangGraph', percentage: 76, icon: TbRobot },
      { name: 'NLP', percentage: 82, icon: TbWorldWww },
      { name: 'Prompt Engineering', percentage: 86, icon: FaCode },
      { name: 'HuggingFace', percentage: 76, icon: SiHuggingface },
      { name: 'Vector Embeddings', percentage: 78, icon: FaDatabase },
      { name: 'RAG', percentage: 80, icon: TbApi },
      { name: 'Agentic AI', percentage: 84, icon: TbRobot },
    ],
  },
  {
    category: 'Backend and APIs',
    accent: 'from-violet-400 to-indigo-500',
    skills: [
      { name: 'FastAPI', percentage: 82, icon: SiFastapi },
      { name: 'Django', percentage: 80, icon: SiDjango },
      { name: 'Flask', percentage: 74, icon: SiFlask },
      { name: 'RESTful APIs', percentage: 84, icon: TbApi },
      { name: 'JWT Authentication', percentage: 78, icon: FaCode },
      { name: 'Pydantic', percentage: 76, icon: FaCode },
      { name: 'WebSockets', percentage: 70, icon: TbWorldWww },
      { name: 'Postman', percentage: 82, icon: SiPostman },
    ],
  },
  {
    category: 'Frontend',
    accent: 'from-pink-400 to-fuchsia-500',
    skills: [
      { name: 'React.js', percentage: 84, icon: FaReact },
      { name: 'Vite', percentage: 82, icon: SiVite },
      { name: 'Streamlit', percentage: 78, icon: TbWorldWww },
      { name: 'HTML', percentage: 88, icon: FaCode },
      { name: 'CSS', percentage: 84, icon: FaCode },
    ],
  },
  {
    category: 'Databases and Cloud',
    accent: 'from-emerald-400 to-cyan-500',
    skills: [
      { name: 'SQLite', percentage: 82, icon: SiSqlite },
      { name: 'PostgreSQL', percentage: 78, icon: SiPostgresql },
      { name: 'MongoDB', percentage: 78, icon: SiMongodb },
      { name: 'AWS', percentage: 76, icon: FaAws },
      { name: 'Docker', percentage: 72, icon: FaDocker },
      { name: 'Git', percentage: 84, icon: TbBrandGit },
      { name: 'GitHub', percentage: 86, icon: FaGithub },
    ],
  },
]
