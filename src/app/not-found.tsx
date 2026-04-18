'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

export default function NotFound() {
  const pathname = usePathname();

  return (
    <section className='max-w-screen-xl mx-auto px-4 md:px-8 lg:px-12 py-16 md:py-24'>
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className='font-mono text-xs tracking-[0.3em] uppercase text-text-dark mb-6'
      >
        ERROR
      </motion.p>

      <motion.h1
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className='font-mono font-black text-[clamp(3rem,10vw,7rem)] leading-none tracking-tight text-text-primary mb-6'
      >
        404<span className='text-accent'>.</span>
      </motion.h1>

      <motion.div
        initial={{ scaleX: 0 }}
        animate={{ scaleX: 1 }}
        transition={{ duration: 0.8, delay: 0.2 }}
        className='border-b border-border mb-8 origin-left w-full max-w-sm'
      />

      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.35 }}
        className='border border-border bg-bg-secondary p-6 md:p-8 mb-8 max-w-md'
      >
        <p className='font-mono text-sm text-text-muted leading-relaxed'>
          <span className='text-accent-soft'>$</span> grep -r &quot;{pathname}&quot; ./
        </p>
        <p className='font-mono text-sm text-text-dark mt-4'>
          No such file or directory.
        </p>
        <p className='font-mono text-sm text-text-dark mt-6'>
          <span className='text-accent-soft'>exit</span> 1 — the page you&apos;re looking for doesn&apos;t exist.
        </p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5, delay: 0.5 }}
        className='flex gap-6 font-mono text-sm tracking-widest uppercase'
      >
        <Link
          href='/'
          className='text-text-muted hover:text-accent-alt transition-colors duration-300'
        >
          cd ~ → HOME
        </Link>
        <Link
          href='/projects'
          className='text-text-muted hover:text-accent-alt transition-colors duration-300'
        >
          ls ./projects/
        </Link>
        <Link
          href='/contact'
          className='text-text-muted hover:text-accent-alt transition-colors duration-300'
        >
          mailto:ME
        </Link>
      </motion.div>
    </section>
  );
}