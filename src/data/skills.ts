export interface SkillItem {
  id: string;
  name: string;
  iconKey:
    | 'python'
    | 'numpy'
    | 'pandas'
    | 'matplotlib'
    | 'seaborn'
    | 'scikit'
    | 'tensorflow'
    | 'fastapi'
    | 'docker'
    | 'git'
    | 'github'
    | 'antigravity'
    | 'vscode';
}

export interface SkillCategory {
  id: string;
  title: string;
  items: SkillItem[];
}

export const SKILLS_SECTION_COPY = {
  heading: 'What I Work With',
  subtitle:
    'Technologies and tools I use to build, analyze, and develop intelligent applications.',
} as const;

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: 'languages',
    title: 'Programming Languages',
    items: [{ id: 'python', name: 'Python', iconKey: 'python' }],
  },
  {
    id: 'data-analysis',
    title: 'Data Analysis & Visualization',
    items: [
      { id: 'numpy', name: 'NumPy', iconKey: 'numpy' },
      { id: 'pandas', name: 'Pandas', iconKey: 'pandas' },
      { id: 'matplotlib', name: 'Matplotlib', iconKey: 'matplotlib' },
      { id: 'seaborn', name: 'Seaborn', iconKey: 'seaborn' },
    ],
  },
  {
    id: 'machine-learning',
    title: 'Machine Learning',
    items: [{ id: 'scikit-learn', name: 'Scikit-learn', iconKey: 'scikit' }],
  },
  {
    id: 'deep-learning',
    title: 'Deep Learning',
    items: [{ id: 'tensorflow', name: 'TensorFlow', iconKey: 'tensorflow' }],
  },
  {
    id: 'backend',
    title: 'Backend Development',
    items: [{ id: 'fastapi', name: 'FastAPI', iconKey: 'fastapi' }],
  },
  {
    id: 'tools',
    title: 'Tools & Technologies',
    items: [
      { id: 'docker', name: 'Docker', iconKey: 'docker' },
      { id: 'git', name: 'Git', iconKey: 'git' },
      { id: 'github', name: 'GitHub', iconKey: 'github' },
    ],
  },
  {
    id: 'editors',
    title: 'Development Environments / Editors',
    items: [
      { id: 'antigravity', name: 'Google Antigravity', iconKey: 'antigravity' },
      { id: 'vscode', name: 'Visual Studio Code', iconKey: 'vscode' },
    ],
  },
];
