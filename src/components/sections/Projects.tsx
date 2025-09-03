import { portfolioData } from '@/data/portfolio';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { ExternalLink, Github } from 'lucide-react';
import Image from 'next/image';

export function Projects() {
  const { projects } = portfolioData;

  return (
    <section className="space-y-8">
      <div>
        <h2 className="text-2xl font-bold mb-4 text-foreground">Featured Projects</h2>
        <div className="w-full h-px bg-border mb-6"></div>
      </div>
      
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {projects.map((project) => (
          <Card key={project.id} className="group hover:shadow-md transition-all duration-200">
            <CardHeader className="p-0">
              <div className="aspect-video bg-muted rounded-t-lg overflow-hidden">
                <Image
                  src={project.image}
                  alt={project.title}
                  width={400}
                  height={225}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-200"
                />
              </div>
            </CardHeader>
            <CardContent className="p-6 space-y-4">
              <div>
                <h3 className="text-lg font-semibold mb-2 text-foreground">{project.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {project.description}
                </p>
              </div>
              
              <div className="space-y-3">
                <div className="space-y-2">
                  {project.features.map((feature, index) => (
                    <div key={index} className="flex items-start gap-2 text-sm">
                      <span className="text-base leading-none mt-0.5">
                        {feature.split(' ')[0]}
                      </span>
                      <span className="text-muted-foreground">
                        {feature.split(' ').slice(1).join(' ')}
                      </span>
                    </div>
                  ))}
                </div>
                
                <div className="flex flex-wrap gap-2">
                  {project.technologies.map((tech, index) => (
                    <Badge key={index} variant="outline" className="text-xs">
                      {tech}
                    </Badge>
                  ))}
                </div>
              </div>
              
              <div className="flex gap-2 pt-2">
                <Button size="sm" variant="outline" asChild>
                  <a href={project.links.live} target="_blank" rel="noopener noreferrer">
                    <ExternalLink className="w-3 h-3 mr-1" />
                    Live
                  </a>
                </Button>
                <Button size="sm" variant="outline" asChild>
                  <a href={project.links.github} target="_blank" rel="noopener noreferrer">
                    <Github className="w-3 h-3 mr-1" />
                    Code
                  </a>
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </section>
  );
}
