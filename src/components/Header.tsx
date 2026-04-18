'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { navItems, siteConfig } from '@/data/siteData';

function NavLink({
  num,
  label,
  href,
}: {
  num: string;
  label: string;
  href: string;
}) {
  const pathname = usePathname();
  const isActive = pathname === href;

  return (
    <Link
      href={href}
      className={`relative transition-colors duration-300 group ${
        isActive
          ? 'text-text-primary'
          : 'text-text-muted hover:text-text-primary'
      }`}
    >
      {/* Sliding underline */}
      <span
        className={`absolute -bottom-0.5 left-0 h-px bg-accent-alt origin-left transition-transform duration-300 ${
          isActive ? 'w-full' : 'w-0 group-hover:w-full'
        }`}
      />
      {label}
    </Link>
  );
}

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();

  return (
    <>
      <header className='sticky top-0 z-50 border-b border-border bg-bg-primary/90 backdrop-blur-md'>
        <div className='max-w-screen-xl mx-auto px-4 md:px-8 lg:px-12 h-14 flex items-center justify-between'>
          {/* Branding */}
          <Link
            href='/'
            className='flex items-center gap-2 text-text-primary font-mono text-sm md:text-base font-bold tracking-wider hover:text-accent-alt transition-colors duration-300'
          >
            <span className='text-accent'>&gt;</span>
            <span>{siteConfig.brandingDot}</span>
            <span className='cursor-blink text-accent'>█</span>
          </Link>

          {/* Desktop Nav */}
          <nav className='hidden md:flex items-center gap-6 lg:gap-8 font-mono text-xs tracking-widest uppercase'>
            {navItems.map((item) => (
              <NavLink key={item.num} {...item} />
            ))}
          </nav>

          {/* Desktop Right Actions */}
          <div className='hidden md:flex items-center gap-4 font-mono text-xs tracking-widest uppercase'>
            <span className='text-border'>|</span>
            <Link
              href={siteConfig.resumeUrl}
              target='_blank'
              className='text-text-muted hover:text-accent-alt transition-colors duration-300'
            >
              → RESUME
            </Link>
            <Link
              href='/contact'
              className='text-text-muted hover:text-accent-alt transition-colors duration-300'
            >
              + CONTACT
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMenuOpen(true)}
            className='md:hidden font-mono text-xs tracking-widest text-text-muted hover:text-text-primary transition-colors'
          >
            MENU
          </button>
        </div>
      </header>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className='fixed inset-0 z-[100] bg-bg-primary flex flex-col'
          >
            <div className='px-4 h-14 flex items-center justify-between border-b border-border'>
              <span className='font-mono text-sm font-bold tracking-wider text-text-primary'>
                <span className='text-accent'>&gt;</span>{' '}
                {siteConfig.brandingDot}
              </span>
              <button
                onClick={() => setMenuOpen(false)}
                className='font-mono text-xs tracking-widest text-text-muted hover:text-text-primary transition-colors'
              >
                [X] CLOSE
              </button>
            </div>

            <nav className='flex-1 flex flex-col justify-center px-8 gap-8'>
              {navItems.map((item, i) => (
                <motion.div
                  key={item.num}
                  initial={{ opacity: 0, x: -30 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.1, duration: 0.4 }}
                >
                  <Link
                    href={item.href}
                    onClick={() => setMenuOpen(false)}
                    className='font-mono text-4xl sm:text-5xl font-bold tracking-wider text-text-muted hover:text-text-primary transition-colors duration-300 block'
                  >
                    <span className='text-text-dark'>{item.num}.</span>{' '}
                    {item.label}
                  </Link>
                </motion.div>
              ))}
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.4, duration: 0.4 }}
                className='flex gap-6 mt-8 border-t border-border pt-8'
              >
                <Link
                  href={siteConfig.resumeUrl}
                  target='_blank'
                  onClick={() => setMenuOpen(false)}
                  className='font-mono text-sm tracking-widest text-text-muted hover:text-accent-alt transition-colors'
                >
                  → RESUME
                </Link>
                <Link
                  href='/contact'
                  onClick={() => setMenuOpen(false)}
                  className='font-mono text-sm tracking-widest text-text-muted hover:text-accent-alt transition-colors'
                >
                  + CONTACT
                </Link>
              </motion.div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
