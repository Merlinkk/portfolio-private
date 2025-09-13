'use client';

import { portfolioData } from '@/data/portfolio';
import { useEffect, useRef, useState } from 'react';
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from '@/components/ui/tooltip';

export function TechStack() {
  const { techStack } = portfolioData;
  const scrollRef = useRef<HTMLDivElement>(null);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    const scrollContainer = scrollRef.current;
    if (!scrollContainer || isPaused) return;

    const scroll = () => {
      if (scrollContainer.scrollLeft >= scrollContainer.scrollWidth / 2) {
        scrollContainer.scrollLeft = 0;
      } else {
        scrollContainer.scrollLeft += 1;
      }
    };

    const intervalId = setInterval(scroll, 30);
    return () => clearInterval(intervalId);
  }, [isPaused]);

  return (
    <section className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold mb-4 text-foreground flex items-center gap-2">
          <span className="text-emerald-500">⚡</span>
          Tech Stack
        </h2>
      </div>
      
      <div 
        ref={scrollRef}
        className="overflow-hidden whitespace-nowrap"
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
        style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
      >
        <div className="inline-flex gap-8 animate-scroll">
          {/* First set of icons */}
          {techStack.map((tech, index) => (
            <TooltipProvider key={`first-${index}`}>
              <Tooltip>
                <TooltipTrigger asChild>
                  <div className="flex-shrink-0 w-12 h-12 flex items-center justify-center transition-all duration-300 hover:scale-110 cursor-pointer">
                    <img
                      src={tech.icon}
                      alt={tech.name}
                      className="w-10 h-10 object-contain grayscale hover:grayscale-0 transition-all duration-300"
                    />
                  </div>
                </TooltipTrigger>
                <TooltipContent side="top">
                  <p className="font-medium">{tech.name}</p>
                </TooltipContent>
              </Tooltip>
            </TooltipProvider>
          ))}
          
          {/* Duplicate set for seamless loop */}
          {techStack.map((tech, index) => (
            <TooltipProvider key={`second-${index}`}>
              <Tooltip>
                <TooltipTrigger asChild>
                  <div className="flex-shrink-0 w-12 h-12 flex items-center justify-center transition-all duration-300 hover:scale-110 cursor-pointer">
                    <img
                      src={tech.icon}
                      alt={tech.name}
                      className="w-10 h-10 object-contain grayscale hover:grayscale-0 transition-all duration-300"
                    />
                  </div>
                </TooltipTrigger>
                <TooltipContent side="top">
                  <p className="font-medium">{tech.name}</p>
                </TooltipContent>
              </Tooltip>
            </TooltipProvider>
          ))}
        </div>
      </div>
    </section>
  );
}
