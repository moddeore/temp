export interface ProjectItem {
  id: string;
  title: string;
  date: string;
  status?: string;
  featured: boolean;
  shortDescription: string;
  fullDescription: string;
  technologies: string[];
  links: {
    github?: string;
    live?: string;
    liveLabel?: string;
  };
  image: string;
  images: string[];
}

export interface ExperienceItem {
  company: string;
  role: string;
  duration: string;
  location: string;
  category: string;
  current: boolean;
  description: string[];
  technologies: string[];
}

export interface SkillItem {
  name: string;
  level: number;
  category: string;
}

export interface SkillDomain {
  id: string;
  name: string;
  description: string;
  color: string;
  lightColor: string;
}

export interface HackathonItem {
  id: string;
  title: string;
  achievement: string;
  date: string;
  team: string;
  description: string;
  fullDescription: string;
  image?: string;
  images: string[];
  link?: string;
}

export interface EventItem {
  id: string;
  title: string;
  eventType: 'Inauguration' | 'award' | 'Felicitation' | 'Guidance_Session' | 'organizer' | 'competition';
  date: string;
  location: string;
  audience: string;
  description: string;
  fullDescription: string;
  image?: string;
  galleryAspect?: 'square' | 'portrait';
  images: string[];
  link?: string;
}

export interface AffiliationItem {
  number: string;
  name: string;
  role: string;
  category: string;
  description: string;
}

export interface CertificationItem {
  title: string;
  issuer: string;
  description: string;
  url: string;
}

export interface EducationItem {
  institution: string;
  degree: string;
  duration: string;
  score: string;
}

export const SITE = {
  fullName: 'MOD DEORE',
  copyrightName: 'Mod Deore',
  email: 'moddeore2006@gmail.com',
  location: 'Pune, India',
  resumeUrl: '/Mod_Resume.pdf',
  heroDesktop: '/hero/hero-desktop.jpg',
  heroMobile: '/hero/hero-mobile.jpg',
  heroHeadline: ['BUILDING', 'INTELLIGENT', 'SYSTEMS'] as const,
  heroTags: ['AI/ML', 'NLP', 'Full-Stack', 'GenAI'] as const,
  heroLeftTagline: ['Engineering AI-Powered Apps,', 'ML Models & Scalable REST APIs.'] as const,
  heroRightSlogan: ['AI SOLUTIONS FOR', 'REAL-WORLD IMPACT'] as const,
  heroRightTagline: ['Exploring. Building. Deploying.', 'Practical Software & AI.'] as const,
  socials: {
    github: 'https://github.com/moddeore',
    linkedin: 'https://www.linkedin.com/in/mod-deore-836504345/',
    leetcode: 'https://leetcode.com/u/mod1004/',
    instagram: 'https://www.instagram.com/mod_deore',
  },
};

export const PROFILE_OVERVIEW = [
  { label: 'Current Role', value: 'Computer Engineering Undergraduate · AI/ML & Full-Stack Developer' },
  { label: 'Education', value: 'B.Tech in Computer Engineering — MIT Academy of Engineering (CGPA: 9.02)' },
  { label: 'Experience', value: 'Student Intern at MIT Academy of Engineering (Jun – Aug 2026)' },
  { label: 'Campus Leadership', value: 'Campus Marketing Officer (CMO), 10X Club — Coding Ninjas MITAOE' },
];

export const EDUCATION: EducationItem[] = [
  {
    institution: 'MIT Academy of Engineering, Pune',
    degree: 'B.Tech in Computer Engineering',
    duration: '2024 – 2028',
    score: 'CGPA: 9.02',
  },
  {
    institution: 'Higher Secondary Certificate (HSC)',
    degree: 'Class XII',
    duration: 'Jun 2023 – Feb 2024',
    score: '80.60%',
  },
  {
    institution: 'Secondary School Certificate (SSC)',
    degree: 'Class X',
    duration: 'Jun 2021 – Feb 2022',
    score: '94.40%',
  },
];

export const CORE_EXPERTISE = [
  {
    name: 'AI / ML & Deep Learning',
    color: 'from-indigo-500 to-purple-600',
    skills: [
      { name: 'Machine Learning', hex: '#8b5cf6' },
      { name: 'NLP', hex: '#ec4899' },
      { name: 'Deep Learning', hex: '#38bdf8' },
      { name: 'TensorFlow / MobileNetV2', hex: '#f97316' },
    ],
  },
  {
    name: 'Generative & Agentic AI',
    color: 'from-fuchsia-500 to-rose-600',
    skills: [
      { name: 'Generative AI', hex: '#e879f9' },
      { name: 'LLMs', hex: '#a78bfa' },
      { name: 'Agentic AI', hex: '#38bdf8' },
      { name: 'GeoAI', hex: '#14b8a6' },
    ],
  },
  {
    name: 'Backend & APIs',
    color: 'from-cyan-500 to-blue-600',
    skills: [
      { name: 'Flask', hex: '#e5e7eb' },
      { name: 'FastAPI', hex: '#009688' },
      { name: 'REST APIs', hex: '#3b82f6' },
      { name: 'JWT Auth', hex: '#f59e0b' },
    ],
  },
  {
    name: 'Full-Stack & Frontend',
    color: 'from-emerald-500 to-teal-600',
    skills: [
      { name: 'React', hex: '#38bdf8' },
      { name: 'Node.js', hex: '#22c55e' },
      { name: 'Express.js', hex: '#94a3b8' },
      { name: 'HTML / CSS / JS', hex: '#f59e0b' },
    ],
  },
  {
    name: 'Databases & Data',
    color: 'from-slate-600 to-sky-700',
    skills: [
      { name: 'MongoDB', hex: '#22c55e' },
      { name: 'MySQL / Oracle DB', hex: '#4479A1' },
      { name: 'Pandas', hex: '#6366f1' },
      { name: 'Data Preprocessing', hex: '#14b8a6' },
    ],
  },
  {
    name: 'Cloud, DevOps & Languages',
    color: 'from-blue-500 to-indigo-600',
    skills: [
      { name: 'Python', hex: '#3776AB' },
      { name: 'Java (8+) / C++', hex: '#f97316' },
      { name: 'Docker', hex: '#38bdf8' },
      { name: 'AWS', hex: '#fbbf24' },
    ],
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    company: 'MIT Academy of Engineering',
    role: 'Student Intern — Employee Attendance & Shift Management System',
    duration: 'June 2026 – August 2026',
    location: 'Pune, India',
    category: 'Backend Development',
    current: true,
    description: [
      'Developed 16 REST API endpoints using Python and Flask to support employee shift allocation, attendance tracking, and leave management workflows.',
      'Integrated Oracle Database using parameterized SQL queries, implementing data validation, CRUD operations, and exception handling to ensure reliable data management.',
    ],
    technologies: ['Python', 'Flask', 'REST APIs', 'Oracle Database', 'SQL', 'CRUD'],
  },
];

export const SKILL_DOMAINS: SkillDomain[] = [
  {
    id: 'ai-ml',
    name: 'AI / ML & Deep Learning',
    description: 'Machine learning, deep learning, NLP, CNNs, computer vision',
    color: 'from-indigo-600 to-purple-600',
    lightColor: 'from-indigo-400 to-purple-400',
  },
  {
    id: 'languages',
    name: 'Languages',
    description: 'Core programming languages for AI, backend, and DSA',
    color: 'from-blue-600 to-indigo-600',
    lightColor: 'from-blue-400 to-indigo-400',
  },
  {
    id: 'backend-fullstack',
    name: 'Backend & Full-Stack',
    description: 'REST APIs, authentication, MERN & Python web frameworks',
    color: 'from-fuchsia-600 to-rose-600',
    lightColor: 'from-fuchsia-400 to-rose-400',
  },
  {
    id: 'data',
    name: 'Data Processing & ML Tools',
    description: 'Data cleaning, preprocessing, feature extraction, analysis',
    color: 'from-cyan-600 to-sky-600',
    lightColor: 'from-cyan-400 to-sky-400',
  },
  {
    id: 'databases',
    name: 'Databases',
    description: 'Relational & NoSQL schema design, aggregation, JDBC',
    color: 'from-emerald-600 to-teal-600',
    lightColor: 'from-emerald-400 to-teal-400',
  },
  {
    id: 'cloud-concepts',
    name: 'Cloud, DevOps & Concepts',
    description: 'Containers, AWS services, DSA, OOP, system design',
    color: 'from-slate-600 to-gray-700',
    lightColor: 'from-slate-300 to-gray-400',
  },
  {
    id: 'exploring',
    name: 'Currently Exploring',
    description: 'Next-gen AI workflows, LLMs, agents & geospatial AI',
    color: 'from-purple-600 to-pink-600',
    lightColor: 'from-purple-400 to-pink-400',
  },
];

export const SKILLS: SkillItem[] = [
  // AI/ML & DL
  { name: 'Machine Learning', level: 88, category: 'ai-ml' },
  { name: 'Deep Learning / CNNs', level: 85, category: 'ai-ml' },
  { name: 'NLP', level: 86, category: 'ai-ml' },
  { name: 'TensorFlow / Keras', level: 85, category: 'ai-ml' },
  { name: 'MobileNetV2', level: 82, category: 'ai-ml' },
  { name: 'scikit-learn', level: 86, category: 'ai-ml' },
  // Languages
  { name: 'Python', level: 92, category: 'languages' },
  { name: 'Java (8+)', level: 84, category: 'languages' },
  { name: 'C++', level: 80, category: 'languages' },
  { name: 'JavaScript (ES6+)', level: 82, category: 'languages' },
  { name: 'SQL', level: 86, category: 'languages' },
  // Backend & Full-Stack
  { name: 'Flask', level: 88, category: 'backend-fullstack' },
  { name: 'FastAPI', level: 85, category: 'backend-fullstack' },
  { name: 'REST APIs', level: 90, category: 'backend-fullstack' },
  { name: 'JWT Authentication', level: 84, category: 'backend-fullstack' },
  { name: 'React / Vite', level: 83, category: 'backend-fullstack' },
  { name: 'Node.js / Express', level: 82, category: 'backend-fullstack' },
  // Data Processing & ML Tools
  { name: 'Pandas', level: 88, category: 'data' },
  { name: 'NumPy', level: 86, category: 'data' },
  { name: 'Data Cleaning', level: 88, category: 'data' },
  { name: 'Data Preprocessing', level: 88, category: 'data' },
  { name: 'Streamlit', level: 84, category: 'data' },
  // Databases
  { name: 'MongoDB', level: 84, category: 'databases' },
  { name: 'MySQL', level: 85, category: 'databases' },
  { name: 'Oracle Database', level: 80, category: 'databases' },
  // Cloud, DevOps & Concepts
  { name: 'Docker', level: 75, category: 'cloud-concepts' },
  { name: 'AWS (EC2, S3, IAM)', level: 76, category: 'cloud-concepts' },
  { name: 'DSA & OOP', level: 88, category: 'cloud-concepts' },
  { name: 'Multithreading', level: 78, category: 'cloud-concepts' },
  { name: 'System Design', level: 75, category: 'cloud-concepts' },
  // Currently Exploring
  { name: 'Generative AI', level: 75, category: 'exploring' },
  { name: 'LLMs', level: 75, category: 'exploring' },
  { name: 'Agentic AI', level: 72, category: 'exploring' },
  { name: 'GeoAI', level: 68, category: 'exploring' },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'alithea-ai',
    title: 'ALITHEA.AI — Content Authenticity Detection',
    date: '2026',
    featured: true,
    shortDescription:
      'Full-stack AI content detection platform verifying image and text authenticity with deep learning CNNs, ML ensembles, confidence scores, and cybercrime guidance.',
    fullDescription:
      'ALITHEA.AI is a full-stack AI content detection platform built to verify media authenticity and help users identify deepfakes and synthetic misinformation. It supports drag-and-drop image analysis and text classification with selectable unigram and bigram modes, returning binary predictions, confidence scores, cybercrime reporting guidance, and geolocation-triggered police station contacts for flagged images. Built with React 19, Vite, and React Router, the frontend consumes a FastAPI REST API using Pydantic validation and CORS middleware. Image inference runs a TensorFlow/Keras CNN (MobileNetV2) on 224×224 RGB tensors preprocessed with Pillow and NumPy, while text detection ensembles Naive Bayes, Logistic Regression, Random Forest, and LightGBM models serialized with joblib. Configured as a Vercel monorepo with lazy global model loading, it streamlines end-to-end content verification.',
    technologies: ['Python', 'FastAPI', 'React 19', 'Vite', 'TensorFlow / Keras', 'MobileNetV2', 'LightGBM', 'scikit-learn', 'Pillow', 'NumPy', 'joblib'],
    links: {
      github: 'https://github.com/moddeore/ALITHEA.AI',
      live: 'https://alithea-ai.vercel.app',
    },
    image: '/media/projects/alithea-ai/01.png',
    images: Array.from({ length: 7 }, (_, i) => `/media/projects/alithea-ai/0${i + 1}.png`),
  },
  {
    id: 'nexusguard',
    title: 'NexusGuard — AI Agent Security Gateway',
    date: '2026',
    status: 'In Development',
    featured: true,
    shortDescription:
      'Role-based AI agent security gateway enforcing ALLOW/REVIEW/BLOCK decisions, human-in-the-loop admin approvals, and read-only compliance audit trails.',
    fullDescription:
      'NexusGuard ("Trust every agent. Verify every action.") is a multi-role AI agent governance and security gateway platform with dedicated Employee, Security Administrator, and Compliance Auditor portals. It intercepts sensitive AI agent operations (such as read-only customer/KYC lookups and customer email updates), enforces gateway authorization policies with ALLOW, REVIEW, and BLOCK decisions, routes sensitive write actions through a human-in-the-loop admin approval queue before executing atomic MongoDB updates, and records every event in a searchable, filterable read-only security audit trail.',
    technologies: ['MongoDB', 'AI Agent Governance', 'RBAC', 'Approval Workflows', 'Audit Logging'],
    links: {
      github: 'https://github.com/moddeore/NexusGuard',
      live: 'https://nexusguard-tt8s.onrender.com',
      liveLabel: 'Prototype',
    },
    image: '/media/projects/nexusguard/01.png',
    images: Array.from({ length: 9 }, (_, i) => `/media/projects/nexusguard/0${i + 1}.png`),
  },
  {
    id: 'eduexpress',
    title: 'EduExpress — AI YouTube Learning Recommender',
    date: '2025',
    featured: true,
    shortDescription:
      'Ranks educational YouTube videos for multi-topic queries using YouTube Data API v3 and Google Gemini AI coverage scoring.',
    fullDescription:
      "EduExpress is a web application built to help learners discover and rank relevant educational YouTube videos for multi-topic queries. Users enter comma-separated topics through a responsive HTML5, CSS3, and ES6+ JavaScript interface, and a Node.js and Express backend queries the YouTube Data API v3 via Axios to retrieve candidate videos. Google Gemini AI (gemini-1.5-flash) then evaluates each video's title, description, and channel via structured JSON prompting to generate an overall coverage percentage and per-topic breakdown. The REST API includes environment-based key management, request validation, health-check monitoring, graceful mock fallbacks, and Vercel serverless configuration. By ordering results by topic coverage, EduExpress eliminates manual filtering and helps students quickly select focused study material.",
    technologies: ['Node.js', 'Express.js', 'Google Gemini AI', 'YouTube Data API v3', 'Axios', 'JavaScript', 'REST APIs', 'Vercel'],
    links: {
      github: 'https://github.com/moddeore/EduExpress',
      live: 'https://edu-express-f51i.vercel.app/',
    },
    image: '/media/projects/eduexpress/01.png',
    images: Array.from({ length: 7 }, (_, i) => `/media/projects/eduexpress/0${i + 1}.png`),
  },
  {
    id: 'sevasetu',
    title: 'SevaSetu — Civic Governance Platform',
    date: '2026',
    featured: true,
    shortDescription:
      'Full-stack civic governance and surplus food donation platform with ward-scoped issue tracking, postal-code NGO matching, RBAC, and analytics dashboards.',
    fullDescription:
      'SevaSetu is a full-stack civic governance and surplus food donation platform designed to streamline municipal issue resolution and connect local donors with approved NGOs. The application supports ward-scoped issue reporting and lifecycle tracking, postal-code-based NGO matching for food donations, multi-tier account approval workflows, and role-specific analytics dashboards. It is built with React, Vite, React Router, Axios, and Recharts on the frontend, backed by a Node.js, Express, and MongoDB REST API modeled with Mongoose. Engineering highlights include JWT-based authentication, bcrypt password hashing, granular role-based access control across four user tiers, centralized error handling, and MongoDB aggregation pipelines for ward-level reporting. By unifying grievance tracking, food redistribution, and turnaround-time analytics, SevaSetu provides transparent accountability for citizens, administrators, and community organizations.',
    technologies: ['MongoDB', 'Express.js', 'React', 'Node.js', 'Vite', 'Mongoose', 'Recharts', 'JWT Auth', 'bcrypt', 'REST APIs'],
    links: {
      github: 'https://github.com/moddeore/SevaSetu',
    },
    image: '/media/projects/sevasetu/01.png',
    images: Array.from({ length: 9 }, (_, i) => `/media/projects/sevasetu/0${i + 1}.png`),
  },
  {
    id: 'plant-disease',
    title: 'Plant Disease Prediction System',
    date: '2025',
    featured: true,
    shortDescription:
      'End-to-end computer vision web app classifying 38 healthy and diseased crop leaf classes with a custom CNN peaking at 97.3% validation accuracy.',
    fullDescription:
      'Plant Disease Prediction System is an end-to-end computer vision web application designed to classify healthy and diseased crop leaves from uploaded images. Built with Python, TensorFlow/Keras, NumPy, and Streamlit, it provides an interactive multi-page interface for image upload, preview, and single-image inference across 38 crop classes. Its custom five-block Convolutional Neural Network uses progressive convolutions (32–512 filters), max pooling, dropout regularization, and a softmax head, trained on 87,000+ augmented RGB images (256×256) with Adam and categorical cross-entropy, reaching 98.7% training accuracy and peaking at 97.3% validation accuracy over 10 epochs. Evaluated via scikit-learn metrics and Seaborn confusion matrices, the app implements cached model loading and Keras 3/legacy HDF5 detection, giving farmers and researchers fast, reliable screening.',
    technologies: ['Python', 'TensorFlow / Keras', 'CNN', 'NumPy', 'Streamlit', 'scikit-learn', 'Seaborn', 'Computer Vision'],
    links: {
      github: 'https://github.com/moddeore/Plant_disease_Predictor',
    },
    image: '/media/projects/plant-disease/01.png',
    images: Array.from({ length: 8 }, (_, i) => `/media/projects/plant-disease/0${i + 1}.png`),
  },
  {
    id: 'pharmamitra',
    title: 'PharmaMitra — Pharmacy Management System',
    date: '2026',
    featured: true,
    shortDescription:
      'Desktop pharmacy management system with barcode POS billing, expiry/low-stock alerts, customer history, Oracle DB, and PDF invoice generation.',
    fullDescription:
      'PharmaMitra is a desktop pharmacy management system designed to streamline inventory tracking, point-of-sale billing, customer records, and sales reporting in a unified application. Built with Java Swing, JDBC, Oracle Database XE, and iTextPDF, it organizes core workflows inside a modular dashboard backed by parameterized SQL queries, Oracle sequences, upsert operations, and JDBC batch execution. Key capabilities include drug inventory management, automated alerts for low-stock items and medicines expiring within 30 days, barcode-based billing with live stock validation and automatic quantity deduction, user login authentication, and inline-editable customer records with purchase summaries. It also generates formatted PDF invoices, customer purchase histories by mobile number, and aggregated revenue reports, reducing manual bookkeeping and improving day-to-day accuracy for pharmacy staff.',
    technologies: ['Java Swing', 'JDBC', 'Oracle Database XE', 'SQL', 'iTextPDF', 'Barcode Billing'],
    links: {},
    image: '/media/projects/pharmamitra/02.png',
    images: Array.from({ length: 10 }, (_, i) => `/media/projects/pharmamitra/${String(i + 1).padStart(2, '0')}.png`),
  },
  {
    id: 'movie-recommender',
    title: 'Content-Based Movie Recommender System',
    date: '2025',
    featured: false,
    shortDescription:
      'Interactive Streamlit movie recommender using TMDB 5000 metadata, NLTK stemming, CountVectorizer, and cosine similarity.',
    fullDescription:
      "A content-based Movie Recommender System built as an interactive web application to help users discover films similar to titles they enjoy without requiring prior viewing history. Developed with Python, Pandas, and NumPy using the TMDB 5000 dataset, the preprocessing pipeline cleans 4,806 merged titles, parses genres, keywords, top cast members, and directors via ast.literal_eval, normalizes multi-word entities, and applies Porter stemming with NLTK. Combined metadata tags are converted into 5,000-feature vectors using scikit-learn's CountVectorizer and scored through pairwise cosine similarity, with both artifacts serialized via pickle for low-latency runtime lookup. The Streamlit frontend provides searchable selection, top-five recommendations with expandable plot overviews, randomized discovery, and session persistence.",
    technologies: ['Python', 'Pandas', 'NumPy', 'NLTK', 'scikit-learn', 'CountVectorizer', 'Cosine Similarity', 'Streamlit', 'pickle'],
    links: {
      github: 'https://github.com/moddeore/movie_recomm',
    },
    image: '/media/projects/movie-recommender/07.png',
    images: Array.from({ length: 8 }, (_, i) => `/media/projects/movie-recommender/0${i + 1}.png`),
  },
  {
    id: 'happycore',
    title: 'HappyCore Systems — Laptop Recommender',
    date: '2025',
    featured: false,
    shortDescription:
      'FastAPI chat-guided laptop recommendation app scoring 1,000+ hardware configurations by brand, processor, OS, and budget.',
    fullDescription:
      'HappyCore Systems is a web-based laptop recommendation application that helps users find hardware matching their specifications and budget. It pairs a catalog of 12 featured laptops linking to external retailers with an interactive chat interface for guided search. Built with Python, FastAPI, Uvicorn, and Pandas, the backend exposes a CORS-enabled POST /chat REST endpoint that handles conversation flows and parses user queries using keyword matching and regular expressions. At startup, it loads a structured CSV dataset of over 1,000 laptops and preloads unique brands, processors, and operating systems, filtering requests by those attributes and price limit before returning the top 10 specification-score matches to an HTML, CSS, and JavaScript frontend via the Fetch API.',
    technologies: ['Python', 'FastAPI', 'Uvicorn', 'Pandas', 'Regex', 'HTML / CSS / JS', 'REST APIs'],
    links: {
      github: 'https://github.com/moddeore/HappyCore',
    },
    image: '/media/projects/happycore/01.png',
    images: Array.from({ length: 6 }, (_, i) => `/media/projects/happycore/0${i + 1}.png`),
  },
];

export const HACKATHONS: HackathonItem[] = [
  {
    id: 'codesprint-2025',
    title: 'CodeSprint — National Level Technical Event',
    achievement: 'Second Runner-Up (3rd Place)',
    date: 'March 21, 2025',
    team: 'Individual · CodeChef MITAOE Chapter',
    description:
      'Secured Second Runner-Up (3rd Place) in my first-ever coding competition, solving algorithmic challenges under intense time pressure.',
    fullDescription: `Thrilled to share that I secured 3rd place (Second Runner-Up) in the CodeSprint Competition under the National Level Technical Event organized by CodeChef MITAOE Chapter (with WorqHat) on March 21, 2025! This was my first-ever coding competition, and I'm grateful for the experience and recognition.

The battle against logic and time was exhilarating, with the last question (Maximum Rectangle) and the second-last question proving to be true brain twisters. Every second counted while tackling complex edge cases, optimizing solutions, and keeping cool under pressure.

Thanks to the organizers and fellow participants for the opportunity to learn and grow. Looking forward to many more coding challenges and victories!`,
    image: '/media/hackathons/codesprint-2025/01-certificate.png',
    images: [
      '/media/hackathons/codesprint-2025/01-certificate.png',
      '/media/hackathons/codesprint-2025/02-award.png',
    ],
    link: 'https://lnkd.in/p/dTRVskyc',
  },
];

export const EVENTS: EventItem[] = [
  {
    id: 'fide-chess-2025',
    title: 'FIDE 4th International & Morde Foundation Chess Tournaments',
    eventType: 'organizer',
    date: 'July 25–27 & Aug 17, 2025',
    location: 'MIT Academy of Engineering, Pune & Manchar',
    audience: 'International & Open Rapid Chess Players · UINSports & Morde Foundation',
    description:
      'Organized the FIDE 4th International Below 1700 Chess Tournament at MITAOE and volunteered as an arbiter & speaker at Morde Foundation Open Rapid.',
    fullDescription: `Part of the organizing and management team (alongside Mayur Girase, Vinaya Chaudhari, Vaibhav Dingalwar, Aaditya Hande, and Nachiket Deo) under the support of UINSports and MIT Academy of Engineering for the FIDE 4th International Below 1700 Rating Chess Tournament, hosted at MITAOE campus on July 25–27.

On August 17, also volunteered as an arbiter and speaker at the Morde Foundation's Open Rapid Chess Tournament in Manchar.

Key takeaways: Leadership, teamwork & coordination, decision-making under pressure, time management, public speaking/communication, and responsibility & accountability.`,
    image: '/media/events/chess%20tournament/cover.jpg',
    galleryAspect: 'portrait',
    images: [
      '/media/events/chess%20tournament/main.jpeg',
      '/media/events/chess%20tournament/photogallary.jpeg',
    ],
    link: 'https://lnkd.in/p/dpaz9DAt',
  },
  {
    id: '10x-club-inauguration',
    title: 'Official Inauguration of 10X Club MITAOE',
    eventType: 'Inauguration',
    date: '2024',
    location: 'MIT Academy of Engineering, Pune',
    audience: '10X Club — Core Team',
    description:
      'Official launch of the Coding Ninjas 10X Club at MITAOE to promote innovation, collaboration, and student-led growth in tech and entrepreneurship.',
    fullDescription: `The 10x Club was officially inaugurated at MIT Academy of Engineering (MITAOE) as a student-driven initiative focused on innovation, peer learning, and real-world problem solving. This event marked the beginning of a new platform dedicated to empowering students to think bigger, build smarter, and grow together in the fields of technology and entrepreneurship.

The inauguration ceremony was graced by distinguished guests and faculty members who supported and nurtured student innovation:

Director: Gaudar Sir · Deputy Director: Shitalkumar Jain Sir · CSE Department Dean: Gaudar Ma'am · Chief Guest: Pooja Rathore Ma'am · Faculty Members: Manish Giri Sir, Santosh Warpe Sir, Meenakshi Ma'am · Club Faculty Head: Bhagyashree Alhat Ma'am.

Following the inauguration, the 10x Club launched its recruitment drive, inviting passionate students to join the community and contribute to its mission. As Campus Marketing Officer (CMO), I represent Coding Ninjas on campus and drive social media engagement, chapter communications, and campaign strategy.`,
    image: '/media/events/10x-club-inauguration/01-stage.png',
    images: [
      '/media/events/10x-club-inauguration/01-stage.png',
      '/media/events/10x-club-inauguration/02-offer-letter.png',
      '/media/events/10x-club-inauguration/03.jpeg',
      '/media/events/10x-club-inauguration/04.jpeg',
      '/media/events/10x-club-inauguration/05.jpeg',
    ],
  },
];

export const AFFILIATIONS: AffiliationItem[] = [
  {
    number: '01',
    name: '10X Club — Coding Ninjas MITAOE',
    role: 'CMO — Campus Marketing Officer (2025 – Present)',
    category: 'Technical Community',
    description:
      'Growing social media presence and engagement through campaigns, planning internal and external chapter communications, and optimizing marketing strategies as the campus face of Coding Ninjas.',
  },
  {
    number: '02',
    name: 'UINSports & Morde Foundation Chess Tournaments',
    role: 'Organizer, Arbiter & Speaker (July – Aug 2025)',
    category: 'Event Leadership & Sports',
    description:
      'Served on the organizing and management team for the FIDE 4th International Below 1700 Rating Chess Tournament at MITAOE and volunteered as an arbiter and speaker at the Morde Foundation Open Rapid Chess Tournament in Manchar.',
  },
];

export const CERTIFICATIONS: CertificationItem[] = [
  {
    title: 'Introduction to Modern AI',
    issuer: 'Cisco Networking Academy',
    description: 'Gained foundational knowledge of AI, machine learning, generative AI, and prompt engineering.',
    url: 'https://drive.google.com/file/d/1k8uu8X8sp3S2FBDRYS-nhT8iN_lffYnc/view?usp=sharing',
  },
  {
    title: 'Data Analytics Essentials',
    issuer: 'Cisco Networking Academy',
    description: 'Developed skills in data cleaning, analysis, visualization, and interpretation.',
    url: 'https://drive.google.com/file/d/1PXIog7NgR0_1Ut8XYoL2HpGN9vYQziz9/view?usp=sharing',
  },
  {
    title: 'Data Analytics Job Simulation',
    issuer: 'Deloitte (Forage)',
    description: 'Completed practical tasks in data analysis, forensic technology, and business problem-solving.',
    url: 'https://drive.google.com/file/d/1GHWUX2nutAWja6GQT6Q67GdktyOCFHOc/view?usp=sharing',
  },
];
