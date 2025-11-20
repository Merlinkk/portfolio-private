import { Navbar } from '@/components/navbar';
import { Experience } from '@/components/sections/Experience';
import { Footer } from '@/components/sections/Footer';

export const metadata = {
  title: 'Experience | Portfolio',
  description: 'My professional work experience and career journey',
};

export default function ExperiencePage() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div className="max-w-4xl mx-auto px-6 py-8 pt-24 md:pt-32 pb-8">
        <h1 className="text-2xl md:text-3xl lg:text-4xl font-bold mb-6 md:mb-8">Work Experience</h1>
        <Experience />
        <Footer />
      </div>
    </div>
  );
}
