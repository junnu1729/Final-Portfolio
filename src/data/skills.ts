export interface Skill {
  name: string;
  level: number;
  icon: string;
}

export interface SkillCategory {
  category: string;
  skills: Skill[];
}

export const skillCategories: SkillCategory[] = [
  {
    category: 'Frontend',
    skills: [
      { name: 'HTML5', level: 95, icon: 'code' },
      { name: 'CSS3', level: 90, icon: 'palette' },
      { name: 'JavaScript', level: 92, icon: 'file-code' },
      { name: 'React', level: 90, icon: 'atom' },
      { name: 'Next.js', level: 85, icon: 'globe' },
      { name: 'Tailwind CSS', level: 92, icon: 'wind' },
      { name: 'Bootstrap', level: 80, icon: 'layout-grid' },
    ],
  },
  {
    category: 'Backend',
    skills: [
      { name: 'Node.js', level: 88, icon: 'server' },
      { name: 'Express.js', level: 85, icon: 'route' },
      { name: 'Python', level: 90, icon: 'terminal' },
      { name: 'Django', level: 82, icon: 'shield' },
      { name: 'Flask', level: 80, icon: 'flask-conical' },
      { name: 'REST APIs', level: 90, icon: 'plug' },
    ],
  },
  {
    category: 'Database',
    skills: [
      { name: 'MongoDB', level: 85, icon: 'database' },
      { name: 'MySQL', level: 82, icon: 'table' },
      { name: 'PostgreSQL', level: 80, icon: 'hard-drive' },
      { name: 'Redis', level: 70, icon: 'zap' },
    ],
  },
  {
    category: 'AI/ML',
    skills: [
      { name: 'TensorFlow', level: 80, icon: 'brain' },
      { name: 'OpenCV', level: 75, icon: 'eye' },
      { name: 'Scikit-learn', level: 78, icon: 'chart-bar' },
      { name: 'NLP', level: 72, icon: 'message-square' },
    ],
  },
  {
    category: 'Tools & Platforms',
    skills: [
      { name: 'Git', level: 90, icon: 'git-branch' },
      { name: 'GitHub', level: 92, icon: 'github' },
      { name: 'Docker', level: 78, icon: 'container' },
      { name: 'AWS', level: 72, icon: 'cloud' },
      { name: 'VS Code', level: 95, icon: 'code' },
      { name: 'Linux', level: 80, icon: 'monitor' },
    ],
  },
];
