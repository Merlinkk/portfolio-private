'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { timeline } from '@/data/siteData';

interface TimelinePreviewProps {
  limit?: number;
}

export default function TimelinePreview({ limit = 3 }: TimelinePreviewProps) {
  const previewTimeline = timeline.slice(0, limit);

  return (
    <section className='max-w-screen-xl mx-auto px-4 md:px-8 lg:px-12 py-16 md:py-24'>
      {/* Terminal Command */}
      <motion.p
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-100px' }}
        transition={{ duration: 0.5 }}
        className='terminal-cmd text-lg md:text-xl text-text-primary mb-6'
      >
        <span className='text-accent-soft'>$</span> cat ./timeline.md
      </motion.p>

      <div className='space-y-0'>
        {previewTimeline.map((item, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.4, delay: i * 0.08 }}
            className='group flex items-baseline gap-4 md:gap-6 py-3 border-b border-border/50 last:border-b-0 font-mono text-sm tracking-wider hover:bg-bg-secondary/50 transition-colors duration-300 px-2 -mx-2'
          >
            <span className='text-text-dark shrink-0 w-12'>{item.year}</span>
            <span className='text-text-dark'>—</span>
            <span className='text-text-muted group-hover:text-text-primary transition-colors duration-300'>
              {item.entry}
            </span>
          </motion.div>
        ))}
      </div>

      {/* View All Link */}
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: 0.3 }}
        className='mt-8'
      >
        <Link
          href='/about'
          className='group font-mono text-sm tracking-widest uppercase text-text-muted hover:text-accent-alt transition-colors duration-300'
        >
          VIEW FULL TIMELINE{' '}
          <span className='inline-block transition-transform duration-300 group-hover:translate-x-1'>
            --&gt;
          </span>
        </Link>
      </motion.div>
    </section>
  );
}
