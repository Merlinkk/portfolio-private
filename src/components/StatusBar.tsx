import { siteConfig } from '@/data/siteData';

export default function StatusBar() {
  return (
    <div className='border-b border-border bg-bg-primary'>
      <div className='max-w-screen-xl mx-auto px-4 md:px-8 lg:px-12 py-2 flex items-center justify-between font-mono text-[10px] md:text-xs tracking-widest uppercase text-text-muted'>
        <div className='flex items-center gap-2'>
          <span className='w-2 h-2 rounded-full bg-accent inline-block' />
          <span>
            STATUS <span className='text-text-dark'>//</span>{' '}
            {siteConfig.status}
          </span>
        </div>
        <div className='hidden md:block'>
          <span>{siteConfig.brandingDot}</span>
          <span className='text-text-dark'> | </span>
          <span>{siteConfig.version}</span>
          <span className='text-text-dark'> | </span>
          <span>{siteConfig.year}</span>
        </div>
      </div>
    </div>
  );
}
