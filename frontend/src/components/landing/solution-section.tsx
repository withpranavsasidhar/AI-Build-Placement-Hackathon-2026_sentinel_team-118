'use client';

import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { ShoppingCart, Brain, Shield, FileSearch, Scale, UserCheck } from 'lucide-react';
import { cn } from '@/lib/utils';

const steps = [
  {
    icon: ShoppingCart,
    title: 'Marketplace Event',
    description: 'Transaction, listing, review, or behavior event',
  },
  {
    icon: Brain,
    title: 'AI Analysis',
    description: 'Multi-model analysis across fraud, counterfeit, review, and behavior',
  },
  {
    icon: Shield,
    title: 'Trust Intelligence',
    description: 'Cross-domain correlation via Trust Intelligence Engine',
  },
  {
    icon: FileSearch,
    title: 'Evidence',
    description: 'Evidence collection with confidence scoring',
  },
  {
    icon: Scale,
    title: 'Decision Intelligence',
    description: 'Explainable recommendation with full reasoning',
  },
  {
    icon: UserCheck,
    title: 'Human Validation',
    description: 'Investigator review with AI-assisted insights',
  },
];

export function SolutionSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { once: true, margin: '-100px' });

  return (
    <section id="solution" className="py-24 relative overflow-hidden">
      <div className="container px-4 md:px-6 max-w-6xl mx-auto">
        <div className="flex flex-col items-center text-center mb-16 md:mb-24">
          <span className="text-overline mb-4 inline-block">THE SOLUTION</span>
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight mb-4">From Chaos to Clarity</h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Sentinel transforms isolated signals into unified Trust Intelligence
          </p>
        </div>

        <div ref={containerRef} className="relative max-w-4xl mx-auto">
          {/* Connecting Line Desktop */}
          <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-px bg-primary/20 -translate-x-1/2" />
          
          <div className="flex flex-col gap-8 md:gap-0">
            {steps.map((step, index) => {
              const Icon = step.icon;
              const isEven = index % 2 === 0;
              
              return (
                <motion.div
                  key={step.title}
                  initial={{ opacity: 0, y: 50 }}
                  animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
                  transition={{ duration: 0.5, delay: index * 0.15 }}
                  className={cn(
                    "relative flex items-center gap-6",
                    "md:w-1/2",
                    isEven ? "md:pr-16 md:self-start md:flex-row-reverse md:text-right" : "md:pl-16 md:self-end"
                  )}
                >
                  {/* Timeline Dot Desktop */}
                  <div className={cn(
                    "hidden md:flex absolute top-1/2 -translate-y-1/2 w-4 h-4 rounded-full bg-background border-2 border-primary z-10",
                    isEven ? "-right-2 translate-x-[1px]" : "-left-2 -translate-x-[1px]"
                  )} />

                  <div className="shrink-0 relative">
                    {/* Connecting Line Mobile */}
                    <div className="md:hidden absolute top-12 bottom-[-2rem] left-1/2 w-px bg-primary/20 -translate-x-1/2 z-0" />
                    <div className="relative z-10 w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center border border-primary/20">
                      <Icon className="w-6 h-6 text-primary" />
                    </div>
                  </div>

                  <div className="sentinel-card-glass p-6 rounded-2xl flex-1 border border-border/50 hover:border-primary/30 transition-colors">
                    <div className="text-sm font-bold text-primary mb-1">0{index + 1}</div>
                    <h3 className="text-xl font-semibold mb-2">{step.title}</h3>
                    <p className="text-muted-foreground">{step.description}</p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
