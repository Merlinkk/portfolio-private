import { portfolioData } from '@/data/portfolio';
import type { PortfolioData } from '@/data/portfolio';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { ExternalLink, Github, PlusIcon, User, Code, Award } from 'lucide-react';
import Image from 'next/image';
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

// Define the project type with all required properties
interface ProjectType {
  id: number;
  title: string;
  description: string;
  longDescription?: string;
  technologies: string[];
  features: string[];
  links: {
    live?: string;
    github?: string;
  };
  image?: string;
  bgColor?: string;
  role?: string;
  challenges?: string[];
  outcome?: string;
  status?: string;
}

export function Projects() {
  // Cast the portfolio data to our ProjectType interface
  const { projects } = portfolioData as unknown as { projects: ProjectType[] };

  return (
    <section className="space-y-8">
      <div>
        <h2 className="text-xl md:text-2xl font-bold mb-3 md:mb-4 text-foreground">Featured Projects</h2>
        <div className="w-full h-px bg-border mb-6"></div>
      </div>
      
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3" style={{ perspective: '1000px' }}>
        {projects.map((project) => (
          <MorphingDialog
            key={project.id}
            transition={{
              type: 'spring',
              bounce: 0.1,
              duration: 0.35,
            }}
          >
            <MorphingDialogTrigger
              style={{
                borderRadius: '16px',
              }}
              className='group flex max-w-full flex-col overflow-hidden border border-zinc-950/10 bg-white dark:border-zinc-50/10 dark:bg-zinc-900 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 relative h-full'
            >
              {/* Project Card Background Gradient */}
              <div className={`absolute inset-0 bg-gradient-to-br ${project.bgColor || 'from-blue-500/10 to-purple-500/10'} opacity-60 group-hover:opacity-90 transition-all duration-500 ease-in-out`}></div>
              
              {/* Project Status and Role Badges */}
              <div className='flex justify-between items-center px-5 pt-5 pb-2'>
                {/* <Badge variant="secondary" className="bg-white/90 dark:bg-black/70 text-xs font-medium">
                  {project.role || 'Developer'}
                </Badge> */}
                {/* {project.status && (
                  <Badge 
                    variant="outline" 
                    className={`text-xs font-medium ${project.status === 'Completed' ? 'bg-green-500/20 text-green-700 dark:text-green-400 border-green-500/30' : 'bg-amber-500/20 text-amber-700 dark:text-amber-400 border-amber-500/30'}`}
                  >
                    {project.status}
                  </Badge>
                )} */}
              </div>
              
              {/* Commented out Project Image 
              <div className='relative h-48 w-full overflow-hidden'>
                <MorphingDialogImage
                  src={project.image || `/projects/project-${project.id}.jpg`}
                  alt={`${project.title} project screenshot`}
                  className='h-full w-full object-cover transition-transform duration-700 ease-in-out group-hover:scale-110'
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
              </div>
              */}
              
              <div className='flex grow flex-col justify-between px-5 pb-5 relative z-10'>
                <div className="space-y-4 mt-2">
                  <MorphingDialogTitle className='text-xl font-bold text-zinc-950 dark:text-zinc-50 group-hover:text-primary transition-colors duration-300 group-hover:translate-x-0.5 transform'>
                    {project.title}
                  </MorphingDialogTitle>
                  
                  <MorphingDialogSubtitle className='text-sm text-zinc-700 dark:text-zinc-300 line-clamp-2'>
                    {project.description}
                  </MorphingDialogSubtitle>
                </div>
                
                <div className="mt-5 flex flex-wrap gap-1.5">
                  {project.technologies.slice(0, 3).map((tech) => (
                    <Badge 
                      key={tech} 
                      variant="secondary" 
                      className="text-xs px-2 py-0.5 bg-white/80 dark:bg-zinc-800/80 text-zinc-800 dark:text-zinc-200 hover:bg-primary/20 hover:text-primary dark:hover:bg-primary/20 dark:hover:text-primary-foreground transition-colors duration-200"
                    >
                      {tech}
                    </Badge>
                  ))}
                  {project.technologies.length > 3 && (
                    <Badge 
                      variant="outline" 
                      className="text-xs px-2 py-0.5 hover:bg-primary/10 hover:text-primary dark:hover:bg-primary/20 dark:hover:border-primary/50 transition-colors duration-200"
                    >
                      +{project.technologies.length - 3}
                    </Badge>
                  )}
                </div>
              </div>
              
              {/* View Details Indicator */}
              <div className="absolute bottom-3 right-3 opacity-0 group-hover:opacity-100 transform group-hover:translate-y-0 translate-y-2 transition-all duration-300">
                <div className="bg-primary/90 text-primary-foreground rounded-full p-1.5 shadow-md hover:shadow-lg hover:bg-primary hover:scale-110 transition-all duration-200">
                  <PlusIcon size={14} className="group-hover:rotate-90 transition-transform duration-300" />
                </div>
              </div>
            </MorphingDialogTrigger>

            <MorphingDialogContainer>
              <MorphingDialogContent
                style={{
                  borderRadius: '24px',
                }}
                className='pointer-events-auto relative z-50 flex h-auto w-full max-h-[90vh] flex-col overflow-hidden border border-zinc-950/10 bg-white dark:border-zinc-50/10 dark:bg-zinc-900 sm:w-[700px]'
              >
                {/* <MorphingDialogImage
                  src={project.image || `/projects/project-${project.id}.jpg`}
                  alt={`${project.title} project screenshot`}
                  className='h-64 w-full object-cover'
                /> */}
                {/* Commented out image overlay gradient */}
                {/* <div className="absolute top-0 left-0 right-0 h-64 bg-gradient-to-b from-black/30 to-transparent"></div> */}
                
                <div className='flex-1 overflow-y-auto p-8 pt-6'>
                  <div className="space-y-6">
                    <div>
                      <MorphingDialogTitle className='text-3xl font-bold text-zinc-950 dark:text-zinc-50 mb-3'>
                        {project.title}
                      </MorphingDialogTitle>
                      <MorphingDialogSubtitle className='text-lg text-zinc-700 dark:text-zinc-300 mt-2'>
                        {project.description}
                      </MorphingDialogSubtitle>
                    </div>

                    <MorphingDialogDescription
                      disableLayoutAnimation
                      variants={{
                        initial: { opacity: 0, scale: 0.95, y: 10 },
                        animate: { opacity: 1, scale: 1, y: 0 },
                        exit: { opacity: 1, scale: 1, y: 0 },
                      }}
                    >
                      <div className="space-y-6">
                        {/* Long Description */}
                        <div className="text-zinc-700 dark:text-zinc-300 text-base">
                          {project.longDescription}
                        </div>
                        
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                          {/* Left Column */}
                          <div className="space-y-6">
                            {/* Role */}
                            <div>
                              <div className="flex items-center gap-2 mb-3">
                                <User size={18} className="text-primary" />
                                <h4 className="text-base font-semibold text-zinc-950 dark:text-zinc-50">
                                  Role
                                </h4>
                              </div>
                              <p className="text-sm text-zinc-700 dark:text-zinc-300">
                                {project.role || 'Developer'}
                              </p>
                            </div>
                            
                            {/* Features */}
                            <div>
                              <div className="flex items-center gap-2 mb-3">
                                <Code size={18} className="text-primary" />
                                <h4 className="text-base font-semibold text-zinc-950 dark:text-zinc-50">
                                  Key Features
                                </h4>
                              </div>
                              <ul className="space-y-1.5">
                                {project.features.map((feature, index) => (
                                  <li key={index} className="text-sm text-zinc-700 dark:text-zinc-300 flex items-start">
                                    <span className="mr-2">•</span>
                                    <span>{feature.replace(/[\p{Emoji_Presentation}]/gu, '')}</span>
                                  </li>
                                ))}
                              </ul>
                            </div>
                          </div>
                          
                          {/* Right Column */}
                          <div className="space-y-6">
                            {/* Technologies */}
                            <div>
                              <div className="flex items-center gap-2 mb-3">
                                <Code size={18} className="text-primary" />
                                <h4 className="text-base font-semibold text-zinc-950 dark:text-zinc-50">
                                  Technologies Used
                                </h4>
                              </div>
                              <div className="flex flex-wrap gap-2">
                                {project.technologies.map((tech) => (
                                  <Badge key={tech} variant="secondary" className="text-xs py-1 px-2">
                                    {tech}
                                  </Badge>
                                ))}
                              </div>
                            </div>
                            
                            {/* Challenges */}
                            {project.challenges && (
                              <div>
                                <div className="flex items-center gap-2 mb-3">
                                  <Award size={18} className="text-primary" />
                                  <h4 className="text-base font-semibold text-zinc-950 dark:text-zinc-50">
                                    Challenges & Solutions
                                  </h4>
                                </div>
                                <ul className="space-y-1.5">
                                  {project.challenges.map((challenge, index) => (
                                    <li key={index} className="text-sm text-zinc-700 dark:text-zinc-300 flex items-start">
                                      <span className="mr-2">•</span>
                                      <span>{challenge}</span>
                                    </li>
                                  ))}
                                </ul>
                              </div>
                            )}
                            
                            {/* Outcome */}
                            {project.outcome && (
                              <div>
                                <div className="flex items-center gap-2 mb-2">
                                  <Award size={18} className="text-primary" />
                                  <h4 className="text-base font-semibold text-zinc-950 dark:text-zinc-50">
                                    Outcome
                                  </h4>
                                </div>
                                <p className="text-sm text-zinc-700 dark:text-zinc-300">
                                  {project.outcome}
                                </p>
                              </div>
                            )}
                          </div>
                        </div>

                        {/* Links */}
                        <div className="flex gap-3 pt-4 border-t border-zinc-200 dark:border-zinc-800">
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
                
                <MorphingDialogClose className='text-zinc-50 absolute top-4 right-4 bg-black/40 hover:bg-black/60 p-1.5 rounded-full transition-colors' />
              </MorphingDialogContent>
            </MorphingDialogContainer>
          </MorphingDialog>
        ))}
      </div>
    </section>
  );
}