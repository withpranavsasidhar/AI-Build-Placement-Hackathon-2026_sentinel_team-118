'use client';

import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence, useInView } from 'framer-motion';
import { Eye, Brain, GitBranch, BarChart3, MessageSquare, UserCheck, RefreshCw } from 'lucide-react';
import { cn } from '@/lib/utils';

const stages = [
  {
    title: 'Observe',
    description: 'Continuous monitoring of marketplace events and signals across all integrated platforms.',
    icon: Eye,
  },
  {
    title: 'Analyze',
    description: 'Multi-model AI analysis across all intelligence domains to identify anomalies and risks.',
    icon: Brain,
  },
  {
    title: 'Correlate',
    description: 'Cross-domain pattern matching and relationship mapping to build comprehensive threat graphs.',
    icon: GitBranch,
  },
  {
    title: 'Evaluate',
    description: 'Trust scoring with confidence-weighted evidence to determine the severity and validity of signals.',
    icon: BarChart3,
  },
  {
    title: 'Explain',
    description: 'Transparent reasoning with full evidence chains provided for every flagged entity.',
    icon: MessageSquare,
  },
  {
    title: 'Validate',
    description: 'Human-in-the-loop review and decision support interface for trust & safety investigators.',
    icon: UserCheck,
  },
  {
    title: 'Learn',
    description: 'Continuous model improvement utilizing investigator feedback to refine detection accuracy.',
    icon: RefreshCw,
  },
];

export function STILWorkflowSection() {
  const [activeStep, setActiveStep] = useState(0);
  const [isHovering, setIsHovering] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { once: true, margin: '-100px' });

  useEffect(() => {
    if (isHovering || !isInView) return;

    const interval = setInterval(() => {
      setActiveStep((prev) => (prev + 1) % stages.length);
    }, 4000);

    return () => clearInterval(interval);
  }, [isHovering, isInView]);

  return (
    <section id="workflow" className="py-24 relative overflow-hidden bg-background">
      <div className="container px-4 md:px-6 max-w-6xl mx-auto">
        <div className="flex flex-col items-center text-center mb-16">
          <span className="text-overline mb-4 inline-block">SENTINEL TRUST INTELLIGENCE LIFECYCLE</span>
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight mb-4">STIL™ — Intelligence at Every Stage</h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            A continuous lifecycle that transforms raw marketplace data into actionable trust intelligence
          </p>
        </div>

        <div 
          ref={containerRef}
          className="relative max-w-5xl mx-auto"
          onMouseEnter={() => setIsHovering(true)}
          onMouseLeave={() => setIsHovering(false)}
        >
          {/* Desktop Layout */}
          <div className="hidden md:block">
            <div className="relative flex justify-between items-center mb-12 px-8">
              {/* Connecting Background Line */}
              <div className="absolute top-1/2 left-12 right-12 h-[2px] bg-border -translate-y-1/2 z-0" />
              {/* Progress Line */}
              <div 
                className="absolute top-1/2 left-12 h-[2px] bg-primary -translate-y-1/2 z-0 transition-all duration-500 ease-in-out"
                style={{ width: `calc(${(activeStep / (stages.length - 1)) * 100}% - 3rem)` }}
              />

              {stages.map((stage, index) => {
                const Icon = stage.icon;
                const isActive = index === activeStep;
                const isPassed = index < activeStep;

                return (
                  <button
                    key={stage.title}
                    onClick={() => setActiveStep(index)}
                    className="relative z-10 flex flex-col items-center gap-4 group cursor-pointer focus:outline-none"
                  >
                    <div 
                      className={cn(
                        "w-12 h-12 rounded-full flex items-center justify-center transition-all duration-300 border-2",
                        isActive ? "bg-background border-primary text-primary glow shadow-[0_0_20px_rgba(var(--primary),0.3)] scale-110" : 
                        isPassed ? "bg-primary border-primary text-primary-foreground" : 
                        "bg-background border-border text-muted-foreground group-hover:border-primary/50"
                      )}
                    >
                      <Icon className={cn("w-5 h-5", isActive && "animate-pulse")} />
                    </div>
                    <span className={cn(
                      "text-sm font-medium transition-colors absolute -bottom-8 whitespace-nowrap",
                      isActive ? "text-primary" : "text-muted-foreground group-hover:text-foreground"
                    )}>
                      {stage.title}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Desktop Active Content Card */}
            <div className="mt-20 h-48 relative">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeStep}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.3 }}
                  className="absolute inset-0 sentinel-card-glass p-8 rounded-2xl flex items-center gap-8 border border-primary/20 bg-primary/5"
                >
                  <div className="w-20 h-20 rounded-2xl bg-primary/10 flex items-center justify-center shrink-0">
                    {(() => {
                      const ActiveIcon = stages[activeStep].icon;
                      return <ActiveIcon className="w-10 h-10 text-primary" />;
                    })()}
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold mb-3 flex items-center gap-3">
                      <span className="text-primary font-mono text-xl opacity-70">0{activeStep + 1}</span>
                      {stages[activeStep].title}
                    </h3>
                    <p className="text-lg text-muted-foreground leading-relaxed">
                      {stages[activeStep].description}
                    </p>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>

          {/* Mobile Layout */}
          <div className="md:hidden flex flex-col gap-4">
            {stages.map((stage, index) => {
              const Icon = stage.icon;
              const isActive = index === activeStep;

              return (
                <div 
                  key={stage.title}
                  onClick={() => setActiveStep(index)}
                  className={cn(
                    "relative overflow-hidden rounded-xl border transition-all duration-300 cursor-pointer",
                    isActive ? "bg-primary/5 border-primary/30" : "bg-card border-border hover:border-primary/20"
                  )}
                >
                  <div className="p-4 flex items-center gap-4">
                    <div className={cn(
                      "w-10 h-10 rounded-full flex items-center justify-center shrink-0 transition-colors",
                      isActive ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground"
                    )}>
                      <Icon className="w-5 h-5" />
                    </div>
                    <span className={cn(
                      "font-semibold text-lg",
                      isActive ? "text-foreground" : "text-muted-foreground"
                    )}>
                      {index + 1}. {stage.title}
                    </span>
                  </div>
                  
                  <AnimatePresence>
                    {isActive && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3 }}
                      >
                        <div className="px-4 pb-4 pt-0 pl-[4.5rem]">
                          <p className="text-muted-foreground text-sm">
                            {stage.description}
                          </p>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>

        </div>
      </div>
    </section>
  );
}
