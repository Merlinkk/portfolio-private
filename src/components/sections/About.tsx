import { portfolioData } from '@/data/portfolio';
import { Card, CardContent } from '@/components/ui/card';

export function About() {
  const { about } = portfolioData;

  return (
    <section className="space-y-8">
      <div>
        <h2 className="text-2xl font-bold mb-4 text-foreground">About</h2>
        <div className="w-full h-px bg-border mb-6"></div>
      </div>
      
      <Card>
        <CardContent className="p-6">
          <p className="text-muted-foreground leading-relaxed mb-6">
            {about.intro}
          </p>
          
          <div className="space-y-3">
            {about.highlights.map((highlight, index) => (
              <div key={index} className="flex items-start gap-3">
                <span className="text-lg leading-none mt-0.5">
                  {highlight.split(' ')[0]}
                </span>
                <span className="text-muted-foreground">
                  {highlight.split(' ').slice(1).join(' ')}
                </span>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </section>
  );
}

