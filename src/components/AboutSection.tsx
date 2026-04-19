'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';

const skills = {
  FRONTEND: ['NEXT.JS', 'REACT', 'TAILWIND', 'ELECTRON'],
  BACKEND: ['NODE', 'EXPRESS', 'HONO', 'SPRING_BOOT'],
  DATABASE: ['POSTGRESQL', 'MONGODB', 'PRISMA'],
  INFRA: ['DOCKER', 'VERCEL', 'SUPABASE', 'FIREBASE'],
};

const timeline = [
  { year: '2026', dash: '—', entry: 'Optmyzr — Software Engineering Intern' },
  {
    year: '2025',
    dash: '—',
    entry: 'Mumbai Hacks — Runner-Up, Healthcare Track (₹1,50,000)',
  },
  {
    year: '2025',
    dash: '—',
    entry: 'HackIndia — State Winner, National Finalist',
  },
  {
    year: '2024',
    dash: '—',
    entry: 'Smart India Hackathon — National Finalist (NDRF Track)',
  },
  {
    year: '2024',
    dash: '—',
    entry: "Lowe's India — Software Engineering Intern",
  },
  {
    year: '2023',
    dash: '—',
    entry: 'Chitkara University — B.E. Computer Science, enrolled',
  },
];

export default function AboutSection() {
  return (
    <section
      id='about'
      className='max-w-screen-xl mx-auto px-4 md:px-8 lg:px-12 py-16 md:py-24'
    >
      {/* Section Header */}
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-100px' }}
        transition={{ duration: 0.5 }}
      >
        <p className='section-label text-text-dark mb-2'>
          PAGE
        </p>
        <h2 className='font-mono text-3xl md:text-4xl font-black tracking-tight text-text-primary mb-8'>
          ABOUT
        </h2>
      </motion.div>

      {/* Separator */}
      <div className='border-b border-border mb-8' />

      {/* Signature Image */}
      <motion.div
        initial={{ opacity: 0, scale: 0.98 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true, margin: '-100px' }}
        transition={{ duration: 0.8 }}
        className='relative w-full aspect-[21/9] md:aspect-[21/7] mb-10 overflow-hidden bg-bg-secondary'
      >
        <Image
          src='/signature.webp'
          alt='Signature artwork'
          fill
          className='object-cover grayscale contrast-125'
          priority
        />
        <div className='absolute inset-0 bg-gradient-to-t from-bg-primary/60 to-transparent' />
      </motion.div>

      {/* Bio */}
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-100px' }}
        transition={{ duration: 0.5, delay: 0.2 }}
        className='font-[family-name:var(--font-geist-sans)] text-base md:text-lg text-text-muted leading-relaxed space-y-4 mb-16'
      >
        <p>
          I&apos;m Anshul. I build full-stack systems and engineer robust
          platforms from the ground up.
        </p>
        <p>
          Currently an Engineering Intern at{' '}
          <span className='text-text-primary font-medium'>Optmyzr</span>,
          building internal tooling and platform features.
        </p>
        <p>
          Previously interned at{' '}
          <span className='text-text-primary font-medium'>
            Lowe&apos;s India
          </span>
          , developing Electron DevTools extensions and end-to-end testing
          frameworks with React, Spring Boot, and Docker. Pursuing B.E. in
          Computer Science at{' '}
          <span className='text-text-primary font-medium'>
            Chitkara University
          </span>{' '}
          (Kalvium UG Program).
        </p>
      </motion.div>

      {/* Skills Grid */}
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-100px' }}
        transition={{ duration: 0.5, delay: 0.3 }}
        className='space-y-3 mb-16'
      >
        {Object.entries(skills).map(([category, items]) => (
          <div
            key={category}
            className='font-mono text-xs md:text-sm tracking-wider flex flex-wrap items-baseline gap-2'
          >
            <span className='text-text-dark w-20 md:w-24 shrink-0'>
              {category} //
            </span>
            <span className='text-text-muted'>{items.join(' · ')}</span>
          </div>
        ))}
      </motion.div>

      {/* Timeline */}
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-100px' }}
        transition={{ duration: 0.5, delay: 0.4 }}
      >
        <p className='terminal-cmd text-lg md:text-xl text-text-primary mb-6'>
          <span className='text-accent-soft'>$</span> cat ./timeline.md
        </p>

        <div className='space-y-0'>
          {timeline.map((item, i) => (
            <div
              key={i}
              className='group flex items-baseline gap-4 md:gap-6 py-3 border-b border-border/50 last:border-b-0 font-mono text-sm tracking-wider hover:bg-bg-secondary/50 transition-colors duration-300 px-2 -mx-2'
            >
              <span className='text-text-dark shrink-0 w-12'>{item.year}</span>
              <span className='text-text-dark'>{item.dash}</span>
              <span className='text-text-muted group-hover:text-text-primary transition-colors duration-300'>
                {item.entry}
              </span>
            </div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
