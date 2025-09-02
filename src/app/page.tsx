import { Hero } from '@/components/sections/Hero';
import { About } from '@/components/sections/About';
import { TechStack } from '@/components/sections/TechStack';
import { Experience } from '@/components/sections/Experience';
import { Projects } from '@/components/sections/Projects';
import { Blog } from '@/components/sections/Blog';
import { Footer } from '@/components/sections/Footer';

export default function Home() {
  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-4xl mx-auto px-6 py-8">
        <Hero />
        
        <div className="space-y-16 mt-8">
          {/* <About /> */}
          <TechStack />
          <Experience />
          <Projects />
          {/* <Blog /> */}
        </div>
        
        <Footer />
      </div>
    </div>
  );
}
