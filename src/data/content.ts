export interface Service {
  id: number;
  title: string;
  description: string;
  icon: string;
  features: string[];
}

export const services: Service[] = [
  {
    id: 1,
    title: 'Web Development',
    description: 'Building responsive, performant websites with modern frameworks and best practices.',
    icon: 'globe',
    features: ['React & Next.js', 'Responsive Design', 'SEO Optimization', 'Performance Tuning'],
  },
  {
    id: 2,
    title: 'Full Stack Development',
    description: 'End-to-end application development from database design to deployment and monitoring.',
    icon: 'layers',
    features: ['Node.js & Python', 'Database Design', 'API Development', 'Cloud Deployment'],
  },
  {
    id: 3,
    title: 'AI Application Development',
    description: 'Building intelligent applications with machine learning models and NLP capabilities.',
    icon: 'brain',
    features: ['Model Training', 'Computer Vision', 'NLP Solutions', 'MLOps Pipeline'],
  },
  {
    id: 4,
    title: 'UI/UX Design',
    description: 'Crafting intuitive, beautiful interfaces that delight users and drive engagement.',
    icon: 'pen-tool',
    features: ['User Research', 'Wireframing', 'Prototyping', 'Design Systems'],
  },
  {
    id: 5,
    title: 'Automation Solutions',
    description: 'Streamlining workflows with custom automation scripts and CI/CD pipelines.',
    icon: 'settings',
    features: ['Workflow Automation', 'CI/CD Pipelines', 'Data Processing', 'API Integrations'],
  },
];

export interface Testimonial {
  id: number;
  name: string;
  role: string;
  company: string;
  content: string;
  avatar: string;
  rating: number;
}

export const testimonials: Testimonial[] = [
  {
    id: 1,
    name: 'Sarah Chen',
    role: 'Engineering Manager',
    company: 'TechCorp Solutions',
    content: 'One of the most talented interns I\'ve worked with. Delivered production-ready code from day one and brought innovative solutions to our scaling challenges.',
    avatar: 'https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=150',
    rating: 5,
  },
  {
    id: 2,
    name: 'Dr. Raj Patel',
    role: 'Research Director',
    company: 'DataVerse Labs',
    content: 'Exceptional ability to translate research concepts into working prototypes. The defect detection system he built exceeded our accuracy benchmarks significantly.',
    avatar: 'https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=150',
    rating: 5,
  },
  {
    id: 3,
    name: 'Emily Rodriguez',
    role: 'Startup Founder',
    company: 'GreenLeaf Commerce',
    content: 'Built our entire e-commerce platform from scratch. Professional, communicative, and delivered ahead of schedule. The site handles thousands of daily transactions flawlessly.',
    avatar: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=150',
    rating: 5,
  },
];

export const stats = [
  { label: 'Projects Completed', value: 25, suffix: '+' },
  { label: 'GitHub Repos', value: 40, suffix: '+' },
  { label: 'Happy Clients', value: 15, suffix: '+' },
  { label: 'LeetCode Problems', value: 500, suffix: '+' },
];

export const socialLinks = [
  { name: 'GitHub', url: 'https://github.com', icon: 'github' },
  { name: 'LinkedIn', url: 'https://linkedin.com', icon: 'linkedin' },
  { name: 'Twitter', url: 'https://twitter.com', icon: 'twitter' },
  { name: 'Email', url: 'mailto:hello@example.com', icon: 'mail' },
];
