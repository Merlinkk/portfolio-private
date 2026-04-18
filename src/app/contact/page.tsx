'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { ArrowUpRight, Mail, FileText } from 'lucide-react';
import { SiGithub } from '@icons-pack/react-simple-icons';
import { siteConfig, socialLinks } from '@/data/siteData';

/* Lucide has no brand LinkedIn icon, so we use a clean inline SVG */
function LinkedInIcon({ size = 18 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox='0 0 24 24' fill='currentColor'>
      <path d='M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z' />
    </svg>
  );
}

const iconMap: Record<string, React.ReactNode> = {
  github: <SiGithub size={18} />,
  linkedin: <LinkedInIcon size={18} />,
  email: <Mail size={18} />,
};

export default function ContactPage() {
  return (
    <section className='max-w-screen-xl mx-auto px-4 md:px-8 lg:px-12 py-16 md:py-24'>
      {/* Section Header */}
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <p className='font-mono text-xs tracking-[0.3em] uppercase text-text-dark mb-2'>
          PAGE
        </p>
        <h1 className='font-mono text-3xl md:text-4xl font-black tracking-tight text-text-primary mb-4'>
          CONTACT
        </h1>
      </motion.div>

      <motion.div
        initial={{ scaleX: 0 }}
        animate={{ scaleX: 1 }}
        transition={{ duration: 0.8, delay: 0.2 }}
        className='border-b border-border mb-8 origin-left'
      />

      {/* Terminal Command */}
      <motion.p
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.3 }}
        className='font-mono text-lg md:text-xl font-bold tracking-wider text-text-primary mb-4'
      >
        <span className='text-accent-soft'>$</span> cat ./contact.md
      </motion.p>

      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.4 }}
      >
        <p className='font-mono text-[10px] tracking-[0.3em] uppercase text-text-dark mb-2'>
          GET_IN_TOUCH_
        </p>
        <p className='font-[family-name:var(--font-geist-sans)] text-base md:text-lg text-text-muted mb-10'>
          Open to collaborations, freelance opportunities, and interesting
          conversations about systems and software.
        </p>
      </motion.div>

      {/* Contact Cards with Icons */}
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.5 }}
        className='grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-xl mb-16'
      >
        {socialLinks.map((link) => (
          <Link
            key={link.label}
            href={link.href}
            target={link.href.startsWith('mailto') ? undefined : '_blank'}
            className='group flex items-center gap-4 border border-border px-4 py-4 hover:border-accent-alt/50 hover:bg-accent-dim transition-all duration-300'
          >
            <span className='text-text-dark group-hover:text-accent-alt transition-colors duration-300'>
              {iconMap[link.icon] || <ArrowUpRight size={18} />}
            </span>
            <div className='flex-1 min-w-0'>
              <span className='font-mono text-sm tracking-wider text-text-muted group-hover:text-text-primary transition-colors block'>
                {link.label}
              </span>
              <span className='font-mono text-[10px] tracking-wider text-text-dark group-hover:text-text-muted transition-colors block truncate'>
                {link.value}
              </span>
            </div>
            <ArrowUpRight className='w-4 h-4 text-text-dark group-hover:text-accent-alt transition-colors shrink-0' />
          </Link>
        ))}
        <Link
          href={siteConfig.resumeUrl}
          target='_blank'
          className='group flex items-center gap-4 border border-border px-4 py-4 hover:border-accent-alt/50 hover:bg-accent-dim transition-all duration-300'
        >
          <span className='text-text-dark group-hover:text-accent-alt transition-colors duration-300'>
            <FileText size={18} />
          </span>
          <div className='flex-1 min-w-0'>
            <span className='font-mono text-sm tracking-wider text-text-muted group-hover:text-text-primary transition-colors block'>
              RESUME
            </span>
            <span className='font-mono text-[10px] tracking-wider text-text-dark group-hover:text-text-muted transition-colors block'>
              resume.pdf
            </span>
          </div>
          <ArrowUpRight className='w-4 h-4 text-text-dark group-hover:text-accent-alt transition-colors shrink-0' />
        </Link>
      </motion.div>

      {/* Direct Info */}
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.6 }}
        className='font-mono text-sm tracking-wider space-y-2'
      >
        <div>
          <span className='text-text-dark'>LOCATION //</span>{' '}
          <span className='text-text-muted'>{siteConfig.location}</span>
        </div>
        <div>
          <span className='text-text-dark'>EMAIL //</span>{' '}
          <span className='text-text-muted'>{siteConfig.email}</span>
        </div>
      </motion.div>
    </section>
  );
}
