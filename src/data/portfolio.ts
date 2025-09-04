export const portfolioData = {
  personal: {
    name: "Anshul Kashyap",
    title: "Full-Stack Developer",
    tagline:
      "Anshul here 👋 \n CSE student • Fullstack Dev • Builder of things 🌐 \n I code with React, Next.js & Node, learn daily, and ship projects that matter. ⚡",
    location: "India",
    phone: "+91 7018-224-197", // TODO: add if you want it public
    email: "anshulkashyap2504@gmail.com",
    website: "anshuklk.tech", // TODO: e.g. "anshulk.dev"
    github: "Merlinkk",
    avatar: "/profile.jpg",
    flag: "🇮🇳",
    verified: true,
  },

  social: {
    linkedin: {
      url: "", // TODO: add your LinkedIn URL
      username: "", // TODO
    },
    github: {
      url: "https://github.com/Merlinkk",
      username: "Merlinkk",
    },
    twitter: {
      url: "", // optional
      username: "",
    },
    dailyDev: {
      url: "", // optional
      username: "",
    },
  },

  about: {
    intro:
      "I’m a full-stack developer focused on building products that help people. I work across the MERN stack and Next.js, and I’m branching into PostgreSQL and modern tooling. I enjoy turning ideas into reliable, scalable apps with clean UX.",
    highlights: [
      "🚀 Built and shipped multiple full-stack projects end-to-end",
      "🧩 Strong problem-solving foundation (C++, Python)",
      "⚛️ Practical experience with React, Next.js, Tailwind",
      "🗄️ Worked with MongoDB, PostgreSQL/NeonDB",
      "🛠️ Integrated OAuth, payments (Razorpay), emails (Resend/Nodemailer)",
    ],
  },

  experience: [
    {
      id: 1,
      company: "Lowe’s India",
      position: "Software Developer Intern — Device Platform Team",
      duration: "Aug 2024 — Present",
      location: "Remote (India)",
      description:
        "Built internal tooling to streamline device management and improve operational workflows with a focus on reliability and usability.",
      technologies: ["React", "Node.js", "Express", "MongoDB", "Grafana"],
      achievements: [
        "Shipped internal tools used by platform stakeholders",
        "Improved developer workflow and maintenance ergonomics",
      ],
    },
    {
      id: 2,
      company: "Freelance",
      position: "Frontend / Full-Stack Developer",
      duration: "2023 — Present",
      location: "Remote",
      description:
        "Delivered production landing pages and full-stack features for small businesses.",
      technologies: ["Next.js", "Tailwind CSS", "Supabase", "Resend"],
      achievements: [
        "NEST — Landing page for a PR agency (Next.js + Supabase + Resend)",
        "Svaasthya — Landing page for a yoga studio (Next.js)",
      ],
    },
  ],

  education: [
    {
      id: 1,
      institution: "Chitkara University",
      degree: "B.E. in Computer Science",
      duration: "2023 — 2027",
      location: "Baddi, Himachal Pradesh, India",
      description:
        "Kalvium UG Program in Computer Science (Software Product Engineering).",
    },
  ],

  techStack: [
    { name: "React", icon: "⚛️" },
    { name: "Next.js", icon: "▲" },
    { name: "TypeScript", icon: "📘" },
    { name: "Tailwind CSS", icon: "🎨" },
    { name: "Node.js", icon: "🟢" },
    { name: "Express", icon: "🚂" },
    { name: "Hono.js", icon: "🔥" },
    { name: "PostgreSQL / NeonDB", icon: "🐘" },
    { name: "MongoDB", icon: "🍃" },
    { name: "Git & GitHub", icon: "📚" },
  ],

  projects: [
    
    {
      id: 1,
      title: "ChatMate (HackIndia Finalist)",
      description:
        "AI assistant that joins meetings, records transcripts, answers questions, and summarizes group/channel content.",
      technologies: ["Next.js", "Node.js", "LLMs", "WebSockets"],
      features: [
        "🎙️ Meeting join + transcript",
        "❓ Q&A on conversation context",
        "📝 Auto-summaries for channels",
      ],
      links: {
        live: "", // TODO
        github: "", // TODO
      },
      // image:
      //   "https://images.unsplash.com/photo-1557800636-894a64c1696f?w=400&h=225&fit=crop",
    },
    {
      id: 2,
      title: "Sahayog (SIH 2024 Finalist)",
      description:
        "Real-time disaster management app with maps, alerts, scraping pipelines, and AI analysis.",
      technologies: ["React", "Firebase", "Maps API", "WebSockets"],
      features: [
        "🗺️ Live incident map & updates",
        "🔔 Real-time alerts",
        "🧠 AI-assisted analysis",
      ],
      links: {
        live: "", // TODO
        github: "", // TODO
      },
      // image:
      //   "https://images.unsplash.com/photo-1509395176047-4a66953fd231?w=400&h=225&fit=crop",
    },
    {
      id: 3,
      title: "Saral",
      description:
        "AI-powered nutrition label simplifier using OCR, LangChain, and a clean Tailwind UI.",
      technologies: ["Next.js", "Tesseract OCR", "LangChain", "Tailwind CSS"],
      features: [
        "📷 OCR to parse labels",
        "🧠 AI-driven explanations",
        "🎯 Simple, accessible UI",
      ],
      links: {
        live: "", // TODO
        github: "", // TODO
      },
      // image:
      //   "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=400&h=225&fit=crop",
    },
    {
      id: 4,
      title: "NEST (PR Agency Landing)",
      description:
        "Marketing site for a PR agency with auth and transactional emails.",
      technologies: ["Next.js", "Supabase", "Resend", "Tailwind CSS"],
      features: [
        "✨ Fast, responsive landing page",
        "🔐 Supabase auth",
        "📧 Resend transactional emails",
      ],
      links: {
        live: "", // TODO
        github: "", // TODO
      },
      // image:
      //   "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=400&h=225&fit=crop",
    },
    {
      id: 5,
      title: "Svaasthya (Yoga Studio Landing)",
      description:
        "Clean, responsive landing page to boost online presence for a yoga studio.",
      technologies: ["Next.js", "Tailwind CSS"],
      features: [
        "📱 Mobile-first design",
        "⚡ Fast loads",
        "🧭 Clear conversion paths",
      ],
      links: {
        live: "", // TODO
        github: "", // TODO
      },
      // image:
      //   "https://images.unsplash.com/photo-1554306274-f21986f9616b?w=400&h=225&fit=crop",
    },
    {
      id: 6,
      title: "Serflow",
      description:
        "Full-stack task management app with Google OAuth, Kanban board, real-time chat, JWT auth, and payments.",
      technologies: [
        "React",
        "Node.js",
        "Express",
        "MongoDB",
        "Razorpay",
        "Firebase",
      ],
      features: [
        "🔐 Google OAuth + JWT auth",
        "📦 Kanban board & real-time chat",
        "💳 Razorpay payments, OTP email (Nodemailer)",
      ],
      links: {
        live: "", // TODO
        github: "", // TODO
      },
      // image:
      //   "https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=400&h=225&fit=crop",
    },
    {
      id: 7,
      title: "Eternia’s Labyrinth",
      description:
        "Text-based RPG with branching storylines, built with vanilla web technologies.",
      technologies: ["HTML", "CSS", "JavaScript"],
      features: ["🧭 Branching narratives", "🎮 Lightweight, no frameworks"],
      links: {
        live: "", // TODO
        github: "https://github.com/Merlinkk/Eternias-labyrinth",
      },
      // image:
      //   "https://images.unsplash.com/photo-1511512578047-dfb367046420?w=400&h=225&fit=crop",
    },
  ],

  blog: [
    // Optional: add posts when you have them
    // {
    //   id: 1,
    //   title: "How I built Serflow’s real-time features",
    //   excerpt: "A deep dive into websockets, queues, and auth.",
    //   date: "2025-08-20",
    //   readTime: "7 min read",
    //   tags: ["Websockets", "Auth", "MERN"],
    //   slug: "serflow-realtime-architecture",
    //   featured: true
    // }
  ],
} as const;

export type PortfolioData = typeof portfolioData;
