'use client';

import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import Image from 'next/image';
import { aboutBio, skills, timeline } from '@/data/siteData';

export default function AboutPage() {
  const imageRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: imageRef,
    offset: ['start end', 'end start'],
  });
  const imageY = useTransform(scrollYProgress, [0, 1], ['-8%', '8%']);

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
        <h1 className='font-mono text-3xl md:text-4xl font-black tracking-tight text-text-primary mb-8'>
          ABOUT
        </h1>
      </motion.div>

      {/* Separator */}
      <motion.div
        initial={{ scaleX: 0 }}
        animate={{ scaleX: 1 }}
        transition={{ duration: 0.8, delay: 0.2 }}
        className='border-b border-border mb-8 origin-left'
      />

      {/* Signature Image with parallax */}
      <motion.div
        ref={imageRef}
        initial={{ opacity: 0, scale: 0.98 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8, delay: 0.3 }}
        className='relative w-full aspect-[21/9] md:aspect-[21/7] mb-10 overflow-hidden bg-bg-secondary'
      >
        <motion.div
          style={{ y: imageY }}
          className='absolute inset-0'
        >
          <Image
            src='/signature.webp'
            alt='Signature artwork'
            fill
            className='object-cover grayscale contrast-125'
            priority
          />
          <div className='absolute inset-0 bg-gradient-to-t from-bg-primary/60 to-transparent' />
        </motion.div>
      </motion.div>

      {/* Bio */}
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.4 }}
        className='font-[family-name:var(--font-geist-sans)] text-base md:text-lg text-text-muted leading-relaxed space-y-4 mb-16'
      >
        {aboutBio.map((paragraph, i) => (
          <p key={i} dangerouslySetInnerHTML={{ __html: paragraph }} />
        ))}
      </motion.div>

      {/* Skills Grid */}
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.5 }}
        className='space-y-3 mb-16'
      >
        {Object.entries(skills).map(([category, items]) => (
          <div
            key={category}
            className='font-mono text-xs md:text-sm tracking-wider flex flex-wrap items-baseline gap-2'
          >
            <span className='text-text-dark w-20 md:w-24 shrink-0'>
              {category} //
            </span>
            <span className='text-text-muted'>{items.join(' · ')}</span>
          </div>
        ))}
      </motion.div>

      {/* Full Timeline */}
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.6 }}
      >
        <p className='font-mono text-lg md:text-xl font-bold tracking-wider text-text-primary mb-6'>
          <span className='text-accent-soft'>$</span> cat ./timeline.md
        </p>

        <div className='space-y-0'>
          {timeline.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.7 + i * 0.08 }}
              className='group py-4 border-b border-border/50 last:border-b-0 hover:bg-bg-secondary/50 transition-colors duration-300 px-2 -mx-2'
            >
              <div className='flex items-baseline gap-4 md:gap-6 font-mono text-sm tracking-wider'>
                <span className='text-text-dark shrink-0 w-12'>
                  {item.year}
                </span>
                <span className='text-text-dark'>—</span>
                <span className='text-text-muted group-hover:text-text-primary transition-colors duration-300'>
                  {item.entry}
                </span>
              </div>
              {item.description && (
                <p className='font-[family-name:var(--font-geist-sans)] text-sm text-text-dark mt-2 pl-[4.5rem] md:pl-[5.5rem] group-hover:text-text-muted transition-colors duration-300'>
                  {item.description}
                </p>
              )}
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
