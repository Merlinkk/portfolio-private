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
  architecture: string;
  decision: string;
  workflow: {
    kind: 'audio' | 'map' | 'saral' | 'serflow' | 'eternias-labyrinth' | 'nest' | 'svaasthya';
    stages: [string, string, string];
    problem: string;
    description: string;
  };
}

export const projects: Project[] = [
  {
    name: "ChatMate",
    slug: 'chatmate',
    architecture: "The meeting workflow combines Next.js, Node.js and WebSockets for a live transcript. A language model uses conversation context to answer questions and summarize the discussion.",
    decision: 'A longer transcript gives the model more context but takes longer to process. The challenge is keeping the relevant exchange close to the question without losing earlier decisions.',
    description:
      'An AI meeting assistant that transcribes calls, answers questions and summarizes channels.',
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
    workflow: {
      kind: 'audio',
      stages: ['Meeting audio', 'Live transcript', 'Answers and summaries'],
      problem: 'Finding a particular answer after a call or writing a recap means going back through the conversation.',
      description: 'ChatMate processes meeting audio in real time and captures a transcript. The assistant uses conversation context to answer questions and can summarize channels and threads.',
    },
  },
  {
    name: "Sahayog",
    slug: 'sahayog',
    architecture: "The system collects official reports and displays locations through a maps API. WebSockets deliver live changes to the React interface. The same reports inform alerts and impact estimates.",
    decision: 'An official incident report and an estimate of its impact carry different levels of certainty. A reader needs to distinguish the source update from the model’s interpretation.',
    description:
      'A disaster response platform that maps live incidents, sends alerts and uses AI to assess impact.',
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
    workflow: {
      kind: 'map',
      stages: ['Official updates', 'Live incident map', 'Alerts and impact analysis'],
      problem: 'During an emergency, official updates need to be easy to find and interpret as incidents change.',
      description: 'Sahayog gathers information from official sources and presents updates on a live map. It also broadcasts alerts and uses AI-assisted impact analysis to inform resource allocation.',
    },
  },
  {
    name: "Saral",
    slug: 'saral',
    architecture: "The Next.js interface captures a label image. Tesseract converts it to text, which the language model receives through LangChain.",
    decision: "A wrong character can change an ingredient. Checking the scan matters as much as simplifying the explanation.",
    workflow: {
      kind: "saral",
      stages: ["Scan label","Read ingredients","Explain terms"],
      problem: "Packaging uses terms that can be hard to interpret at a glance.",
      description: "Tesseract extracts the printed text. LangChain helps turn the ingredients into plain language.",
    },
    description:
      'Saral scans nutrition labels with OCR and explains the ingredients in plain language.',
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
    name: "Serflow",
    slug: 'serflow',
    architecture: "React renders the board. An Express API backed by MongoDB manages task state. The workspace also includes Google sign-in and real-time team chat.",
    decision: "Dragging a card feels immediate locally. Keeping the same order across clients also requires reconciling concurrent changes.",
    workflow: {
      kind: "serflow",
      stages: ["Create task","Move card","Team chat"],
      problem: "Teams need to track tasks while discussing changes.",
      description: "A Kanban board keeps work visible alongside real-time team chat.",
    },
    description:
      'A team workspace with Kanban boards, real-time chat, Google sign-in and Razorpay payments.',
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
    name: "Eternia's Labyrinth",
    slug: 'eternias-labyrinth',
    architecture: "The game runs entirely in the browser. JavaScript tracks the current scene and character state, then updates the HTML with the available choices.",
    decision: "Skipping a framework kept the page light and left state management and branching logic in the game code.",
    workflow: {
      kind: "eternias-labyrinth",
      stages: ["Enter","Choose a path","Discover an ending"],
      problem: "Choices need consequences that remain consistent across a branching story.",
      description: "Vanilla JavaScript tracks the player’s choices and selects the next text scene.",
    },
    description:
      'A text adventure with branching storylines, built with plain HTML, CSS and JavaScript.',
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
    name: "NEST",
    slug: 'nest',
    architecture: "Next.js renders the public pages, Supabase manages sign-in and Resend handles transactional email.",
    decision: "Automating email saves manual follow-up, but a successful sign-in alone cannot confirm delivery.",
    workflow: {
      kind: "nest",
      stages: ["Explore services","Sign in","Welcome email"],
      problem: "A PR agency needed a way to onboard clients from its website.",
      description: "The Next.js site connects Supabase authentication with transactional email through Resend.",
    },
    description:
      'A PR agency website with Supabase sign-in and transactional email through Resend.',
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
    name: "Svaasthya",
    slug: 'svaasthya',
    architecture: "Next.js renders the schedule and instructor profiles. Tailwind handles the responsive layout, with class information maintained directly in the site.",
    decision: "A schedule without a CMS keeps the site simple but makes frequent timetable changes harder.",
    workflow: {
      kind: "svaasthya",
      stages: ["Find a class","Meet the teacher","Book a session"],
      problem: "Visitors need to find a class and an instructor on a phone.",
      description: "A mobile schedule and instructor profiles lead visitors to booking.",
    },
    description:
      'A yoga studio website built with Next.js and Tailwind to help visitors find and book classes.',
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
