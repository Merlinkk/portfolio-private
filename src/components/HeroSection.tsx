'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';
import { ArrowUpRight, Mail } from 'lucide-react';
import { SiGithub } from '@icons-pack/react-simple-icons';
import { siteConfig, metadata as meta, socialLinks } from '@/data/siteData';

// ── Per-character stagger reveal ──
const charVariants = {
  hidden: { opacity: 0, y: 12 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, delay: 0.15 + i * 0.04, ease: [0.22, 1, 0.36, 1] as const },
  }),
};

function AnimatedName({ text, className, style }: { text: string; className?: string; style?: React.CSSProperties }) {
  return (
    <motion.span
      className={`inline-block ${className ?? ''}`}
      style={style}
      initial='hidden'
      animate='visible'
    >
      {text.split('').map((char, i) => (
        <motion.span key={i} custom={i} variants={charVariants} className='inline-block'>
          {char}
        </motion.span>
      ))}
    </motion.span>
  );
}

function GlitchCursor() {
  const [glitching, setGlitching] = useState(false);

  useEffect(() => {
    const triggerGlitch = () => {
      setGlitching(true);
      setTimeout(() => setGlitching(false), 150);
    };

    const interval = setInterval(() => {
      if (Math.random() > 0.6) triggerGlitch();
    }, 4000);

    return () => clearInterval(interval);
  }, []);

  return (
    <AnimatePresence>
      {glitching ? (
        <motion.span
          key='glitch'
          initial={{ opacity: 1, x: 0 }}
          animate={{ opacity: [1, 0, 1, 0, 1], x: [0, -4, 3, -2, 0], color: ['#FF69B4', '#FF2E96', '#FF69B4'] }}
          exit={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.15 }}
          className='inline-block'
        >
          █
        </motion.span>
      ) : (
        <motion.span
          key='normal'
          className='cursor-blink inline-block'
          animate={{ opacity: [1, 1, 0, 0, 1] }}
          transition={{
            duration: 1,
            times: [0, 0.45, 0.5, 0.55, 1],
            repeat: Infinity,
          }}
        >
          █
        </motion.span>
      )}
    </AnimatePresence>
  );
}

function LinkedInIcon({ size = 14 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox='0 0 24 24' fill='currentColor'>
      <path d='M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z' />
    </svg>
  );
}

const iconMap: Record<string, React.ReactNode> = {
  github: <SiGithub size={14} />,
  linkedin: <LinkedInIcon size={14} />,
  email: <Mail size={14} />,
};

export default function HeroSection() {
  const firstName = siteConfig.fullName.split(' ')[0];
  const lastName = siteConfig.fullName.split(' ')[1] ?? '';

  return (
    <section className='max-w-screen-xl mx-auto px-4 md:px-8 lg:px-12 pt-16 md:pt-24 pb-16'>
      {/* ── 1. Definition Label ── */}
      <motion.p
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.05 }}
        className='section-label text-text-dark mb-6'
      >
        DEFINITION_
      </motion.p>

      {/* ── 2. Main Headline (per-character stagger) ── */}
      <motion.h1
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.3, delay: 0.1 }}
        className='font-mono font-black text-[clamp(2.5rem,8vw,6rem)] leading-[0.95] tracking-tight text-text-primary mb-6'
      >
        <AnimatedName text={firstName} />
        <br />
        <AnimatedName
          text={`${lastName}.`}
          className='text-accent'
        />
      </motion.h1>

      {/* ── 3. Subtitle ── */}
      <motion.p
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.7 }}
        className='font-[family-name:var(--font-geist-sans)] text-base md:text-lg text-text-muted italic mb-10'
      >
        {siteConfig.tagline}
      </motion.p>

      {/* ── 4. Separator (draws in) ── */}
      <motion.div
        initial={{ scaleX: 0 }}
        animate={{ scaleX: 1 }}
        transition={{ duration: 0.8, delay: 0.85, ease: [0.22, 1, 0.36, 1] }}
        className='border-b border-border mb-6 origin-left'
      />

      {/* ── 5. Metadata Block ── */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5, delay: 0.95 }}
        className='flex flex-wrap gap-x-6 md:gap-x-10 gap-y-2 font-mono text-xs md:text-sm tracking-widest uppercase mb-12'
      >
        {[
          { label: 'ROLE //', value: meta.role },
          { label: 'STATUS //', value: meta.currentStatus },
          { label: 'BUILD //', value: meta.buildStack },
        ].map((item, i) => (
          <motion.span
            key={item.label}
            initial={{ opacity: 0, y: 5 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.95 + i * 0.06 }}
          >
            <span className='text-text-dark'>{item.label}</span>{' '}
            <span className='text-text-primary'>{item.value}</span>
          </motion.span>
        ))}
      </motion.div>

      {/* ── 6. Social Links (staggered) ── */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.1 }}
        className='flex flex-col gap-3 mb-16'
      >
        {socialLinks.map((link, i) => (
          <motion.div
            key={link.label}
            initial={{ opacity: 0, x: -12 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.4, delay: 1.05 + i * 0.08 }}
          >
            <Link
              href={link.href}
              target='_blank'
              rel='noopener noreferrer'
              className='group flex items-center gap-4 font-mono text-sm tracking-wider'
            >
              <motion.span
                className='text-text-dark group-hover:text-accent-alt transition-colors duration-300'
                animate={undefined}
              >
                {iconMap[link.icon] || <ArrowUpRight size={14} />}
              </motion.span>
              <span className='text-text-dark group-hover:text-text-muted transition-colors duration-300 w-24'>
                {link.label}
              </span>
              <span className='text-text-muted group-hover:text-text-primary transition-colors duration-300'>
                {link.value}
              </span>
            </Link>
          </motion.div>
        ))}
      </motion.div>

      {/* ── 7. Resume CTA ── */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5, delay: 1.35 }}
      >
        <p className='section-label text-text-dark mb-4'>
          01 ARCHIVE
        </p>
        <Link
          href={siteConfig.resumeUrl}
          target='_blank'
          className='group terminal-cmd text-lg md:text-xl text-text-primary hover:text-accent-alt transition-colors duration-300'
        >
          <span className='text-accent-soft'>$</span> cat ./resume/latest
          <span className='inline-block ml-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300'>
            <GlitchCursor />
          </span>
        </Link>
      </motion.div>
    </section>
  );
}
