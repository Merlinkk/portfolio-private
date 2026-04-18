'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { projects } from '@/data/siteData';
import { getStatusClasses } from '@/lib/statusColors';

export default function ProjectsPage() {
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
          PROJECTS
        </h1>
      </motion.div>

      <motion.div
        initial={{ scaleX: 0 }}
        animate={{ scaleX: 1 }}
        transition={{ duration: 0.8, delay: 0.2 }}
        className='border-b border-border mb-4 origin-left'
      />

      {/* Terminal Command */}
      <motion.p
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.3 }}
        className='font-mono text-lg md:text-xl font-bold tracking-wider text-text-primary mb-10'
      >
        <span className='text-accent-soft'>$</span> ls ./projects/ --sort=date -la
      </motion.p>

      {/* Full Projects List */}
      <div className='space-y-0'>
        {projects.map((project, i) => (
          <motion.div
            key={project.slug}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.4 + i * 0.1 }}
          >
            <Link
              href={`/projects/${project.slug}`}
              className='group block py-5 md:py-6 border-b border-border hover:bg-bg-secondary/50 transition-all duration-300 px-3 -mx-3'
            >
              <div className='flex flex-col md:flex-row md:items-center gap-3 md:gap-0'>
                {/* Left: Number + Title */}
                <div className='flex items-baseline gap-4 md:flex-1'>
                  <span className='font-mono text-xs text-text-dark shrink-0'>
                    {project.num}
                  </span>
                  <h2 className='font-mono text-base md:text-lg font-bold tracking-wider text-text-muted group-hover:text-text-primary transition-colors duration-300'>
                    {project.title}
                    <ArrowUpRight className='inline-block w-4 h-4 ml-2 opacity-0 group-hover:opacity-100 text-accent-alt transition-all duration-300 -translate-y-0.5' />
                  </h2>
                </div>

                {/* Center: Description (Desktop) */}
                <p className='hidden lg:block font-mono text-sm text-text-dark group-hover:text-text-muted transition-colors duration-300 flex-1 px-6 truncate'>
                  {project.description}
                </p>

                {/* Right: Year */}
                <span className='font-mono text-xs text-text-dark md:w-16 md:text-right'>
                  {project.year}
                </span>
              </div>

              {/* Mobile Description */}
              <p className='lg:hidden font-mono text-sm text-text-dark mt-2 pl-8'>
                {project.description}
              </p>

              {/* Tech Tags */}
              <div className='flex flex-wrap gap-2 mt-3 pl-8 md:pl-8'>
                <span
                  className={`tech-tag ${getStatusClasses(project.status)}`}
                >
                  {project.status}
                </span>
                {project.tech.map((t) => (
                  <span
                    key={t}
                    className='tech-tag border-text-dark text-text-dark group-hover:text-text-muted group-hover:border-text-muted'
                  >
                    {t}
                  </span>
                ))}
              </div>
            </Link>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
