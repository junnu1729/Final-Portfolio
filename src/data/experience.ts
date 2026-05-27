export interface Experience {
  id: number;
  role: string;
  company: string;
  duration: string;
  description: string;
  achievements: string[];
  type: 'internship' | 'project' | 'freelance';
}

export const experiences: Experience[] = [
  {
    id: 1,
    role: 'Full Stack Developer Intern',
    company: 'TechCorp Solutions',
    duration: 'Jun 2025 - Aug 2025',
    description: 'Built and deployed microservices for enterprise client management platform.',
    achievements: [
      'Reduced API response time by 40% through query optimization',
      'Implemented real-time notification system serving 10K+ users',
      'Led frontend migration from jQuery to React',
    ],
    type: 'internship',
  },
  {
    id: 2,
    role: 'AI/ML Research Intern',
    company: 'DataVerse Labs',
    duration: 'Jan 2025 - May 2025',
    description: 'Developed computer vision models for automated quality inspection in manufacturing.',
    achievements: [
      'Achieved 97% defect detection accuracy with custom CNN architecture',
      'Published findings in IEEE conference proceedings',
      'Deployed model on edge devices for real-time inference',
    ],
    type: 'internship',
  },
  {
    id: 3,
    role: 'Freelance Web Developer',
    company: 'Self-employed',
    duration: 'Mar 2024 - Present',
    description: 'Delivered custom web solutions for startups and small businesses.',
    achievements: [
      'Completed 15+ projects across e-commerce, SaaS, and portfolio sites',
      'Maintained 5-star client satisfaction rating',
      'Built reusable component library for faster delivery',
    ],
    type: 'freelance',
  },
];

export interface Education {
  id: number;
  degree: string;
  institution: string;
  duration: string;
  grade: string;
  highlights: string[];
}

export const education: Education[] = [
  {
    id: 1,
    degree: 'B.Tech in Computer Science Engineering',
    institution: 'National Institute of Technology',
    duration: '2022 - 2026',
    grade: '8.7/10 CGPA',
    highlights: ['Dean\'s List - 4 semesters', 'Technical Head - Coding Club', 'Hackathon Winner - TechFest 2024'],
  },
  {
    id: 2,
    degree: 'Higher Secondary (XII)',
    institution: 'Central Board of Secondary Education',
    duration: '2020 - 2022',
    grade: '92.4%',
    highlights: ['School Topper in Mathematics', 'Science Olympiad Gold Medalist'],
  },
];

export interface Certificate {
  id: number;
  title: string;
  issuer: string;
  date: string;
  credentialUrl: string;
}

export const certificates: Certificate[] = [
  { id: 1, title: 'AWS Cloud Practitioner', issuer: 'Amazon Web Services', date: 'Mar 2025', credentialUrl: '#' },
  { id: 2, title: 'TensorFlow Developer', issuer: 'Google', date: 'Jan 2025', credentialUrl: '#' },
  { id: 3, title: 'Meta Frontend Developer', issuer: 'Meta (Coursera)', date: 'Oct 2024', credentialUrl: '#' },
  { id: 4, title: 'Docker Certified Associate', issuer: 'Docker Inc.', date: 'Aug 2024', credentialUrl: '#' },
];

export interface Achievement {
  id: number;
  title: string;
  description: string;
  date: string;
}

export const achievements: Achievement[] = [
  { id: 1, title: 'Smart India Hackathon Winner', description: 'Won the national-level hackathon with an AI-driven waste management solution.', date: 'Dec 2024' },
  { id: 2, title: 'Google Summer of Code Contributor', description: 'Contributed to an open-source ML library for data preprocessing pipelines.', date: 'Aug 2024' },
  { id: 3, title: 'LeetCode Rating 1850+', description: 'Solved 500+ problems with consistent daily practice.', date: 'Ongoing' },
];
