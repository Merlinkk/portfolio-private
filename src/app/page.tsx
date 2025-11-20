import { Navbar } from '@/components/navbar';
import { Hero } from '@/components/sections/Hero';
import { About } from '@/components/sections/About';
import { TechStack } from '@/components/sections/TechStack';
import { Footer } from '@/components/sections/Footer';

export default function Home() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div className="max-w-4xl mx-auto px-6 py-8 pt-20 md:pt-16 pb-8">
        <Hero />
        
        <div className="space-y-16 mt-8">
          {/* <About /> */}
          <TechStack />
        </div>
        
        <Footer />
      </div>
    </div>
  );
}
