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
  title: 'Breast Cancer Detection using Machine Learning',
  category: 'AI/ML',
  description: 'Machine Learning model that predicts breast cancer diagnosis using clinical dataset features with 95.9% classification accuracy.',
  problemStatement: 'Early detection of breast cancer is critical for effective treatment. Manual diagnosis can be time-consuming and prone to errors, requiring an intelligent system for accurate prediction and analysis.',
  features: [
    '95.9% classification accuracy',
    'Data preprocessing and feature engineering',
    'Exploratory Data Analysis (EDA)',
    'Confusion matrix and performance metrics',
    'Prediction generation using supervised learning'
  ],
  technologies: [
    'Python',
    'Scikit-learn',
    'Pandas',
    'NumPy',
    'Machine Learning'
  ],
  challenges: [
    'Handling missing and noisy healthcare data',
    'Feature selection and optimization',
    'Preventing model overfitting',
    'Ensuring reliable prediction accuracy'
  ],
  futureImprovements: [
    'Deploy as a web application',
    'Integrate deep learning models',
    'Support real-time patient data analysis',
    'Add explainable AI (XAI) features for medical insights'
  ],
  image: 'https://images.pexels.com/photos/4225920/pexels-photo-4225920.jpeg?auto=compress&cs=tinysrgb&w=600',
  liveUrl: 'https://github.com/junnu1729/AI-/blob/main/Data_Preprocessing_Template.ipynb',
  githubUrl: 'https://github.com/junnu1729/AI-/blob/main/Data_Preprocessing_Template.ipynb',
},
  {
    id: 2,
    title: 'Smart Study Assistant',
    category: 'Full Stack',
    description: 'Comprehensive college study material management portal with student management, study material organization, and real-time notifications for deadlines and events.',
    problemStatement: 'Colleges rely on fragmented tools for administration, leading to data silos and inefficiency in communication.',
    features: ['Student dashboards', 'Study materials management', 'Event management system', 'Real-time notifications', 'Report generation'],
    technologies: ['React', 'Node.js', 'Express.js', 'MongoDB', 'Socket.io', 'Tailwind CSS'],
    challenges: ['Real-time data synchronization', 'Role-based access control', 'Scalable notification system'],
    futureImprovements: ['AI-powered analytics', 'Mobile app', 'Integration with LMS platforms'],
    image: 'https://images.pexels.com/photos/590022/pexels-photo-590022.jpeg?auto=compress&cs=tinysrgb&w=600',
    liveUrl: 'https://student-ai-gamma.vercel.app/',
    githubUrl: 'https://github.com/junnu1729/StudentAI',
  },
  {
    id: 3,
    title: 'PDF Library',
    category: 'Full Stack',
    description: 'All semester related question papers related PDFs all are available in one place.',
    problemStatement: 'Students need a centralized location to access all semester-related question papers in PDF format.',
    features: ['Smart question selection algorithm', 'Difficulty balancing engine', 'Multiple export formats (PDF, DOCX)', 'Question bank management', 'Collaborative paper review'],
    technologies: ['Next.js', 'Django', 'PostgreSQL', 'HTML', 'CSS', 'JavaScript'],
    challenges: ['Algorithm for balanced difficulty', 'Concurrent paper generation', 'PDF rendering consistency'],
    futureImprovements: ['AI-generated questions', 'Analytics on paper quality', 'Integration with grading tools'],
    image: 'https://images.pexels.com/photos/6324234/pexels-photo-6324234.jpeg?auto=compress&cs=tinysrgb&w=600',
    liveUrl: 'https://pdf-library-5.onrender.com',
    githubUrl: 'https://github.com/junnu1729/PDF_LIBRARY',
  },
{
  id: 4,
  title: 'Ping Pong Game',
  category: 'Game Development',
  description: 'An interactive Ping Pong game built with JavaScript featuring smooth paddle controls, real-time ball physics, score tracking, and responsive gameplay.',
  problemStatement: 'Develop a fun and engaging browser-based game that demonstrates game logic, collision detection, and real-time user interaction.',
  features: ['Player paddle controls','Real-time ball movement','Collision detection','Score tracking system','Responsive game interface'],
  technologies: ['HTML5','CSS3','JavaScript','Django'],
  challenges: ['Implementing accurate collision detection','Managing ball physics and speed','Ensuring smooth gameplay across devices'],
  futureImprovements: ['AI opponent mode','Multiplayer support','Difficulty levels','Sound effects and animations'],
  image: 'https://images.pexels.com/photos/209977/pexels-photo-209977.jpeg?auto=compress&cs=tinysrgb&w=600',
  liveUrl: 'https://junnu1729.github.io/PingPong/',
  githubUrl: 'https://github.com/junnu1729/PingPong'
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
    liveUrl: 'https://github.com/junnu1729/voice',
    githubUrl: 'https://github.com/junnu1729/voice',
  },
{
  id: 6,
  title: 'Mastervance Web Development',
  category: 'Frontend Development',
  description: 'Developed responsive and modern web interfaces with a focus on user experience, performance optimization, and cross-device compatibility.',
  problemStatement: 'Businesses require visually appealing and user-friendly websites that provide seamless experiences across different devices and screen sizes.',
  features: ['Responsive Design', 'Interactive UI Components', 'Modern Landing Pages', 'Cross-Browser Compatibility', 'Performance Optimization'],
  technologies: ['HTML5', 'CSS3', 'JavaScript', 'React.js', 'Bootstrap', 'GitHub'],
  challenges: ['Ensuring Responsive Layouts', 'Optimizing Page Performance', 'Maintaining Consistent UI Across Browsers'],
  futureImprovements: ['Advanced Animations', 'Dark Mode Support', 'Progressive Web App Features', 'Enhanced Accessibility'],
  image: 'https://images.pexels.com/photos/196644/pexels-photo-196644.jpeg?auto=compress&cs=tinysrgb&w=600',
  liveUrl: '#',
  githubUrl: '#',
},
{
  id: 7,
  title: 'AI PDF ChatBot',
  category: 'AI / Full Stack',
  description: 'An intelligent chatbot that enables users to upload PDF documents and ask questions, providing accurate context-aware answers using AI.',
  problemStatement: 'Users often spend significant time searching through lengthy documents to find relevant information.',
  features: ['PDF Upload', 'AI-Powered Question Answering', 'Context-Aware Responses', 'Document Text Extraction', 'Interactive Chat Interface'],
  technologies: ['Python', 'Flask', 'LangChain', 'Google Gemini API', 'FAISS', 'HTML', 'CSS', 'JavaScript'],
  challenges: ['Accurate Information Retrieval', 'Large Document Processing', 'Context Management'],
  futureImprovements: ['Multi-PDF Support', 'Voice Interaction', 'Document Summarization', 'Support for DOCX & PPT Files'],
  image: 'https://images.pexels.com/photos/7567443/pexels-photo-7567443.jpeg?auto=compress&cs=tinysrgb&w=600',
  liveUrl: 'https://github.com/junnu1729/AI-PDF-Chat-bot',
  githubUrl: 'https://github.com/junnu1729/AI-PDF-Chat-bot',
},
    {
    id: 8,
    title: 'Suduko Solver',
    category: 'Full Stack',
    description: 'A web-based Sudoku solver with real-time validation and hint generation.',
    problemStatement: 'Players need a reliable tool to solve Sudoku puzzles with instant feedback and helpful hints.',
    features: ['Real-time validation', 'Hint generation', 'Puzzle difficulty levels', 'Solution verification'],
    technologies: ['Django', 'JavaScript', 'CSS', 'HTML'],

    challenges: ['Low-latency video streaming', 'Scalable course delivery', 'Certificate verification'],
    futureImprovements: ['AI-powered course recommendations', 'Mobile app', 'Gamification features'],
    image: 'https://images.pexels.com/photos/546819/pexels-photo-546819.jpeg?auto=compress&cs=tinysrgb&w=600',
    liveUrl: 'https://github.com/junnu1729/suduko',
    githubUrl: 'https://github.com/junnu1729/suduko',
  },
    {
    id: 9,
    title: 'Face Mask Detection Based on Video',
    category: 'AI/ML',
    description: 'A computer vision application for detecting face masks in real-time video feeds.',
    problemStatement: 'There is a need for an automated solution to detect face mask compliance in public spaces.',
    features: ['Real-time face detection', 'Mask classification', 'Alert system', 'Analytics dashboard'],
    technologies: ['Python', 'OpenCV', 'TensorFlow', 'Flask'],
    challenges: ['Low-latency video streaming', 'Scalable course delivery', 'Certificate verification'],
    futureImprovements: ['AI-powered course recommendations', 'Mobile app', 'Gamification features'],
    image: 'https://images.pexels.com/photos/3952234/pexels-photo-3952234.jpeg?auto=compress&cs=tinysrgb&w=600',
    liveUrl: 'https://github.com/junnu1729/AI-projects',
    githubUrl: 'https://github.com/junnu1729/AI-projects',
  },
    {
    id: 10,
    title: 'AI Butterfly Species Classification',
    category: 'AI/ML',
    description: 'Deep learning model that classifies butterfly species from images with 95% accuracy using CNN architectures and transfer learning.',
    problemStatement: 'Manual butterfly identification is slow and error-prone. Conservationists need automated tools for rapid species monitoring.',
    features: ['Real-time image classification', '95%+ accuracy across 50 species', 'REST API for mobile integration', 'Interactive web dashboard', 'Batch processing support'],
    technologies: ['Python', 'TensorFlow', 'OpenCV', 'Flask', 'React', 'PostgreSQL'],
    challenges: ['Limited training data for rare species', 'Variation in lighting and angles', 'Real-time inference optimization'],
    futureImprovements: ['Expand to 200+ species', 'Mobile app with camera integration', 'Geo-tagged sighting database'],
    image: 'https://images.pexels.com/photos/1563356/pexels-photo-1563356.jpeg?auto=compress&cs=tinysrgb&w=600',
    liveUrl: 'https://github.com/junnu1729/butter',
    githubUrl: 'https://github.com/junnu1729/butter',
  },
];

export const projectCategories = ['All', 'Full Stack', 'AI/ML', 'Mobile'];
