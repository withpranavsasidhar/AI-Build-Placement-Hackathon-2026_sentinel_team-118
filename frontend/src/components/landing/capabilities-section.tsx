'use client';

import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { AlertTriangle, PackageSearch, Star, Activity, FileSearch, Scale } from 'lucide-react';
import { cn } from '@/lib/utils';

const capabilities = [
  {
    title: 'Fraud Intelligence',
    description: 'Advanced ML models detect transaction fraud, payment abuse, and financial anomalies with explainable risk scoring',
    icon: AlertTriangle,
    accent: 'chart-1',
    colorClass: 'text-chart-1 bg-chart-1/10 border-chart-1/20',
    hoverClass: 'group-hover:border-chart-1/50',
    barClass: 'bg-chart-1'
  },
  {
    title: 'Counterfeit Intelligence',
    description: 'Computer vision and metadata analysis identify counterfeit products, unauthorized replicas, and listing manipulation',
    icon: PackageSearch,
    accent: 'chart-2',
    colorClass: 'text-chart-2 bg-chart-2/10 border-chart-2/20',
    hoverClass: 'group-hover:border-chart-2/50',
    barClass: 'bg-chart-2'
  },
  {
    title: 'Review Intelligence',
    description: 'NLP-powered analysis detects fake reviews, sentiment manipulation, and coordinated review campaigns',
    icon: Star,
    accent: 'chart-3',
    colorClass: 'text-chart-3 bg-chart-3/10 border-chart-3/20',
    hoverClass: 'group-hover:border-chart-3/50',
    barClass: 'bg-chart-3'
  },
  {
    title: 'Behavior Intelligence',
    description: 'Behavioral pattern recognition identifies suspicious user activity, bot networks, and coordinated attacks',
    icon: Activity,
    accent: 'chart-4',
    colorClass: 'text-chart-4 bg-chart-4/10 border-chart-4/20',
    hoverClass: 'group-hover:border-chart-4/50',
    barClass: 'bg-chart-4'
  },
  {
    title: 'Evidence Intelligence',
    description: 'Automated evidence collection, correlation, and confidence scoring for investigations',
    icon: FileSearch,
    accent: 'chart-5',
    colorClass: 'text-chart-5 bg-chart-5/10 border-chart-5/20',
    hoverClass: 'group-hover:border-chart-5/50',
    barClass: 'bg-chart-5'
  },
  {
    title: 'Decision Intelligence',
    description: 'Explainable AI recommendations with human-in-the-loop validation and full audit trails',
    icon: Scale,
    accent: 'primary',
    colorClass: 'text-primary bg-primary/10 border-primary/20',
    hoverClass: 'group-hover:border-primary/50',
    barClass: 'bg-primary'
  }
];

export function CapabilitiesSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { once: true, margin: '-50px' });

  return (
    <section id="capabilities" className="py-24 relative overflow-hidden bg-muted/30">
      <div className="container px-4 md:px-6 max-w-7xl mx-auto">
        <div className="flex flex-col items-center text-center mb-16 md:mb-24">
          <span className="text-overline mb-4 inline-block">INTELLIGENCE MODULES</span>
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight mb-4">Six Pillars of Trust Intelligence</h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Each module operates independently yet contributes to a unified trust assessment
          </p>
        </div>

        <div 
          ref={containerRef}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {capabilities.map((module, index) => {
            const Icon = module.icon;
            
            return (
              <motion.div
                key={module.title}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className={cn(
                  "sentinel-card-elevated p-8 rounded-2xl flex flex-col group transition-all duration-300",
                  "hover:-translate-y-1 hover:shadow-xl hover:shadow-primary/5 border border-border/50",
                  module.hoverClass
                )}
              >
                <div className={cn("w-12 h-12 rounded-xl flex items-center justify-center mb-6 border transition-colors duration-300", module.colorClass)}>
                  <Icon className="w-6 h-6" />
                </div>
                
                <h3 className="text-xl font-semibold mb-3">{module.title}</h3>
                <p className="text-muted-foreground flex-1 mb-8">{module.description}</p>
                
                <div className="mt-auto flex flex-col gap-1.5 w-12 opacity-60 group-hover:opacity-100 transition-opacity">
                  <div className={cn("h-1 rounded-full w-full", module.barClass)} />
                  <div className={cn("h-1 rounded-full w-3/4 opacity-70", module.barClass)} />
                  <div className={cn("h-1 rounded-full w-1/2 opacity-40", module.barClass)} />
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
