'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { projects } from '@/data/siteData';
import { getStatusClasses } from '@/lib/statusColors';

interface ProjectsPreviewProps {
  limit?: number;
}

export default function ProjectsPreview({ limit = 2 }: ProjectsPreviewProps) {
  const previewProjects = projects.slice(0, limit);

  return (
    <section className='max-w-screen-xl mx-auto px-4 md:px-8 lg:px-12 py-16 md:py-24'>
      {/* Section Label */}
      <motion.p
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true, margin: '-100px' }}
        transition={{ duration: 0.5 }}
        className='section-label text-text-dark mb-4'
      >
        02 PROJECTS
      </motion.p>

      {/* Terminal Command */}
      <motion.p
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-100px' }}
        transition={{ duration: 0.5, delay: 0.1 }}
        className='terminal-cmd text-lg md:text-xl text-text-primary mb-10'
      >
        <span className='text-accent-soft'>$</span> ls ./projects/ --sort=date
      </motion.p>

      {/* Projects Preview List */}
      <div className='space-y-0'>
        {previewProjects.map((project, i) => (
          <motion.div
            key={project.slug}
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.4, delay: i * 0.1 }}
          >
            <Link
              href={`/projects/${project.slug}`}
              className='group block py-5 md:py-6 border-b border-border hover:bg-bg-secondary/50 transition-all duration-300 px-3 -mx-3 overflow-hidden'
            >
              {/* Slide-right inner container on hover */}
              <motion.div
                className='flex flex-col md:flex-row md:items-center gap-3 md:gap-0'
                whileHover={{ x: [0, 5, 0] }}
                transition={{ duration: 0.3 }}
              >
                <div className='flex items-baseline gap-4 md:flex-1'>
                  <span className='font-mono text-xs text-text-dark shrink-0'>
                    {project.num}
                  </span>
                  <h3 className='font-mono text-base md:text-lg font-bold tracking-wider text-text-muted group-hover:text-text-primary transition-colors duration-300'>
                    {project.title}
                    <motion.span
                      className='inline-block w-4 h-4 ml-2 text-accent-alt'
                      initial={{ opacity: 0 }}
                      whileHover={{ opacity: 1 }}
                    >
                      <ArrowUpRight className='w-4 h-4' />
                    </motion.span>
                  </h3>
                </div>
                <p className='hidden lg:block font-mono text-sm text-text-dark group-hover:text-text-muted transition-colors duration-300 flex-1 px-6 truncate'>
                  {project.description}
                </p>
                <span className='font-mono text-xs text-text-dark md:w-16 md:text-right'>
                  {project.year}
                </span>
              </motion.div>
              <p className='lg:hidden font-mono text-sm text-text-dark mt-2 pl-8'>
                {project.description}
              </p>
              {/* All tech tags — always visible, bold */}
              <div className='flex flex-wrap gap-2 mt-3 pl-8 md:pl-8'>
                <span className={`tech-tag ${getStatusClasses(project.status)}`}>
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

      {/* View All Link */}
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: 0.3 }}
        className='mt-8'
      >
        <Link
          href='/projects'
          className='group font-mono text-sm tracking-widest uppercase text-text-muted hover:text-accent-alt transition-colors duration-300'
        >
          VIEW ALL PROJECTS{' '}
          <span className='inline-block transition-transform duration-300 group-hover:translate-x-1'>
            --&gt;
          </span>
        </Link>
      </motion.div>
    </section>
  );
}
