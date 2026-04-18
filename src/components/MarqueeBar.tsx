import Link from 'next/link';
import { marqueeItems } from '@/data/siteData';

export default function MarqueeBar() {
  const separator = <span className='text-text-dark mx-3'>//</span>;

  const content = marqueeItems.map((item, i) => (
    <span key={i} className='flex items-center shrink-0'>
      {separator}
      <Link
        href={item.href}
        target={item.href === '/resume.pdf' ? '_blank' : undefined}
        className='font-mono text-xs tracking-widest uppercase text-text-muted hover:text-accent-alt transition-colors duration-300'
      >
        {item.label}
      </Link>
    </span>
  ));

  return (
    <div className='border-t border-border bg-bg-primary overflow-hidden'>
      <div className='h-10 flex items-center'>
        <div className='marquee-track flex items-center whitespace-nowrap'>
          {content}
          {content}
          {content}
          {content}
          {content}
          {content}
          {content}
          {content}
        </div>
      </div>
    </div>
  );
}
