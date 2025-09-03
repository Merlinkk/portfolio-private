import { portfolioData } from '@/data/portfolio';
import { Badge } from '@/components/ui/badge';

export function TechStack() {
  const { techStack } = portfolioData;

  return (
    <section className="space-y-8">
      <div>
        <h2 className="text-2xl font-bold mb-4 text-foreground">Tech Stack</h2>
        <div className="w-full h-px bg-border mb-6"></div>
      </div>
      
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4">
        {techStack.map((tech, index) => (
          <div
            key={index}
            className="flex flex-col items-center gap-2 p-4 rounded-lg border border-border hover:bg-accent/50 transition-colors"
          >
            <span className="text-2xl">{tech.icon}</span>
            <span className="text-sm font-medium text-center text-foreground">{tech.name}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
