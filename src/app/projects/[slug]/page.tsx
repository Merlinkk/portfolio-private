'use client';

import { notFound } from 'next/navigation';
import { useParams } from 'next/navigation';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { ArrowLeft, ArrowUpRight } from 'lucide-react';
import { projects } from '@/data/siteData';
import { statusColors } from '@/lib/statusColors';

export default function ProjectDetailPage() {
  const params = useParams();
  const slug = params.slug as string;
  const project = projects.find((p) => p.slug === slug);

  if (!project) {
    notFound();
  }

  return (
    <section className='max-w-screen-xl mx-auto px-4 md:px-8 lg:px-12 py-16 md:py-24'>
      {/* Back Link */}
      <motion.div
        initial={{ opacity: 0, x: -10 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.4 }}
        className='mb-10'
      >
        <Link
          href='/projects'
          className='group inline-flex items-center gap-2 font-mono text-xs tracking-widest uppercase text-text-muted hover:text-accent-alt transition-colors duration-300'
        >
          <ArrowLeft className='w-3.5 h-3.5 transition-transform duration-300 group-hover:-translate-x-1' />
          BACK TO PROJECTS
        </Link>
      </motion.div>

      {/* Project Header */}
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.1 }}
      >
        <p className='font-mono text-xs tracking-[0.3em] uppercase text-text-dark mb-2'>
          PROJECT {project.num}
        </p>
        <h1 className='font-mono text-4xl md:text-5xl lg:text-6xl font-black tracking-tight text-text-primary mb-4'>
          {project.title}
          <span className='text-accent'>.</span>
        </h1>
        <p className='font-mono text-lg md:text-xl text-text-muted mb-8'>
          {project.description}
        </p>
      </motion.div>

      {/* Separator */}
      <motion.div
        initial={{ scaleX: 0 }}
        animate={{ scaleX: 1 }}
        transition={{ duration: 0.8, delay: 0.3 }}
        className='border-b border-border mb-8 origin-left'
      />

      {/* Metadata Grid */}
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.4 }}
        className='flex flex-wrap gap-x-8 md:gap-x-12 gap-y-4 font-mono text-sm tracking-widest uppercase mb-12'
      >
        <div>
          <span className='text-text-dark block text-xs mb-1'>STATUS //</span>
          <span className={statusColors[project.status]?.text || 'text-accent'}>
            {project.status}
          </span>
        </div>
        <div>
          <span className='text-text-dark block text-xs mb-1'>YEAR //</span>
          <span className='text-text-primary'>{project.year}</span>
        </div>
        <div>
          <span className='text-text-dark block text-xs mb-1'>ROLE //</span>
          <span className='text-text-primary'>{project.role}</span>
        </div>
      </motion.div>

      {/* Terminal Long Description */}
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.5 }}
        className='mb-12'
      >
        <p className='font-mono text-lg font-bold tracking-wider text-text-primary mb-4'>
          <span className='text-accent-soft'>$</span> cat ./projects/{project.slug}
          /README.md
        </p>
        <div className='border border-border bg-bg-secondary p-6 md:p-8'>
          <p className='font-mono text-base text-text-muted leading-relaxed'>
            {project.longDescription}
          </p>
        </div>
      </motion.div>

      {/* Highlights */}
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.6 }}
        className='mb-12'
      >
        <p className='font-mono text-sm tracking-widest uppercase text-text-dark mb-4'>
          HIGHLIGHTS //
        </p>
        <div className='space-y-0'>
          {project.highlights.map((h, i) => (
            <div
              key={i}
              className='flex items-start gap-3 py-2.5 border-b border-border/30 font-mono text-sm text-text-muted'
            >
              <span className='text-accent-alt shrink-0 mt-0.5'>→</span>
              <span>{h}</span>
            </div>
          ))}
        </div>
      </motion.div>

      {/* Tech Stack */}
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.7 }}
        className='mb-12'
      >
        <p className='section-label text-text-dark mb-4'>
          STACK //
        </p>
        <div className='flex flex-wrap gap-2'>
          {project.tech.map((t) => (
            <span
              key={t}
              className='tech-tag border-text-dark text-text-muted hover:border-accent-alt hover:text-accent-alt'
            >
              {t}
            </span>
          ))}
        </div>
      </motion.div>

      {/* External Link */}
      {project.href && project.href !== '#' && (
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.8 }}
        >
          <Link
            href={project.href}
            target='_blank'
            rel='noopener noreferrer'
            className='group inline-flex items-center gap-2 font-mono text-sm tracking-widest uppercase border border-border px-6 py-3 text-text-muted hover:border-accent-alt/50 hover:text-accent-alt hover:bg-accent-dim transition-all duration-300'
          >
            VIEW SOURCE
            <ArrowUpRight className='w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5' />
          </Link>
        </motion.div>
      )}
    </section>
  );
}
