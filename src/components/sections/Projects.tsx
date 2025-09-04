import { portfolioData } from '@/data/portfolio';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { ExternalLink, Github, PlusIcon } from 'lucide-react';
import {
  MorphingDialog,
  MorphingDialogTrigger,
  MorphingDialogContent,
  MorphingDialogTitle,
  MorphingDialogImage,
  MorphingDialogSubtitle,
  MorphingDialogClose,
  MorphingDialogDescription,
  MorphingDialogContainer,
} from '@/components/ui/morphing-dialog';

export function Projects() {
  const { projects } = portfolioData;

  // Default project images for demonstration
  const getProjectImage = (projectId: number) => {
    const images = [
      'https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=400&h=225&fit=crop',
      'https://images.unsplash.com/photo-1557800636-894a64c1696f?w=400&h=225&fit=crop',
      'https://images.unsplash.com/photo-1509395176047-4a66953fd231?w=400&h=225&fit=crop',
      'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=400&h=225&fit=crop',
      'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=400&h=225&fit=crop',
      'https://images.unsplash.com/photo-1554306274-f21986f9616b?w=400&h=225&fit=crop',
      'https://images.unsplash.com/photo-1511512578047-dfb367046420?w=400&h=225&fit=crop',
    ];
    return images[projectId - 1] || images[0];
  };

  return (
    <section className="space-y-8">
      <div>
        <h2 className="text-2xl font-bold mb-4 text-foreground">Featured Projects</h2>
        <div className="w-full h-px bg-border mb-6"></div>
      </div>
      
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {projects.map((project) => (
          <MorphingDialog
            key={project.id}
            transition={{
              type: 'spring',
              bounce: 0.05,
              duration: 0.25,
            }}
          >
            <MorphingDialogTrigger
              style={{
                borderRadius: '12px',
              }}
              className='flex max-w-full flex-col overflow-hidden border border-zinc-950/10 bg-white dark:border-zinc-50/10 dark:bg-zinc-900 hover:shadow-lg transition-shadow duration-200'
            >
              {/* <MorphingDialogImage
                src={getProjectImage(project.id)}
                alt={`${project.title} project screenshot`}
                className='h-48 w-full object-cover'
              /> */}
              <div className='flex grow flex-col justify-between p-4'>
                <div className="space-y-2">
                  <div className="flex items-start justify-between">
                    <MorphingDialogTitle className='text-lg font-semibold text-zinc-950 dark:text-zinc-50'>
                      {project.title}
                    </MorphingDialogTitle>
                    {/* <button
                      type='button'
                      className='relative ml-2 flex h-6 w-6 shrink-0 scale-100 select-none appearance-none items-center justify-center rounded-lg border border-zinc-950/10 text-zinc-500 transition-colors hover:bg-zinc-100 hover:text-zinc-800 focus-visible:ring-2 active:scale-[0.98] dark:border-zinc-50/10 dark:bg-zinc-900 dark:text-zinc-500 dark:hover:bg-zinc-800 dark:hover:text-zinc-50 dark:focus-visible:ring-zinc-500'
                      aria-label='Open project details'
                    >
                      <PlusIcon size={12} />
                    </button> */}
                  </div>
                  <MorphingDialogSubtitle className='text-sm text-zinc-700 dark:text-zinc-400 line-clamp-2'>
                    {project.description}
                  </MorphingDialogSubtitle>
                </div>
                
                <div className="mt-3 flex flex-wrap gap-1">
                  {project.technologies.slice(0, 3).map((tech) => (
                    <Badge key={tech} variant="secondary" className="text-xs px-2 py-1">
                      {tech}
                    </Badge>
                  ))}
                  {project.technologies.length > 3 && (
                    <Badge variant="outline" className="text-xs px-2 py-1">
                      +{project.technologies.length - 3}
                    </Badge>
                  )}
                </div>
              </div>
            </MorphingDialogTrigger>

            <MorphingDialogContainer>
              <MorphingDialogContent
                style={{
                  borderRadius: '24px',
                }}
                className='pointer-events-auto relative flex h-auto w-full max-h-[90vh] flex-col overflow-hidden border border-zinc-950/10 bg-white dark:border-zinc-50/10 dark:bg-zinc-900 sm:w-[600px]'
              >
                {/* <MorphingDialogImage
                  src={getProjectImage(project.id)}
                  alt={`${project.title} project screenshot`}
                  className='h-64 w-full object-cover'
                /> */}
                
                <div className='flex-1 overflow-y-auto p-6'>
                  <div className="space-y-4">
                    <div>
                      <MorphingDialogTitle className='text-2xl font-bold text-zinc-950 dark:text-zinc-50'>
                        {project.title}
                      </MorphingDialogTitle>
                      <MorphingDialogSubtitle className='text-zinc-700 dark:text-zinc-400 mt-1'>
                        {project.description}
                      </MorphingDialogSubtitle>
                    </div>

                    <MorphingDialogDescription
                      disableLayoutAnimation
                      variants={{
                        initial: { opacity: 0, scale: 0.8, y: 20 },
                        animate: { opacity: 1, scale: 1, y: 0 },
                        exit: { opacity: 0, scale: 0.8, y: 20 },
                      }}
                    >
                      <div className="space-y-4">
                        {/* Features */}
                        <div>
                          <h4 className="text-sm font-semibold text-zinc-950 dark:text-zinc-50 mb-2">
                            Key Features
                          </h4>
                          <ul className="space-y-1">
                            {project.features.map((feature, index) => (
                              <li key={index} className="text-sm text-zinc-600 dark:text-zinc-400">
                                {feature}
                              </li>
                            ))}
                          </ul>
                        </div>

                        {/* Technologies */}
                        <div>
                          <h4 className="text-sm font-semibold text-zinc-950 dark:text-zinc-50 mb-2">
                            Technologies Used
                          </h4>
                          <div className="flex flex-wrap gap-2">
                            {project.technologies.map((tech) => (
                              <Badge key={tech} variant="secondary" className="text-xs">
                                {tech}
                              </Badge>
                            ))}
                          </div>
                        </div>

                        {/* Links */}
                        <div className="flex gap-3 pt-2">
                          {project.links.live && (
                            <Button size="sm" asChild>
                              <a
                                href={project.links.live}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="flex items-center gap-2"
                              >
                                <ExternalLink size={14} />
                                Live Demo
                              </a>
                            </Button>
                          )}
                          {project.links.github && (
                            <Button size="sm" variant="outline" asChild>
                              <a
                                href={project.links.github}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="flex items-center gap-2"
                              >
                                <Github size={14} />
                                View Code
                              </a>
                            </Button>
                          )}
                        </div>
                      </div>
                    </MorphingDialogDescription>
                  </div>
                </div>
                
                <MorphingDialogClose className='text-zinc-50' />
              </MorphingDialogContent>
            </MorphingDialogContainer>
          </MorphingDialog>
        ))}
      </div>
    </section>
  );
}