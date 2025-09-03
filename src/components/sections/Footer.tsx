import { portfolioData } from '@/data/portfolio';
import { Button } from '@/components/ui/button';
import { Github, Linkedin, Twitter, Mail } from 'lucide-react';

export function Footer() {
  const { personal, social } = portfolioData;

  return (
    <footer className="border-t border-border mt-16 pt-8 pb-6">
      <div className="flex flex-col items-center gap-6">
        <div className="flex items-center gap-4">
          <Button variant="ghost" size="icon" asChild>
            <a href={social.linkedin.url} target="_blank" rel="noopener noreferrer">
              <Linkedin className="w-4 h-4 text-foreground" />
            </a>
          </Button>
          <Button variant="ghost" size="icon" asChild>
            <a href={social.github.url} target="_blank" rel="noopener noreferrer">
              <Github className="w-4 h-4 text-foreground" />
            </a>
          </Button>
          <Button variant="ghost" size="icon" asChild>
            <a href={social.twitter.url} target="_blank" rel="noopener noreferrer">
              <Twitter className="w-4 h-4 text-foreground" />
            </a>
          </Button>
          <Button variant="ghost" size="icon" asChild>
            <a href={`mailto:${personal.email}`}>
              <Mail className="w-4 h-4 text-foreground" />
            </a>
          </Button>
        </div>
        
        <div className="text-center text-sm text-muted-foreground">
          <p>© 2024 {personal.name}. All rights reserved.</p>
          <p className="mt-1">Built with Next.js, TypeScript, and Tailwind CSS</p>
        </div>
      </div>
    </footer>
  );
}
