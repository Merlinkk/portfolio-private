'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { getStatusClasses } from '@/lib/statusColors';

const projects = [
  {
    num: '01',
    title: 'SSPS ERP',
    description:
      'Full-stack School ERP with multi-role dashboards, RBAC, attendance, and real-time announcements.',
    status: 'LIVE',
    year: '2025',
    tech: ['Next.js', 'TypeScript', 'Prisma', 'PostgreSQL'],
    href: '#',
  },
  {
    num: '02',
    title: 'Nirogya',
    description:
      'AI-powered healthcare assistant with real-time consultation and multilingual interaction.',
    status: 'GITHUB',
    year: '2025',
    tech: ['Next.js', 'MongoDB', 'GenAI', 'Docker'],
    href: 'https://github.com/Merlinkk',
  },
  {
    num: '03',
    title: 'ChatMate',
    description:
      'AI meeting assistant — joins meetings, records transcripts, answers questions, summarizes in real-time.',
    status: 'GITHUB',
    year: '2025',
    tech: ['React', 'Node.js', 'OpenAI', 'Python'],
    href: 'https://github.com/Merlinkk',
  },
  {
    num: '04',
    title: 'Sahayog',
    description:
      'Real-time disaster response and information management platform for NDRF.',
    status: 'HACKATHON',
    year: '2024',
    tech: ['React', 'Node.js', 'Express', 'MongoDB'],
    href: '#',
  },
];

export default function ProjectsSection() {
  return (
    <section
      id='projects'
      className='max-w-screen-xl mx-auto px-4 md:px-8 lg:px-12 py-16 md:py-24'
    >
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

      {/* Projects List */}
      <div className='space-y-0'>
        {projects.map((project, i) => (
          <motion.div
            key={project.num}
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.4, delay: i * 0.1 }}
          >
            <Link
              href={project.href}
              target={project.href.startsWith('http') ? '_blank' : undefined}
              rel={
                project.href.startsWith('http')
                  ? 'noopener noreferrer'
                  : undefined
              }
              className='group block py-5 md:py-6 border-b border-border hover:bg-bg-secondary/50 transition-all duration-300 px-3 -mx-3'
            >
              <div className='flex flex-col md:flex-row md:items-center gap-3 md:gap-0'>
                {/* Left: Number + Title */}
                <div className='flex items-baseline gap-4 md:flex-1'>
                  <span className='font-mono text-xs text-text-dark shrink-0'>
                    {project.num}
                  </span>
                  <h3 className='font-mono text-base md:text-lg font-bold tracking-wider text-text-muted group-hover:text-text-primary transition-colors duration-300'>
                    {project.title}
                    <ArrowUpRight className='inline-block w-4 h-4 ml-2 opacity-0 group-hover:opacity-100 text-accent-alt transition-all duration-300 -translate-y-0.5' />
                  </h3>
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
    </section>
  );
}
