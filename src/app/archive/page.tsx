'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { siteConfig } from '@/data/siteData';

export default function ArchivePage() {
  return (
    <section className='max-w-screen-xl mx-auto px-4 md:px-8 lg:px-12 py-16 md:py-24'>
      {/* Section Header */}
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <p className='section-label text-text-dark mb-2'>
          PAGE
        </p>
        <h1 className='font-mono text-3xl md:text-4xl font-black tracking-tight text-text-primary mb-4'>
          ARCHIVE
        </h1>
      </motion.div>

      <motion.div
        initial={{ scaleX: 0 }}
        animate={{ scaleX: 1 }}
        transition={{ duration: 0.8, delay: 0.2 }}
        className='border-b border-border mb-8 origin-left'
      />

      {/* Terminal */}
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.3 }}
      >
        <p className='terminal-cmd text-lg md:text-xl text-text-primary mb-8'>
          <span className='text-accent-soft'>$</span> ls ./archive/
        </p>

        <div className='border border-border bg-bg-secondary p-6 md:p-8 mb-8'>
          <p className='font-mono text-sm text-text-muted leading-relaxed'>
            <span className='text-accent-alt'>→</span> Archive is a work in
            progress. Writing and notes will appear here soon.
          </p>
          <p className='font-mono text-sm text-text-dark mt-4'>
            In the meantime, check out the{' '}
            <Link
              href={siteConfig.resumeUrl}
              target='_blank'
              className='text-accent-alt hover:underline'
            >
              resume
            </Link>{' '}
            or explore{' '}
            <Link href='/projects' className='text-accent-alt hover:underline'>
              projects
            </Link>
            .
          </p>
        </div>

        <p className='font-mono text-xs text-text-dark tracking-wider'>
          <span className='text-accent-soft'>$</span> echo &quot;Coming soon...&quot;
          <span className='cursor-blink text-accent ml-1'>_</span>
        </p>
      </motion.div>
    </section>
  );
}
