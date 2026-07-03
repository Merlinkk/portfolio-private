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

// Sample projects — replace with the real ones.
export const projects: Project[] = [
  {
    name: 'pulse',
    description: 'self-hosted uptime wall for everything i run. green squares, but for servers.',
    href: '#',
    featured: true,
    thumb: 1,
    glyph: '~>',
  },
  {
    name: 'inkwell',
    description: 'markdown → newsletter pipeline. write once, annoy inboxes everywhere.',
    href: '#',
    featured: true,
    thumb: 2,
    glyph: '##',
  },
  {
    name: 'gridkeeper',
    description: "the game-of-life widget in this site's corner, as a component",
    href: '#',
  },
  {
    name: 'query-doctor',
    description: 'explains your slow sql like a kind but disappointed mentor',
    href: '#',
  },
  {
    name: 'ppc-bench',
    description: 'reproducible benchmarks for ad-platform apis',
    href: '#',
  },
];
