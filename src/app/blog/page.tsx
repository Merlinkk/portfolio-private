import { Navbar } from '@/components/navbar';
import { Footer } from '@/components/sections/Footer';
import { BookOpen, Construction, Wrench } from 'lucide-react';

export const metadata = {
  title: 'Blog | Portfolio',
  description: 'My blog posts and articles',
};

export default function BlogPage() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div className="max-w-4xl mx-auto px-6 py-8 pt-20 md:pt-24 pb-8">
        <div className="flex flex-col items-center justify-center min-h-[60vh] text-center">
          {/* Icon */}
          <div className="relative mb-8">
            <div className="w-24 h-24 bg-primary/20 dark:bg-primary/30 rounded-full flex items-center justify-center mb-6">
              <Construction className="h-12 w-12 text-primary" strokeWidth={1.5} />
            </div>
            <div className="absolute -top-2 -right-2">
              <Wrench className="h-6 w-6 text-primary/60 animate-pulse" strokeWidth={2} />
            </div>
          </div>

          {/* Title */}
          <h1 className="text-4xl md:text-5xl font-bold mb-4 text-foreground">
            Blog
          </h1>
          
          {/* Under Construction Message */}
          <div className="space-y-4 max-w-md">
            <p className="text-xl md:text-2xl text-foreground/80 font-medium">
              Currently Under Construction
            </p>
            <p className="text-foreground/60 leading-relaxed">
              I'm working on something amazing here. Check back soon for articles about web development, 
              programming tips, and my journey in tech.
            </p>
          </div>

          {/* Decorative Elements */}
          <div className="mt-12 flex items-center gap-2 text-primary/40">
            <BookOpen className="h-5 w-5" />
            <span className="text-sm">Coming Soon</span>
            <BookOpen className="h-5 w-5" />
          </div>
        </div>
        
        <Footer />
      </div>
    </div>
  );
}

