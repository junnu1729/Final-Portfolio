export interface Project {
  id: number;
  title: string;
  category: string;
  description: string;
  problemStatement: string;
  features: string[];
  technologies: string[];
  challenges: string[];
  futureImprovements: string[];
  image: string;
  liveUrl: string;
  githubUrl: string;
}

export const projects: Project[] = [
  {
    id: 1,
    title: 'AI Butterfly Species Classification',
    category: 'AI/ML',
    description: 'Deep learning model that classifies butterfly species from images with 95% accuracy using CNN architectures and transfer learning.',
    problemStatement: 'Manual butterfly identification is slow and error-prone. Conservationists need automated tools for rapid species monitoring.',
    features: ['Real-time image classification', '95%+ accuracy across 50 species', 'REST API for mobile integration', 'Interactive web dashboard', 'Batch processing support'],
    technologies: ['Python', 'TensorFlow', 'OpenCV', 'Flask', 'React', 'PostgreSQL'],
    challenges: ['Limited training data for rare species', 'Variation in lighting and angles', 'Real-time inference optimization'],
    futureImprovements: ['Expand to 200+ species', 'Mobile app with camera integration', 'Geo-tagged sighting database'],
    image: 'https://images.pexels.com/photos/1563356/pexels-photo-1563356.jpeg?auto=compress&cs=tinysrgb&w=600',
    liveUrl: '#',
    githubUrl: '#',
  },
  {
    id: 2,
    title: 'EduSmart College Portal',
    category: 'Full Stack',
    description: 'Comprehensive college management portal with student management, attendance tracking, grade management, and real-time notifications.',
    problemStatement: 'Colleges rely on fragmented tools for administration, leading to data silos and inefficiency in communication.',
    features: ['Student & faculty dashboards', 'Automated attendance tracking', 'Grade management system', 'Real-time notifications', 'Report generation'],
    technologies: ['React', 'Node.js', 'Express.js', 'MongoDB', 'Socket.io', 'Tailwind CSS'],
    challenges: ['Real-time data synchronization', 'Role-based access control', 'Scalable notification system'],
    futureImprovements: ['AI-powered analytics', 'Mobile app', 'Integration with LMS platforms'],
    image: 'https://images.pexels.com/photos/590022/pexels-photo-590022.jpeg?auto=compress&cs=tinysrgb&w=600',
    liveUrl: '#',
    githubUrl: '#',
  },
  {
    id: 3,
    title: 'Paper Nest',
    category: 'Full Stack',
    description: 'Question paper generation platform with automated question selection, difficulty balancing, and export to multiple formats.',
    problemStatement: 'Creating balanced question papers manually is time-consuming and prone to repetition and uneven difficulty distribution.',
    features: ['Smart question selection algorithm', 'Difficulty balancing engine', 'Multiple export formats (PDF, DOCX)', 'Question bank management', 'Collaborative paper review'],
    technologies: ['Next.js', 'Django', 'PostgreSQL', 'Redis', 'Docker', 'AWS S3'],
    challenges: ['Algorithm for balanced difficulty', 'Concurrent paper generation', 'PDF rendering consistency'],
    futureImprovements: ['AI-generated questions', 'Analytics on paper quality', 'Integration with grading tools'],
    image: 'https://images.pexels.com/photos/6324234/pexels-photo-6324234.jpeg?auto=compress&cs=tinysrgb&w=600',
    liveUrl: '#',
    githubUrl: '#',
  },
  {
    id: 4,
    title: 'BikeBuddy Ride Sharing',
    category: 'Mobile',
    description: 'Real-time bike ride-sharing application with route optimization, fare estimation, and safety features for urban commuters.',
    problemStatement: 'Urban commuters lack affordable and efficient ride-sharing options for two-wheelers, especially during peak hours.',
    features: ['Real-time ride matching', 'Route optimization', 'Fare estimation', 'Safety tracking with SOS', 'Driver & rider ratings'],
    technologies: ['React Native', 'Node.js', 'MongoDB', 'Google Maps API', 'Socket.io', 'Firebase'],
    challenges: ['Real-time location tracking', 'Matching algorithm efficiency', 'Offline mode support'],
    futureImprovements: ['Carpooling for 2-wheelers', 'EV charging station finder', 'Subscription plans'],
    image: 'https://images.pexels.com/photos/5793953/pexels-photo-5793953.jpeg?auto=compress&cs=tinysrgb&w=600',
    liveUrl: '#',
    githubUrl: '#',
  },
  {
    id: 5,
    title: 'AI Voice Assistant',
    category: 'AI/ML',
    description: 'Intelligent voice assistant with natural language understanding, task automation, and multi-platform integration capabilities.',
    problemStatement: 'Existing voice assistants lack customization and fail to understand context-specific commands for professional workflows.',
    features: ['Custom wake word detection', 'Context-aware NLU', 'Multi-platform integrations', 'Voice command automation', 'Conversation history'],
    technologies: ['Python', 'TensorFlow', 'FastAPI', 'WebRTC', 'React', 'Docker'],
    challenges: ['Low-latency speech processing', 'Context retention across sessions', 'Multi-language support'],
    futureImprovements: ['On-device processing', 'Emotional tone detection', 'Proactive suggestions'],
    image: 'https://images.pexels.com/photos/8386440/pexels-photo-8386440.jpeg?auto=compress&cs=tinysrgb&w=600',
    liveUrl: '#',
    githubUrl: '#',
  },
  {
    id: 6,
    title: 'Queue Management System',
    category: 'Full Stack',
    description: 'Digital queue management system with real-time tracking, SMS notifications, and analytics for service centers.',
    problemStatement: 'Physical queues at service centers cause long wait times, customer frustration, and inefficient resource allocation.',
    features: ['Virtual queue booking', 'Real-time queue tracking', 'SMS/WhatsApp notifications', 'Service analytics dashboard', 'Multi-branch support'],
    technologies: ['React', 'Express.js', 'MongoDB', 'Twilio API', 'Redis', 'Docker'],
    challenges: ['Real-time sync across branches', 'SMS delivery reliability', 'Peak hour load management'],
    futureImprovements: ['AI-based wait time prediction', 'Mobile app', 'Integration with CRM systems'],
    image: 'https://images.pexels.com/photos/667838/pexels-photo-667838.jpeg?auto=compress&cs=tinysrgb&w=600',
    liveUrl: '#',
    githubUrl: '#',
  },
  {
    id: 7,
    title: 'LearnHub LMS Platform',
    category: 'Full Stack',
    description: 'Learning management system with live classes, course creation, progress tracking, and certificate generation.',
    problemStatement: 'Educational institutions need affordable, feature-rich LMS solutions that support both synchronous and asynchronous learning.',
    features: ['Live video classes', 'Course builder with drag-drop', 'Progress tracking & analytics', 'Certificate generation', 'Discussion forums'],
    technologies: ['Next.js', 'Node.js', 'PostgreSQL', 'WebRTC', 'AWS', 'Stripe'],
    challenges: ['Low-latency video streaming', 'Scalable course delivery', 'Certificate verification'],
    futureImprovements: ['AI-powered course recommendations', 'Mobile app', 'Gamification features'],
    image: 'https://images.pexels.com/photos/4145354/pexels-photo-4145354.jpeg?auto=compress&cs=tinysrgb&w=600',
    liveUrl: '#',
    githubUrl: '#',
  },
];

export const projectCategories = ['All', 'Full Stack', 'AI/ML', 'Mobile'];
