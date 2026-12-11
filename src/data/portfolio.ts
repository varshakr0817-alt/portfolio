


import heroGraphicImg from '../assets/images/hero_ai_neural_graphic_1796308145448.jpg';
import placementPrepImg from '../assets/images/placement_prep_abstract_1796308145033.jpg';
import voiceBridgeImg from '../assets/images/voicebridge.png';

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
