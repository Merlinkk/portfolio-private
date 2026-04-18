'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { siteConfig } from '@/data/siteData';

const contactLinks = [
  { label: 'EMAIL', href: `mailto:${siteConfig.email}`, external: false },
  { label: 'GITHUB', href: 'https://github.com/Merlinkk', external: true },
  { label: 'LINKEDIN', href: 'https://linkedin.com/in/anshulkdev', external: true },
  { label: 'RESUME', href: siteConfig.resumeUrl, external: true },
];

export default function ContactSection() {
  return (
    <section
      id='contact'
      className='max-w-screen-xl mx-auto px-4 md:px-8 lg:px-12 py-16 md:py-24'
    >
      {/* Terminal Command */}
      <motion.p
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-100px' }}
        transition={{ duration: 0.5 }}
        className='terminal-cmd text-lg md:text-xl text-text-primary mb-4'
      >
        <span className='text-accent-soft'>$</span> cat ./contact.md
      </motion.p>

      <motion.div
        initial={{ opacity: 0, y: 15 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-100px' }}
        transition={{ duration: 0.5, delay: 0.1 }}
      >
        <p className='section-label text-text-dark mb-2'>
          GET_IN_TOUCH_
        </p>
        <p className='font-mono text-base md:text-lg text-text-muted mb-8'>
          Open to collaborations, freelance opportunities, and interesting
          conversations about systems and software.
        </p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 15 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-100px' }}
        transition={{ duration: 0.5, delay: 0.2 }}
        className='grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-xl'
      >
        {contactLinks.map((link, i) => (
          <motion.div
            key={link.label}
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: 0.2 + i * 0.07 }}
          >
            <Link
              href={link.href}
              target={link.external ? '_blank' : undefined}
              rel={link.external ? 'noopener noreferrer' : undefined}
              className='group flex items-center justify-between border border-border px-4 py-3 hover:border-accent-alt/50 hover:bg-accent-dim transition-all duration-300'
            >
              <span className='font-mono text-sm tracking-wider text-text-muted group-hover:text-text-primary transition-colors'>
                {link.label}
              </span>
              <ArrowUpRight className='w-4 h-4 text-text-dark group-hover:text-accent-alt transition-colors' />
            </Link>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
}
