export const portfolioData = {
  personal: {
    name: "Chánh Đại",
    title: "Senior Frontend Developer & UI Design Lead",
    tagline: "Creating with code. Small details matter.",
    location: "Thành Phố Hồ Chí Minh City, Việt Nam",
    phone: "+84 777 888 168",
    email: "dai@chanhdai.com",
    website: "chanhdai.com",
    github: "he/him",
    avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&h=400&fit=crop&crop=face", // Professional headshot placeholder
    flag: "🇻🇳", // Vietnam flag
    verified: true
  },
  
  social: {
    linkedin: {
      url: "https://linkedin.com/in/chanhdai",
      username: "chanhdai"
    },
    github: {
      url: "https://github.com/chanhdai", 
      username: "chanhdai"
    },
    twitter: {
      url: "https://twitter.com/chanhdai",
      username: "@chanhdai"
    },
    dailyDev: {
      url: "https://daily.dev/chanhdai",
      username: "@chanhdai"
    }
  },

  about: {
    intro: "I'm a passionate frontend developer with a keen eye for design and user experience. I specialize in creating modern, responsive web applications using cutting-edge technologies.",
    highlights: [
      "🚀 5+ years of experience in frontend development",
      "🎨 Strong background in UI/UX design principles", 
      "⚡ Expert in React, Next.js, and TypeScript",
      "🌟 Led design systems for multiple startups",
      "📱 Mobile-first responsive design advocate"
    ]
  },

  experience: [
    {
      id: 1,
      company: "TechCorp Vietnam",
      position: "Senior Frontend Developer & UI Design Lead",
      duration: "2022 - Present",
      location: "Ho Chi Minh City, Vietnam",
      description: "Leading frontend development and design system initiatives for a fast-growing fintech startup.",
      technologies: ["React", "Next.js", "TypeScript", "Tailwind CSS", "Figma"],
      achievements: [
        "Built and maintained design system used across 5+ products",
        "Improved page load times by 40% through optimization",
        "Led team of 4 frontend developers"
      ]
    },
    {
      id: 2,
      company: "Digital Agency Co.",
      position: "Frontend Developer",
      duration: "2020 - 2022",
      location: "Ho Chi Minh City, Vietnam", 
      description: "Developed responsive web applications for various clients in e-commerce and healthcare sectors.",
      technologies: ["Vue.js", "React", "SCSS", "WordPress"],
      achievements: [
        "Delivered 20+ client projects on time and budget",
        "Implemented responsive designs for mobile-first approach",
        "Collaborated with design team to improve UX workflows"
      ]
    },
    {
      id: 3,
      company: "Startup Hub",
      position: "Junior Frontend Developer",
      duration: "2019 - 2020",
      location: "Ho Chi Minh City, Vietnam",
      description: "Started career building MVPs and prototypes for early-stage startups.",
      technologies: ["HTML", "CSS", "JavaScript", "Bootstrap"],
      achievements: [
        "Built 10+ MVP applications from scratch",
        "Learned modern frontend frameworks and tools",
        "Contributed to open-source projects"
      ]
    }
  ],

  education: [
    {
      id: 1,
      institution: "University of Technology",
      degree: "Bachelor of Computer Science",
      duration: "2015 - 2019",
      location: "Ho Chi Minh City, Vietnam",
      description: "Focused on software engineering and web development technologies."
    }
  ],

  techStack: [
    { name: "React", icon: "⚛️" },
    { name: "Next.js", icon: "▲" },
    { name: "TypeScript", icon: "📘" },
    { name: "Tailwind CSS", icon: "🎨" },
    { name: "Node.js", icon: "🟢" },
    { name: "PostgreSQL", icon: "🐘" },
    { name: "Docker", icon: "🐳" },
    { name: "AWS", icon: "☁️" },
    { name: "Figma", icon: "🎯" },
    { name: "Git", icon: "📚" }
  ],

  projects: [
    {
      id: 1,
      title: "E-commerce Platform",
      description: "A modern e-commerce platform built with Next.js and Stripe integration. Features include product catalog, shopping cart, and payment processing.",
      technologies: ["Next.js", "TypeScript", "Stripe", "Tailwind CSS"],
      features: [
        "🛒 Complete shopping cart functionality",
        "💳 Secure payment processing with Stripe",
        "📱 Fully responsive design",
        "🔍 Advanced product search and filtering"
      ],
      links: {
        live: "https://ecommerce-demo.chanhdai.com",
        github: "https://github.com/chanhdai/ecommerce-platform"
      },
      image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=400&h=225&fit=crop"
    },
    {
      id: 2,
      title: "Task Management App",
      description: "A collaborative task management application with real-time updates and team collaboration features.",
      technologies: ["React", "Node.js", "Socket.io", "MongoDB"],
      features: [
        "⚡ Real-time collaboration",
        "📊 Project analytics and reporting", 
        "👥 Team management system",
        "🔔 Smart notifications"
      ],
      links: {
        live: "https://taskapp.chanhdai.com",
        github: "https://github.com/chanhdai/task-management"
      },
      image: "https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=400&h=225&fit=crop"
    },
    {
      id: 3,
      title: "Design System Library",
      description: "A comprehensive design system and component library built for scalable React applications.",
      technologies: ["React", "Storybook", "TypeScript", "CSS-in-JS"],
      features: [
        "🎨 50+ reusable components",
        "📖 Comprehensive documentation",
        "🧪 Automated testing suite",
        "🎯 Accessibility compliant"
      ],
      links: {
        live: "https://design-system.chanhdai.com",
        github: "https://github.com/chanhdai/design-system"
      },
      image: "https://images.unsplash.com/photo-1581291518857-4e27b48ff24e?w=400&h=225&fit=crop"
    }
  ],

  blog: [
    {
      id: 1,
      title: "Building Scalable Design Systems",
      excerpt: "Learn how to create and maintain design systems that grow with your product and team.",
      date: "2024-01-15",
      readTime: "8 min read",
      tags: ["Design Systems", "React", "Frontend"],
      slug: "building-scalable-design-systems",
      featured: true
    },
    {
      id: 2,
      title: "Next.js 14 Performance Optimization",
      excerpt: "Practical tips and techniques to optimize your Next.js applications for better performance.",
      date: "2024-01-08",
      readTime: "6 min read", 
      tags: ["Next.js", "Performance", "Web Development"],
      slug: "nextjs-14-performance-optimization",
      featured: false
    },
    {
      id: 3,
      title: "The Future of CSS: Container Queries",
      excerpt: "Exploring the new CSS container queries and how they're changing responsive design.",
      date: "2023-12-20",
      readTime: "5 min read",
      tags: ["CSS", "Responsive Design", "Web Standards"],
      slug: "future-of-css-container-queries",
      featured: false
    }
  ]
};

export type PortfolioData = typeof portfolioData;
