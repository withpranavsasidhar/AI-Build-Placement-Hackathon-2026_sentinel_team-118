'use client';

import { cn } from '@/lib/utils';
import { ArrowRight, Play, CheckCircle2 } from 'lucide-react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { useEffect, useState } from 'react';

export function HeroSection() {
  const [chartHeights, setChartHeights] = useState<number[]>([40, 60, 35, 80, 55, 70, 45, 90, 65, 50, 75, 60]);

  useEffect(() => {
    // Generate random heights only on client side
    setChartHeights(Array.from({ length: 12 }, () => Math.max(20, Math.random() * 100)));
  }, []);

  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.2,
      },
    },
  };

  const item = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut' as const } },
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center pt-20 pb-16 overflow-hidden">
      {/* Animated Background Orbs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-primary/10 rounded-full blur-[100px] opacity-20 animate-[float_20s_ease-in-out_infinite]" />
        <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] bg-blue-500/10 rounded-full blur-[120px] opacity-15 animate-[float_15s_ease-in-out_infinite_reverse]" />
      </div>

      <div className="container relative z-10 mx-auto px-4 md:px-6 max-w-6xl">
        <motion.div
          variants={container}
          initial="hidden"
          animate="show"
          className="flex flex-col items-center text-center max-w-4xl mx-auto"
        >
          {/* Badge */}
          <motion.div variants={item} className="mb-8">
            <div className="inline-flex items-center rounded-full border border-primary/20 bg-primary/5 px-3 py-1 text-sm text-primary glass backdrop-blur-md">
              <span className="mr-2">🛡️</span>
              <span className="font-medium">Enterprise Trust Intelligence Platform</span>
            </div>
          </motion.div>

          {/* Headline */}
          <motion.h1
            variants={item}
            className="text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight mb-6 leading-[1.1]"
          >
            <span className="text-gradient block mb-2">Trust Every Decision.</span>
            <span className="text-gradient block">Protect Every Marketplace.</span>
          </motion.h1>

          {/* Description */}
          <motion.p
            variants={item}
            className="text-lg md:text-xl text-muted-foreground mb-10 max-w-2xl mx-auto leading-relaxed"
          >
            An AI-powered platform that unifies Fraud Intelligence, Counterfeit
            Detection, Review Intelligence, Behavioral Analytics, and Explainable
            Decision Intelligence.
          </motion.p>

          {/* CTAs */}
          <motion.div
            variants={item}
            className="flex flex-col sm:flex-row items-center gap-4 mb-12 w-full sm:w-auto"
          >
            <Link
              href="/signup"
              className="inline-flex items-center justify-center rounded-md text-base font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 bg-primary text-primary-foreground hover:bg-primary/90 h-12 px-8 py-3 w-full sm:w-auto group"
            >
              Get Started
              <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link
              href="#demo"
              className="inline-flex items-center justify-center rounded-md text-base font-medium border border-input bg-background hover:bg-accent hover:text-accent-foreground h-12 px-8 py-3 w-full sm:w-auto transition-colors"
            >
              <Play className="mr-2 w-5 h-5" />
              Watch Demo
            </Link>
          </motion.div>

          {/* Trust Indicators */}
          <motion.div
            variants={item}
            className="flex flex-wrap items-center justify-center gap-x-8 gap-y-4 text-sm text-muted-foreground mb-16"
          >
            {['Explainable AI', 'Enterprise Grade', 'Human-in-the-Loop', 'SOC 2 Ready'].map((indicator) => (
              <div key={indicator} className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-success" />
                <span>{indicator}</span>
              </div>
            ))}
          </motion.div>

          {/* Floating Dashboard Preview */}
          <motion.div
            variants={item}
            className="w-full max-w-5xl mx-auto relative perspective-1000"
          >
            <div className="absolute inset-0 bg-primary/20 blur-[100px] -z-10 rounded-full" />
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ repeat: Infinity, duration: 6, ease: 'easeInOut' as const }}
              className="glass sentinel-card-elevated border border-border/50 rounded-xl overflow-hidden shadow-2xl"
              style={{ transform: 'rotateX(5deg)' }}
            >
              {/* Fake Browser/Header Bar */}
              <div className="h-12 border-b border-border/50 bg-surface/50 flex items-center px-4 gap-2">
                <div className="flex gap-1.5">
                  <div className="w-3 h-3 rounded-full bg-destructive/60" />
                  <div className="w-3 h-3 rounded-full bg-warning/60" />
                  <div className="w-3 h-3 rounded-full bg-success/60" />
                </div>
                <div className="ml-4 w-64 h-6 rounded-md bg-muted/30" />
              </div>
              
              {/* Fake Dashboard Content */}
              <div className="p-6 md:p-8 grid grid-cols-1 md:grid-cols-3 gap-6 bg-surface/80">
                {/* Metric Cards */}
                <div className="col-span-1 md:col-span-3 grid grid-cols-2 md:grid-cols-4 gap-4">
                  {[...Array(4)].map((_, i) => (
                    <div key={i} className="h-24 rounded-lg bg-surface-elevated border border-border/50 p-4 flex flex-col justify-between">
                      <div className="w-1/2 h-4 rounded bg-muted/40" />
                      <div className="w-3/4 h-8 rounded bg-muted/60" />
                    </div>
                  ))}
                </div>
                
                {/* Main Chart Area */}
                <div className="col-span-1 md:col-span-2 h-64 rounded-lg bg-surface-elevated border border-border/50 p-6 flex flex-col gap-4">
                  <div className="w-1/3 h-5 rounded bg-muted/40" />
                  <div className="flex-1 flex items-end gap-2 pt-4">
                     {chartHeights.map((height, i) => (
                       <div key={i} className="flex-1 bg-primary/40 rounded-t-sm" style={{ height: `${height}%` }} />
                     ))}
                  </div>
                </div>
                
                {/* Side List */}
                <div className="col-span-1 h-64 rounded-lg bg-surface-elevated border border-border/50 p-6 flex flex-col gap-4">
                   <div className="w-1/2 h-5 rounded bg-muted/40 mb-2" />
                   {[...Array(4)].map((_, i) => (
                     <div key={i} className="flex items-center gap-3">
                       <div className="w-8 h-8 rounded-full bg-muted/40 shrink-0" />
                       <div className="flex-1 h-4 rounded bg-muted/30" />
                     </div>
                   ))}
                </div>
              </div>
            </motion.div>
          </motion.div>
        </motion.div>
      </div>

      <style jsx global>{`
        @keyframes float {
          0%, 100% { transform: translateY(0) scale(1); }
          50% { transform: translateY(-20px) scale(1.05); }
        }
      `}</style>
    </section>
  );
}
