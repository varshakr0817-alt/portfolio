


import heroGraphicImg from '../assets/images/hero_ai_neural_graphic_1796308145448.jpg';
import placementPrepImg from '../assets/images/placement_prep_abstract_1796308145033.jpg';
import voiceBridgeImg from '../assets/images/Screenshot 2026-12-10 224153.png';
export interface SkillItem {
  id: string;
  name: string;
  category: 'technical' | 'tool';
  groupLabel: string;
}

export const TECHNICAL_SKILLS: SkillItem[] = [
  { id: 'python', name: 'Python', category: 'technical', groupLabel: 'Programming Language' },
  { id: 'c', name: 'C Programming', category: 'technical', groupLabel: 'Systems & Core' },
  { id: 'javascript', name: 'JavaScript', category: 'technical', groupLabel: 'Web Scripting' },
  { id: 'html', name: 'HTML', category: 'technical', groupLabel: 'Web Markup' },
  { id: 'css', name: 'CSS', category: 'technical', groupLabel: 'Interface Styling' },
  { id: 'dbms', name: 'DBMS', category: 'technical', groupLabel: 'Database Systems' },
  { id: 'dsa', name: 'Data Structures', category: 'technical', groupLabel: 'Problem Solving' }
];

export const TOOLS: SkillItem[] = [
  { id: 'vscode', name: 'Visual Studio Code', category: 'tool', groupLabel: 'Code Editor' },
  { id: 'github', name: 'GitHub', category: 'tool', groupLabel: 'Version Control' },
  { id: 'vercel', name: 'Vercel', category: 'tool', groupLabel: 'Deployment' },
  { id: 'jupyter', name: 'Jupyter Notebook', category: 'tool', groupLabel: 'AI & Data Workspace' }
];


export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  imageSrc: string;
  imageAlt: string;
  githubUrl: string | null;
  liveDemoUrl: string | null;
}
export interface CertificationItem {
  id: string;
  title: string;
  category: string;
  isDefault?: boolean;
}
export const PROJECTS: ProjectItem[] = [
  {
    id: 'placement-prep',
    title: 'PlacementPrep',
    subtitle: 'Student Placement Preparation Platform',
    description:
      'A student placement preparation project focused on helping students prepare for placement opportunities.',
    imageSrc: placementPrepImg,
    imageAlt: 'Minimalist architectural dark geometric composition representing PlacementPrep',
    githubUrl: null,
    liveDemoUrl: null
  },
  {
    id: 'voicebridge',
    title: 'VoiceBridge – Every Voice Matters',
    subtitle: 'Speech Recognition & Language Translation',
    description:
      'An interactive communication platform that converts speech into text, supports text-to-speech, and helps users translate content into their preferred languages. Designed to make communication more accessible through multilingual support.',
    imageSrc: voiceBridgeImg,
    imageAlt: 'VoiceBridge application interface',
    githubUrl: 'https://github.com/suvarnapatil91485-rgb/VoiceBridge',
    liveDemoUrl: 'https://voicebridge-kiha.onrender.com'
  }
];

export const PROFILE = {
  name: 'Varsha KR',
  title: 'AI & ML Student | Aspiring Developer',
  heroIntro:
    "Hi, I'm Varsha KR, a Computer Science student specializing in Artificial Intelligence and Machine Learning at REVA University. I'm passionate about programming, problem-solving and exploring how technology can create meaningful solutions. I'm continuously developing my skills in Python, web development, data structures and AI while working on projects that turn ideas into reality.",
  aboutParagraphs: [
    'I am an enthusiastic B.Tech student specializing in Artificial Intelligence and Machine Learning at REVA University, driven by curiosity about how intelligent systems and clean software engineering solve everyday problems.',
    'My learning focus spans core programming foundations, database management, data structures, and modern web development—building step by step through coursework, self-directed study, and practical software projects.'
  ],
  heroGraphicSrc: heroGraphicImg,
  heroGraphicAlt: 'Abstract 3D geometric neural network sculpture in obsidian and subtle violet light'
};

export const EDUCATION = {
  institution: 'REVA University',
  degree: 'B.Tech in Artificial Intelligence and Machine Learning',
  semester: '3rd Semester',
  expectedGraduation: '2029'
};

export const INITIAL_CERTIFICATIONS: CertificationItem[] = [
  {
    id: 'dsa-python',
    title: 'Data Structures and Algorithms in Python',
    category: 'Programming & Algorithms',
    isDefault: true
  },
  {
    id: 'intro-ai',
    title: 'Introduction to Artificial Intelligence',
    category: 'Artificial Intelligence',
    isDefault: true
  }
];

export const CONTACT_INFO = {
  email: 'varshakr0817@gmail.com',
  linkedinUrl: 'https://www.linkedin.com/in/varsha-kr-3a8898412/',
  githubUrl: null as string | null
};

export const NAV_LINKS = [
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Certifications', href: '#certifications' },
  { label: 'Resume', href: '#resume' }
];

