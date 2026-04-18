import { siteConfig } from '@/data/siteData';

export default function Footer() {
  return (
    <footer className='border-t border-border'>
      <div className='max-w-screen-xl mx-auto px-4 md:px-8 lg:px-12 py-6 flex items-center justify-between font-mono text-[10px] md:text-xs tracking-widest uppercase text-text-dark'>
        <span>© {siteConfig.year} {siteConfig.brandingDot}</span>
        <span>DESIGNED & BUILT BY ME<span className='cursor-blink text-accent'>_</span></span>
      </div>
    </footer>
  );
}
