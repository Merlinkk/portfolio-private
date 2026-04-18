import HeroSection from '@/components/HeroSection';
import ProjectsPreview from '@/components/ProjectsPreview';
import TimelinePreview from '@/components/TimelinePreview';

export default function Home() {
  return (
    <>
      <HeroSection />
      <div className='border-b border-border' />
      <ProjectsPreview limit={2} />
      <div className='border-b border-border' />
      <TimelinePreview limit={3} />
    </>
  );
}
