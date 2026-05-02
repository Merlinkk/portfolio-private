// ═══════════════════════════════════════════════════════════════
// SITE DATA — Edit this file to update your portfolio content
// ═══════════════════════════════════════════════════════════════

export const siteConfig = {
  name: 'ANSHUL',
  fullName: 'ANSHUL KASHYAP',
  brandingDot: 'ANSHUL.',
  tagline: 'Engineer by trade. Problem solver by obsession.',
  version: 'V2.6',
  year: '2026',
  status: 'EMPLOYED (AVAILABLE FOR WORK)',
  email: 'anshulkp.dev@gmail.com',
  phone: '+91 9870890216',
  location: 'Himachal Pradesh, India',
  resumeUrl: '/resume.pdf',
  website: 'anshul.is-a.dev',
};

export const metadata = {
  role: 'FULL_STACK_ENGINEER',
  currentStatus: 'OPTMYZR_INTERN',
  buildStack: 'NEXT_NODE_POSTGRES',
};

export const socialLinks = [
  {
    label: 'GITHUB',
    value: 'github.com/Merlinkk',
    href: 'https://github.com/Merlinkk',
    icon: 'github',
  },
  {
    label: 'LINKEDIN',
    value: 'in/anshulkdev',
    href: 'https://linkedin.com/in/anshulkdev',
    icon: 'linkedin',
  },
  {
    label: 'EMAIL',
    value: 'anshulkp.dev@gmail.com',
    href: 'mailto:anshulkp.dev@gmail.com',
    icon: 'email',
  },
];

export const skills = {
  FRONTEND: ['NEXT.JS', 'REACT', 'TAILWIND', 'ELECTRON'],
  BACKEND: ['NODE', 'EXPRESS', 'HONO', 'SPRING_BOOT'],
  DATABASE: ['POSTGRESQL', 'MONGODB', 'PRISMA'],
  INFRA: ['DOCKER', 'VERCEL', 'SUPABASE', 'FIREBASE'],
};

export const timeline = [
  {
    year: '2026',
    entry: 'Optmyzr — Software Engineering Intern',
    description:
      'Currently an Engineering Intern at Optmyzr, building internal tooling and platform features.',
  },
  {
    year: '2025',
    entry: 'Mumbai Hacks — Runner-Up, Healthcare Track (₹1,50,000)',
    description:
      'Built Nirogya, an AI-powered real-time healthcare assistant platform. Won the healthcare track.',
  },
  {
    year: '2025',
    entry: 'HackIndia — State Winner, National Finalist',
    description:
      'Built ChatMate, an AI meeting assistant. Won the state edition and qualified for nationals.',
  },
  {
    year: '2024',
    entry: 'Smart India Hackathon — National Finalist (NDRF Track)',
    description:
      'Built "Sahayog", a real-time disaster response and information management platform.',
  },
  {
    year: '2024',
    entry: "Lowe's India — Software Engineering Intern",
    description:
      'Extended Electron DevTools with internal debugging extensions and device management utilities. Contributed to TachyonX team on end-to-end testing using WebdriverIO.',
  },
  {
    year: '2023',
    entry: 'Chitkara University — B.E. Computer Science, enrolled',
    description:
      'Kalvium UG Program in Computer Science. Currently pursuing B.E. degree.',
  },
];

export const aboutBio = [
  "I'm Anshul. I build full-stack systems and engineer robust platforms from the ground up.",
  'Currently an Engineering Intern at <strong>Optmyzr</strong>, building internal tooling and platform features.',
  "Previously interned at <strong>Lowe's India</strong>, developing Electron DevTools extensions and end-to-end testing frameworks with React, Spring Boot, and Docker. Pursuing B.E. in Computer Science at <strong>Chitkara University</strong> (Kalvium UG Program).",
];

export interface Project {
  slug: string;
  num: string;
  title: string;
  description: string;
  longDescription: string;
  status: 'LIVE' | 'GITHUB' | 'HACKATHON';
  year: string;
  tech: string[];
  href: string;
  role: string;
  highlights: string[];
}

export const projects: Project[] = [
  {
    slug: 'ssps-erp',
    num: '01',
    title: 'SSPS ERP',
    description:
      'Full-stack School ERP with multi-role dashboards, RBAC, attendance, and real-time announcements.',
    longDescription:
      'A comprehensive School ERP system designed and developed from the ground up. Features multi-role dashboards for Parents, Teachers, and Admins with full enquiry/referral management, lead scoring, RBAC implementation, attendance tracking with holidays support, and real-time announcements.',
    status: 'LIVE',
    year: '2025',
    tech: [
      'Next.js',
      'TypeScript',
      'Prisma',
      'PostgreSQL',
      'TailwindCSS',
      'React Query',
    ],
    href: '#',
    role: 'Full Stack Developer',
    highlights: [
      'Multi-role dashboards (Parent, Teacher, Admin)',
      'Enquiry/referral management with lead scoring',
      'RBAC implementation across all modules',
      'Attendance system with holidays support',
      'Real-time announcements and notifications',
    ],
  },
  {
    slug: 'nirogya',
    num: '02',
    title: 'Nirogya',
    description:
      'AI-powered healthcare assistant with real-time consultation and multilingual interaction.',
    longDescription:
      'Mumbai Hacks 2025 Runner-Up — Healthcare Track. An AI-powered healthcare assistant platform with real-time consultation capabilities, multilingual interaction support, and automated medical guidance. Designed the backend architecture for scalable AI-driven healthcare delivery.',
    status: 'GITHUB',
    year: '2025',
    tech: [
      'Next.js',
      'MongoDB',
      'Generative AI APIs',
      'Voice AI',
      'Docker',
      'Capacitor.js',
    ],
    href: 'https://github.com/Merlinkk',
    role: 'Backend Architect',
    highlights: [
      'Real-time AI-powered consultation',
      'Multilingual interaction support',
      'Automated medical guidance system',
      'Voice AI integration',
      'Android deployment via Capacitor.js',
    ],
  },
  {
    slug: 'chatmate',
    num: '03',
    title: 'ChatMate',
    description:
      'AI meeting assistant — joins meetings, records transcripts, answers questions, summarizes in real-time.',
    longDescription:
      'HackIndia 2025 State Round Winner — National Finalist. An AI assistant that joins meetings autonomously, records transcripts in real-time, answers questions during meetings, and generates comprehensive summaries after discussions.',
    status: 'GITHUB',
    year: '2025',
    tech: [
      'React.js',
      'Node.js',
      'Express',
      'MongoDB',
      'OpenAI/Gemini APIs',
      'Python',
      'Docker',
    ],
    href: 'https://github.com/Merlinkk',
    role: 'Full Stack Developer',
    highlights: [
      'Autonomous meeting joining',
      'Real-time transcript recording',
      'In-meeting question answering',
      'Post-meeting summary generation',
      'Multi-AI provider support (OpenAI + Gemini)',
    ],
  },
  {
    slug: 'sahayog',
    num: '04',
    title: 'Sahayog',
    description:
      'Real-time disaster response and information management platform for NDRF.',
    longDescription:
      'Smart India Hackathon 2024 — National Finalist (NDRF Track). A comprehensive real-time disaster response platform designed for the National Disaster Response Force, enabling rapid information management and coordination during emergency situations.',
    status: 'HACKATHON',
    year: '2024',
    tech: ['React', 'Node.js', 'Express', 'MongoDB'],
    href: '#',
    role: 'Full Stack Developer',
    highlights: [
      'Real-time disaster information management',
      'NDRF coordination tools',
      'Emergency response workflows',
      'Geolocation-based alert system',
    ],
  },
];

export const navItems = [
  { num: '1', label: 'HOME', href: '/' },
  { num: '2', label: 'ABOUT', href: '/about' },
  { num: '3', label: 'ARCHIVE', href: '/archive' },
  { num: '4', label: 'PROJECTS', href: '/projects' },
];

export const marqueeItems = [
  { label: 'HOME', href: '/' },
  { label: 'ABOUT', href: '/about' },
  { label: 'ARCHIVE', href: '/archive' },
  { label: 'PROJECTS', href: '/projects' },
  { label: 'RESUME', href: '/resume.pdf' },
];
