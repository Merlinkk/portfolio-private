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
    decision: 'Longer transcripts preserve earlier decisions but slow down answers during a live call.',
    description:
      "A meeting assistant for live transcripts, questions and recaps.",
    longDescription:
      "Teams can ask about a decision during a call and get an answer based on the conversation so far.",
    href: '/projects/chatmate/',
    github: '',
    live: '',
    featured: true,
    status: 'completed',
    role: 'Lead Developer',
    technologies: ['Next.js', 'Node.js', 'LLMs', 'WebSockets'],
    features: [
      "Live meeting transcription",
      "Answers based on the transcript",
      "Channel and thread summaries",
    ],
    challenges: [
      "Keeping transcripts current",
      "Handling background noise",
      "Finding earlier decisions in long calls",
    ],
    outcome:
      "HackIndia 2024 finalist.",
    workflow: {
      kind: 'audio',
      stages: ['Meeting audio', 'Live transcript', 'Answers and summaries'],
      problem: 'Finding a particular answer after a call or writing a recap means going back through the conversation.',
      description: "Teams can ask about a decision during a call and get an answer based on the conversation so far.",
    },
  },
  {
    name: "Sahayog",
    slug: 'sahayog',
    architecture: "The system collects official reports and displays locations through a maps API. WebSockets deliver live changes to the React interface. The same reports inform alerts and impact estimates.",
    decision: 'Responders need to distinguish confirmed reports from estimates as incidents unfold.',
    description:
      "A disaster response dashboard for live incident tracking and alerts.",
    longDescription:
      "Responders can follow official reports on a map, review estimated impacts and send alerts.",
    href: '/projects/sahayog/',
    github: '',
    live: '',
    featured: true,
    status: 'in-progress',
    role: 'Full-stack Developer',
    technologies: ['React', 'Firebase', 'Maps API', 'WebSockets'],
    features: [
      "Live incident map",
      "Alerts based on official reports",
      "Impact estimates and resource planning",
    ],
    challenges: [
      "Handling network interruptions",
      "Updating busy maps efficiently",
      "Keeping critical alerts easy to scan",
    ],
    outcome:
      "Smart India Hackathon 2024 finalist.",
    workflow: {
      kind: 'map',
      stages: ['Official updates', 'Live incident map', 'Alerts and impact analysis'],
      problem: 'During an emergency, official updates need to be easy to find and interpret as incidents change.',
      description: "Responders can follow official reports on a map, review estimated impacts and send alerts.",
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
      description: "Users photograph a label to review ingredients, nutrition information and dietary alerts.",
    },
    description:
      "A mobile tool that explains food labels in plain language.",
    longDescription:
      "Users photograph a label to review ingredients, nutrition information and dietary alerts.",
    href: '/projects/saral/',
    github: '',
    live: '',
    status: 'completed',
    role: 'Solo Developer',
    technologies: ['Next.js', 'Tesseract OCR', 'LangChain', 'Tailwind CSS'],
    features: [
      "Label scanning",
      "Plain-language ingredient explanations",
      "Dietary alerts",
    ],
    challenges: [
      "Reading labels in uneven lighting",
      "Preserving nutritional details",
      "Processing scans on mobile devices",
    ],
    outcome:
      "Deployed a mobile web app for scanning and interpreting food labels.",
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
      description: "Teams organize tasks on a Kanban board and discuss changes in real time.",
    },
    description:
      "A shared workspace for task planning and team discussions.",
    longDescription:
      "Teams organize tasks on a Kanban board and discuss changes in real time.",
    href: '/projects/serflow/',
    github: '',
    live: '',
    status: 'in-progress',
    role: 'Full-stack Developer',
    technologies: ['React', 'Node.js', 'Express', 'MongoDB', 'Razorpay', 'Firebase'],
    features: [
      "Drag-and-drop task boards",
      "Live team chat",
      "Google sign-in and email verification",
    ],
    challenges: [
      "Synchronizing board changes",
      "Integrating payments with Razorpay",
      "Querying task order efficiently",
    ],
    outcome: "The board and sign-in are available. Payment integration is in progress.",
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
      description: "Player decisions shape character progression and determine which ending the player reaches.",
    },
    description:
      "A browser-based role-playing game with branching storylines.",
    longDescription:
      "Player decisions shape character progression and determine which ending the player reaches.",
    href: '/projects/eternias-labyrinth/',
    github: 'https://github.com/Merlinkk/Eternias-labyrinth',
    live: '',
    status: 'completed',
    role: 'Solo Developer',
    technologies: ['HTML', 'CSS', 'JavaScript'],
    features: [
      "Choice-driven story paths",
      "Character progression",
      "Multiple endings",
    ],
    challenges: [
      "Tracking decisions across scenes",
      "Keeping story branches consistent",
      "Making available actions clear",
    ],
    outcome:
      "Completed a playable game using HTML, CSS and JavaScript.",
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
      description: "New clients can sign in through the agency website and receive onboarding emails automatically.",
    },
    description:
      "A PR agency website with client sign-in and automated onboarding emails.",
    longDescription:
      "New clients can sign in through the agency website and receive onboarding emails automatically.",
    href: '/projects/nest/',
    github: '',
    live: '',
    status: 'completed',
    role: 'Frontend Developer',
    technologies: ['Next.js', 'Supabase', 'Resend', 'Tailwind CSS'],
    features: [
      "Responsive agency landing page",
      "Client authentication",
      "Automated onboarding emails",
    ],
    challenges: [
      "Organizing agency content",
      "Keeping animations responsive",
      "Handling email delivery",
    ],
    outcome:
      "Deployed the agency website with sign-in and onboarding connected.",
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
      description: "Visitors can check class times, compare instructor profiles and follow a booking link from their phone.",
    },
    description:
      "A yoga studio website for browsing classes and finding instructors.",
    longDescription:
      "Visitors can check class times, compare instructor profiles and follow a booking link from their phone.",
    href: '/projects/svaasthya/',
    github: '',
    live: '',
    status: 'completed',
    role: 'Frontend Developer',
    technologies: ['Next.js', 'Tailwind CSS'],
    features: [
      "Mobile class schedule",
      "Instructor profiles",
      "Booking links",
    ],
    challenges: [
      "Making schedules easy to scan",
      "Balancing image quality and load time",
      "Updating classes without a content management system",
    ],
    outcome: "Launched the studio website with a mobile path from class selection to booking.",
  },
];
