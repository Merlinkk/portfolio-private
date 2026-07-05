export interface Project {
  name: string;
  slug: string;
  description: string;
  longDescription: string;
  href: string;
  github?: string;
  live?: string;
  featured?: boolean;
  status: 'completed' | 'in-progress' | 'archived';
  role: string;
  technologies: string[];
  features: string[];
  challenges: string[];
  outcome?: string;
  /** which generative thumbnail style to use */
  thumb?: 1 | 2;
  /** mono glyph shown in the thumbnail corner */
  glyph?: string;
}

export const projects: Project[] = [
  {
    name: 'chatmate',
    slug: 'chatmate',
    description:
      'ai assistant that joins meetings, records transcripts, answers questions from context, and summarizes channels. hackindia 2024 finalist.',
    longDescription:
      'ChatMate is an AI-powered meeting assistant that seamlessly integrates with your virtual meetings. It captures transcripts, provides real-time answers to questions based on conversation context, and generates comprehensive summaries for teams to reference later.',
    href: '/projects/chatmate/',
    github: '',
    live: '',
    featured: true,
    status: 'completed',
    role: 'Lead Developer',
    technologies: ['Next.js', 'Node.js', 'LLMs', 'WebSockets'],
    features: [
      'Meeting join + live transcript recording',
      'Q&A on conversation context using LLMs',
      'Auto-summaries for channels and threads',
      'Real-time audio processing pipeline',
    ],
    challenges: [
      'Implementing real-time audio processing with minimal latency',
      'Creating accurate transcription in noisy environments',
      'Optimizing LLM context window for relevant Q&A responses',
    ],
    outcome:
      'Finalist at HackIndia 2024 — recognized for technical innovation and practical application in enterprise settings.',
    thumb: 1,
    glyph: '~>',
  },
  {
    name: 'sahayog',
    slug: 'sahayog',
    description:
      'real-time disaster management app — live incident maps, alerts, scraping pipelines, ai analysis. smart india hackathon 2024 finalist.',
    longDescription:
      'Sahayog is a comprehensive disaster management platform providing real-time information during emergencies. It features interactive maps of affected areas, automated alert systems, data scraping from official sources, and AI-powered analysis to predict disaster impacts and optimize resource allocation.',
    href: '/projects/sahayog/',
    github: '',
    live: '',
    featured: true,
    status: 'in-progress',
    role: 'Full-stack Developer',
    technologies: ['React', 'Firebase', 'Maps API', 'WebSockets'],
    features: [
      'Live incident map with real-time updates',
      'Automated alert broadcast system',
      'AI-assisted impact analysis',
      'Resource allocation optimization dashboard',
      'Data scraping from official government sources',
    ],
    challenges: [
      'Ensuring data reliability during network disruptions',
      'Optimizing map rendering with large, rapidly-changing datasets',
      'Designing an intuitive UI for high-stress emergency situations',
    ],
    outcome:
      'Finalist at Smart India Hackathon 2024 — praised for potential real-world impact on disaster response efficiency.',
    thumb: 2,
    glyph: '##',
  },
  {
    name: 'saral',
    slug: 'saral',
    description:
      'ai-powered nutrition label simplifier — ocr the packaging, get a plain-language explanation. next.js + tesseract + langchain.',
    longDescription:
      'Saral makes nutrition labels accessible to everyone by using OCR to scan food packaging and AI to translate complex nutritional information into simple, understandable language. Helps users make informed dietary choices without needing to understand technical nutritional terminology.',
    href: '/projects/saral/',
    github: '',
    live: '',
    status: 'completed',
    role: 'Solo Developer',
    technologies: ['Next.js', 'Tesseract OCR', 'LangChain', 'Tailwind CSS'],
    features: [
      'OCR-powered nutrition label parsing',
      'AI-driven plain-language explanations',
      'Ingredient analysis and dietary alerts',
      'Mobile-first, accessible UI',
    ],
    challenges: [
      'Improving OCR accuracy across varied packaging types and lighting',
      'Simplifying explanations without losing nutritional accuracy',
      'Optimizing for real-time mobile performance',
    ],
    outcome:
      'Successfully deployed with positive user feedback on accessibility and ease of understanding.',
  },
  {
    name: 'serflow',
    slug: 'serflow',
    description:
      'task management with kanban, real-time chat, google oauth + jwt, and razorpay payments. mern, in progress.',
    longDescription:
      'Serflow is a full-stack task management platform for teams. It features Kanban boards for visual task tracking, real-time chat, secure OAuth and JWT authentication, and Razorpay-integrated payments for premium features.',
    href: '/projects/serflow/',
    github: '',
    live: '',
    status: 'in-progress',
    role: 'Full-stack Developer',
    technologies: ['React', 'Node.js', 'Express', 'MongoDB', 'Razorpay', 'Firebase'],
    features: [
      'Google OAuth + JWT authentication',
      'Kanban board with drag-and-drop',
      'Real-time team chat',
      'Razorpay payments + OTP email via Nodemailer',
      'Task analytics and notifications',
    ],
    challenges: [
      'Real-time updates across multiple clients without performance degradation',
      'Building a secure, reliable payment flow with Razorpay',
      'Optimizing MongoDB queries for complex kanban state',
    ],
    outcome: 'In active development — core Kanban and auth flows shipped, payments in integration.',
  },
  {
    name: "eternia's labyrinth",
    slug: 'eternias-labyrinth',
    description:
      'text-based rpg with branching storylines — vanilla html/css/js, no frameworks harmed.',
    longDescription:
      "Eternia's Labyrinth is an immersive text-based RPG with complex branching narratives where player choices genuinely matter. Built entirely with vanilla HTML, CSS, and JavaScript — no frameworks, no build tools, just the web platform doing what it's good at.",
    href: '/projects/eternias-labyrinth/',
    github: 'https://github.com/Merlinkk/Eternias-labyrinth',
    live: '',
    status: 'completed',
    role: 'Solo Developer',
    technologies: ['HTML', 'CSS', 'JavaScript'],
    features: [
      'Branching narrative with multiple endings',
      'Character development system',
      'No dependencies — pure browser platform',
      'Atmospheric text-based interface',
    ],
    challenges: [
      'Managing complex game state without any framework or store',
      'Writing an engaging multi-path narrative with meaningful consequences',
      'Designing an intuitive text-based UI with no visual scaffolding',
    ],
    outcome:
      'Well-received among text RPG enthusiasts — positive feedback on story depth and the constraint-driven approach.',
  },
  {
    name: 'nest',
    slug: 'nest',
    description:
      'landing page for a pr agency — next.js, supabase auth, resend transactional email. freelance.',
    longDescription:
      'NEST is a production landing page for a PR agency combining strong visuals with functional auth and transactional email. Built to help the agency establish credibility, showcase services, and automate client onboarding.',
    href: '/projects/nest/',
    github: '',
    live: '',
    status: 'completed',
    role: 'Frontend Developer',
    technologies: ['Next.js', 'Supabase', 'Resend', 'Tailwind CSS'],
    features: [
      'Fast, responsive marketing landing page',
      'Supabase authentication',
      'Transactional email via Resend',
      'Custom animations and interactions',
    ],
    challenges: [
      'Creating a professional design that stands out in the PR industry',
      'Implementing smooth animations without affecting Core Web Vitals',
      'Setting up reliable transactional email delivery',
    ],
    outcome:
      'Deployed for the client — increased inbound inquiries and streamlined onboarding through automated email flows.',
  },
  {
    name: 'svaasthya',
    slug: 'svaasthya',
    description:
      'clean, conversion-focused landing page for a yoga studio. next.js + tailwind. freelance.',
    longDescription:
      'Svaasthya is a serene, conversion-focused landing page for a yoga studio. The design prioritizes calm aesthetics, clear class information, and easy paths to booking — all delivered fast with Next.js.',
    href: '/projects/svaasthya/',
    github: '',
    live: '',
    status: 'completed',
    role: 'Frontend Developer',
    technologies: ['Next.js', 'Tailwind CSS'],
    features: [
      'Mobile-first, performance-focused design',
      'Class schedule display',
      'Instructor profiles section',
      'Conversion-optimised CTA flows',
    ],
    challenges: [
      'Conveying tranquility and wellness through visual design alone',
      'Optimizing images without sacrificing quality on retina screens',
      'Building a clear class browsing experience without a CMS',
    ],
    outcome: 'Delivered and deployed — helped the studio improve their online booking conversion.',
  },
];
