import { portfolioData } from '@/data/portfolio';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

export function Experience() {
  const { experience } = portfolioData;

  return (
    <section className="space-y-8">
      <div>
        <h2 className="text-xl md:text-2xl font-bold mb-3 md:mb-4 text-foreground">Experience</h2>
        <div className="w-full h-px bg-border mb-6"></div>
      </div>
      
      <div className="space-y-6">
        {experience.map((exp, index) => (
          <Card key={exp.id} className="relative">
            <CardContent className="p-6">
              {/* Timeline dot */}
              <div className="absolute left-0 top-6 w-3 h-3 bg-primary rounded-full -translate-x-1.5"></div>
              
              <div className="space-y-4">
                <div>
                  <h3 className="text-lg font-semibold text-foreground">{exp.position}</h3>
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1">
                    <p className="text-primary font-medium">{exp.company}</p>
                    <div className="flex flex-col sm:flex-row sm:items-center gap-2 text-sm text-muted-foreground">
                      <span>{exp.duration}</span>
                      <span className="hidden sm:inline">•</span>
                      <span>{exp.location}</span>
                    </div>
                  </div>
                </div>
                
                <p className="text-muted-foreground leading-relaxed">
                  {exp.description}
                </p>
                
                <div className="space-y-3">
                  <div className="flex flex-wrap gap-2">
                    {exp.technologies.map((tech, techIndex) => (
                      <Badge key={techIndex} variant="secondary" className="text-xs">
                        {tech}
                      </Badge>
                    ))}
                  </div>
                  
                  <div className="space-y-2">
                    {exp.achievements.map((achievement, achIndex) => (
                      <div key={achIndex} className="flex items-start gap-2 text-sm text-muted-foreground">
                        <span className="text-primary mt-1">•</span>
                        <span>{achievement}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </section>
  );
}
