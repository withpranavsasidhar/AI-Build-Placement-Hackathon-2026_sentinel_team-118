'use client';

import { useRef } from 'react';
import { cn } from '@/lib/utils';
import { motion, useInView } from 'framer-motion';
import {
  AlertTriangle,
  PackageSearch,
  Star,
  Eye,
  Unplug,
  Brain,
} from 'lucide-react';

const problems = [
  {
    title: 'Marketplace Fraud',
    description: 'Fraudulent transactions, fake sellers, and payment abuse erode revenue.',
    icon: AlertTriangle,
    accentColor: 'text-destructive',
    bgColor: 'bg-destructive/10',
  },
  {
    title: 'Counterfeit Products',
    description: 'Fake goods damage brand reputation and customer trust.',
    icon: PackageSearch,
    accentColor: 'text-orange-500', // Assuming risk-high
    bgColor: 'bg-orange-500/10',
  },
  {
    title: 'Fake Reviews',
    description: 'AI-generated and coordinated fake reviews mislead buyers.',
    icon: Star,
    accentColor: 'text-yellow-500', // Assuming risk-suspicious
    bgColor: 'bg-yellow-500/10',
  },
  {
    title: 'Suspicious Behavior',
    description: 'Complex behavioral patterns evade simple rule-based detection.',
    icon: Eye,
    accentColor: 'text-primary', // Assuming risk-moderate / primary
    bgColor: 'bg-primary/10',
  },
  {
    title: 'Fragmented Tools',
    description: 'Disconnected systems create blind spots and inconsistent decisions.',
    icon: Unplug,
    accentColor: 'text-warning',
    bgColor: 'bg-warning/10',
  },
  {
    title: 'Black-Box AI',
    description: 'Unexplainable AI decisions reduce trust in automated systems.',
    icon: Brain,
    accentColor: 'text-info',
    bgColor: 'bg-info/10',
  },
];

export function ProblemSection() {
  const containerRef = useRef(null);
  const isInView = useInView(containerRef, { once: true, margin: '-10% 0px' });

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5, ease: 'easeOut' as const },
    },
  };

  return (
    <section id="problem" className="py-24 md:py-32 relative">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col items-center text-center max-w-3xl mx-auto mb-16 md:mb-24">
          <span className="text-overline text-muted-foreground tracking-widest uppercase mb-4 block">
            The Challenge
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight mb-6">
            Trust is Under Attack
          </h2>
          <p className="text-lg text-muted-foreground leading-relaxed">
            Digital marketplaces face increasingly complex threats that existing
            solutions can&apos;t handle alone.
          </p>
        </div>

        <motion.div
          ref={containerRef}
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 mb-20"
        >
          {problems.map((problem, index) => {
            const Icon = problem.icon;
            return (
              <motion.div
                key={index}
                variants={itemVariants}
                className="sentinel-card p-6 md:p-8 rounded-xl flex flex-col group hover:border-primary/50 transition-colors duration-300"
              >
                <div
                  className={cn(
                    'w-12 h-12 rounded-full flex items-center justify-center mb-6 transition-transform duration-300 group-hover:scale-110',
                    problem.bgColor
                  )}
                >
                  <Icon className={cn('w-6 h-6', problem.accentColor)} />
                </div>
                <h3 className="text-xl font-semibold mb-3 tracking-tight">
                  {problem.title}
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed flex-1">
                  {problem.description}
                </p>
              </motion.div>
            );
          })}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.6 }}
          className="max-w-4xl mx-auto text-center border-t border-border pt-16"
        >
          <blockquote className="text-2xl md:text-3xl font-medium tracking-tight text-foreground/90 italic leading-snug">
            &quot;The challenge is no longer detecting individual threats. The
            challenge is understanding trust as a whole.&quot;
          </blockquote>
        </motion.div>
      </div>
    </section>
  );
}
