'use client';

import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { cn } from '@/lib/utils';
import { Monitor, ArrowLeftRight, Brain, Sparkles, Database } from 'lucide-react';

const layers = [
  {
    name: 'Frontend',
    tech: 'React, Next.js',
    icon: Monitor,
    colorClass: 'text-primary border-primary/20 bg-primary/5',
    iconColor: 'text-primary',
    emphasis: false,
  },
  {
    name: 'API Gateway',
    tech: 'REST, WebSocket',
    icon: ArrowLeftRight,
    colorClass: 'text-chart-2 border-chart-2/20 bg-chart-2/5',
    iconColor: 'text-chart-2',
    emphasis: false,
  },
  {
    name: 'Intelligence Engine',
    tech: 'Trust Intelligence Engine (TIE™)',
    icon: Brain,
    colorClass: 'text-chart-3 border-chart-3/50 bg-chart-3/10 glow gradient-border',
    iconColor: 'text-chart-3',
    emphasis: true,
  },
  {
    name: 'AI Services',
    tech: 'ML Models, NLP, Computer Vision',
    icon: Sparkles,
    colorClass: 'text-chart-4 border-chart-4/20 bg-chart-4/5',
    iconColor: 'text-chart-4',
    emphasis: false,
  },
  {
    name: 'Data Layer',
    tech: 'PostgreSQL, Redis, Vector DB',
    icon: Database,
    colorClass: 'text-chart-5 border-chart-5/20 bg-chart-5/5',
    iconColor: 'text-chart-5',
    emphasis: false,
  },
];

export function ArchitectureSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="architecture" className="py-24 relative overflow-hidden" ref={ref}>
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <p className="text-overline mb-4 text-primary">ENTERPRISE ARCHITECTURE</p>
          <h2 className="text-3xl md:text-5xl font-semibold mb-6 text-foreground">Built for Scale. Designed for Trust.</h2>
          <p className="text-lg text-muted-foreground">
            A modular, enterprise-grade architecture powering intelligent trust decisions
          </p>
        </div>

        <div className="relative max-w-4xl mx-auto mt-20">
          {/* Connecting line */}
          <div className="absolute left-1/2 top-0 bottom-0 w-px bg-border -translate-x-1/2 z-0" />
          
          <div className="relative z-10 flex flex-col gap-6 items-center">
            {layers.map((layer, index) => {
              const Icon = layer.icon;
              return (
                <motion.div
                  key={layer.name}
                  initial={{ opacity: 0, y: 30 }}
                  animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
                  transition={{ duration: 0.5, delay: index * 0.15 }}
                  className={cn(
                    "flex items-center p-6 rounded-2xl border backdrop-blur-sm shadow-sm transition-all w-full max-w-2xl",
                    layer.colorClass,
                    layer.emphasis ? "scale-105 shadow-xl bg-background/90" : "bg-background/80"
                  )}
                >
                  <div className={cn("p-4 rounded-xl bg-background border mr-6", layer.iconColor)}>
                    <Icon className="w-8 h-8" />
                  </div>
                  <div className="flex-1">
                    <h3 className={cn("text-xl font-medium mb-1", layer.emphasis ? "text-foreground" : "text-foreground/90")}>{layer.name}</h3>
                    <p className="text-sm text-muted-foreground">{layer.tech}</p>
                  </div>
                  {layer.emphasis && (
                    <div className="hidden md:flex gap-2 text-foreground">
                      <span className="text-xs px-2 py-1 rounded-full bg-background border font-medium">Scalable</span>
                      <span className="text-xs px-2 py-1 rounded-full bg-background border font-medium">Secure</span>
                      <span className="text-xs px-2 py-1 rounded-full bg-background border font-medium">Observable</span>
                    </div>
                  )}
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
