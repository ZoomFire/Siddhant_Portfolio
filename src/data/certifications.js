import { FaAws, FaTrophy } from 'react-icons/fa'
import { SiLeetcode } from 'react-icons/si'

// Certifications and achievements. Credential links open in a new tab.
export const certifications = [
  {
    title: 'Amazon Web Services Certified Cloud Practitioner',
    organization: 'Amazon Web Services',
    issueDate: 'Credential available',
    credentialUrl:
      'https://drive.google.com/file/d/19x-aUGDBOmbYu1PPqZdAL0VXHpmEzHK4/view?usp=sharing',
    description:
      'Demonstrated foundational knowledge of cloud computing, AWS services, security, pricing, deployment models, and cloud architecture fundamentals.',
    icon: FaAws,
  },
  {
    title: 'LeetCode',
    organization: 'Problem Solving Achievement',
    issueDate: '400+ problems solved',
    credentialUrl: 'https://leetcode.com/u/siddhantawasthi47234/',
    description:
      'Solved 400+ algorithmic problems using C++, strengthening problem-solving and data structures and algorithms skills across Dynamic Programming, Binary Search, Greedy Algorithms, Arrays, Strings, Hashing, Recursion, Linked Lists, Matrices, and Two Pointers with optimized solutions.',
    icon: SiLeetcode,
  },
  {
    title: 'Continuous Learning',
    organization: 'Software Development and AI',
    issueDate: 'In progress',
    credentialUrl: '',
    description:
      'Continuing to build practical software, AI-powered systems, and developer-focused projects for real-world use cases.',
    icon: FaTrophy,
  },
]
