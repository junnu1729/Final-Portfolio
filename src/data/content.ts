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
    name: 'Poorna Hari',
    role: 'Founder & CEO',
    company: 'Mastervance',
    content: 'Your work was good,and your coordination with the team was also good. Your updates regarding tasks were clear and timely. You are capable of learning new things quickly. One thing to improve is informing about leaves in advance and giving better priority to assigned work. Overall, your performance was good, and we appreciate your efforts during the internship.',
    avatar: 'https://media.licdn.com/dms/image/v2/D5603AQFzl9eiYSCxrw/profile-displayphoto-shrink_200_200/B56ZedNsCbH8Ac-/0/1750689301633?e=2147483647&v=beta&t=99x3NYfRddb1zjvdccNhq6mzvuvNhJi-m3dImRNaxks',
    rating: 5,
  },
  {
    id: 2,
    name: 'Karthik',
    role: 'Co Founder & CTO',
    company: 'Mastervance',
    content: 'You did the best work, you are accountable and the improvement part works on your creativity..  All the best ✨',
    avatar: 'https://media.licdn.com/dms/image/v2/D5603AQG5sxMea5uw2A/profile-displayphoto-scale_200_200/B56ZnE8ulNI8Ak-/0/1759945882481?e=2147483647&v=beta&t=jiYPkJBttLWQHw319lClYZg2ZTYeyFBUNeYRZDYbq7g',
    rating: 5,
  },
  {
    id: 3,
    name: 'Malleshwari',
    role: 'Startup Founder',
    company: 'Mastervance',
    content: 'Built our entire e-commerce platform from scratch. Professional, communicative, and delivered ahead of schedule. The site handles thousands of daily transactions flawlessly.',
    avatar: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=150',
    rating: 5,
  },
];

export const stats = [
  { label: 'Projects Completed', value: 25, suffix: '+' },
  { label: 'GitHub Repos', value: 40, suffix: '+' },
  { label: 'Happy Clients', value: 5, suffix: '+' },
  { label: 'LeetCode Problems', value: 100, suffix: '+' },
];

export const socialLinks = [
  { name: 'GitHub', url: 'https://github.com', icon: 'github' },
  { name: 'LinkedIn', url: 'https://linkedin.com', icon: 'linkedin' },
  { name: 'Twitter', url: 'https://twitter.com', icon: 'twitter' },
  { name: 'Email', url: 'mailto:hello@example.com', icon: 'mail' },
];
