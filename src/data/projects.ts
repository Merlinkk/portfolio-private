export interface Project {
  name: string;
  description: string;
  href: string;
  featured?: boolean;
  /** which generative thumbnail style to use */
  thumb?: 1 | 2;
  /** mono glyph shown in the thumbnail corner */
  glyph?: string;
}

export const projects: Project[] = [
  {
    name: 'chatmate',
    description:
      'ai assistant that joins meetings, records transcripts, answers questions from context, and summarizes channels. hackindia 2024 finalist.',
    href: 'https://github.com/Merlinkk',
    featured: true,
    thumb: 1,
    glyph: '~>',
  },
  {
    name: 'sahayog',
    description:
      'real-time disaster management app — live incident maps, alerts, scraping pipelines, ai analysis. smart india hackathon 2024 finalist.',
    href: 'https://github.com/Merlinkk',
    featured: true,
    thumb: 2,
    glyph: '##',
  },
  {
    name: 'saral',
    description:
      'ai-powered nutrition label simplifier — ocr the packaging, get a plain-language explanation. next.js + tesseract + langchain.',
    href: 'https://github.com/Merlinkk',
  },
  {
    name: 'serflow',
    description:
      'task management with kanban, real-time chat, google oauth + jwt, and razorpay payments. mern, in progress.',
    href: 'https://github.com/Merlinkk',
  },
  {
    name: "eternia's labyrinth",
    description:
      'text-based rpg with branching storylines — vanilla html/css/js, no frameworks harmed.',
    href: 'https://github.com/Merlinkk/Eternias-labyrinth',
  },
  {
    name: 'nest',
    description:
      'landing page for a pr agency — next.js, supabase auth, resend transactional email. freelance.',
    href: 'https://github.com/Merlinkk',
  },
  {
    name: 'svaasthya',
    description:
      'clean, conversion-focused landing page for a yoga studio. next.js + tailwind. freelance.',
    href: 'https://github.com/Merlinkk',
  },
];
