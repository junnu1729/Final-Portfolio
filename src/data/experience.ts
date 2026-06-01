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
    company: 'Mastervance',
    duration: 'Dec 2025 - Feb 2025',
    description: 'Built and deployed a fullstack application for enterprise client management platform.',
achievements: [
      'Delivered 5+ production-ready full-stack applications',
      'Improved application performance through backend optimization',
      'Implemented secure authentication and role-based access control'
    ],
    type: 'internship',
  },
  {
    id: 2,
    role: 'AI/ML Intern',
    company: 'SmartBridge Educational pvt. limited',
    duration: 'May 2025 - Jul 2025',
    description: 'Developed Butterfly Species Classification.',
    achievements: [
      'Developed an AI-powered butterfly species classification system',
      'Integrated deep learning model with a Flask-based web interface',
      'Improved prediction accuracy through image augmentation techniques'
    ],
    type: 'internship',
  },
  {
    id: 3,
    role: 'Python Developer',
    company: 'Zaalima Web Development',
    duration: 'Mar 2025 - Jun 2025',
    description: 'Delivered custom web solutions for startups and small businesses.',
achievements: [
      'Automated repetitive business workflows using Python and AI',
      'Developed intelligent task automation solutions to improve efficiency',
      'Integrated cloud services and automation tools for seamless operations'
    ],
    type: 'internship',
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
    degree: 'B.Tech in Electronics and Communication Engineering',
    institution: 'G Pullaiah College of Engineering and Technology',
    duration: '2023 - 2027',
    grade: '8.9/10 CGPA',
    highlights: ['Dean\'s List - 4 semesters', 'Technical Head - Coding Club', 'Hackathon Winner - TechFest 2026'],
  },
  {
    id: 2,
    degree: 'Higher Secondary (XII)',
    institution: 'Central Board of Secondary Education',
    duration: '2021 - 2023',
    grade: '90%',
    highlights: ['College Topper in Mathematics', 'Top 10th ranker in whole college'],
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
  { id: 1, title: 'Fundamentals of Deep Learning', issuer: 'Nvidia', date: 'Mar 2026', credentialUrl: 'https://www.linkedin.com/posts/junedjunnu_nvidia-deeplearning-artificialintelligence-share-7466784517039632384-W8Iu/?utm_source=share&utm_medium=member_desktop&rcm=ACoAAFlqHcUBHJwLaGP42aMIQgozyOkGIKj842w' },
  { id: 2, title: 'Certified System Administrator (CSA)', issuer: 'ServiceNow', date: 'May 2026', credentialUrl: 'https://www.linkedin.com/posts/junedjunnu_servicenow-csa-certified-activity-7460522093923799040-kCVF?utm_source=share&utm_medium=member_android&rcm=ACoAAFlqHcUBHJwLaGP42aMIQgozyOkGIKj842w' },
  { id: 3, title: 'Certified Application Developer (CAD)', issuer: 'ServieNow', date: 'Jun 2026', credentialUrl: '#' },
  { id: 4, title: 'Python', issuer: 'Hacker Rank', date: 'Mar 2025', credentialUrl: 'https://www.linkedin.com/posts/junedjunnu_excited-to-share-my-hackerrank-certificate-activity-7401863428304441344-uFHs?utm_source=share&utm_medium=member_desktop&rcm=ACoAAFlqHcUBHJwLaGP42aMIQgozyOkGIKj842w' },
];

export interface Achievement {
  id: number;
  title: string;
  description: string;
  date: string;
}

export const achievements: Achievement[] = [
  { id: 1, title: 'Top at SI coding round', description: 'Got the top rank in the Smart Interviews Coding round', date: 'Dec 2025' },
  { id: 2, title: 'Co-Founder of Ekalavya', description: 'Co-founded a student organization focused on promoting technical skills and innovation', date: 'Apr 2025' },
  { id: 3, title: 'College Top Ranker', description: 'College top second ranker in over all semesters', date: 'Ongoing' },
];
