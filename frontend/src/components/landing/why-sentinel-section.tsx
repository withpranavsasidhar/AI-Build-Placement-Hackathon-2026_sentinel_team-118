'use client';

import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { cn } from '@/lib/utils';
import { Lightbulb, Users, Shield, Check, X } from 'lucide-react';

const comparisons = [
  { trad: "Rule-based detection", sentinel: "ML-powered intelligence" },
  { trad: "Siloed investigations", sentinel: "Unified trust assessment" },
  { trad: "Black-box decisions", sentinel: "Explainable reasoning" },
  { trad: "Manual correlation", sentinel: "Automated evidence chains" },
];

export function WhySentinelSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="why-sentinel" className="py-24 relative" ref={ref}>
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <p className="text-overline mb-4 text-primary">WHY SENTINEL</p>
          <h2 className="text-3xl md:text-5xl font-semibold mb-6 text-foreground">Intelligence, Not Just Detection</h2>
          <p className="text-lg text-muted-foreground">
            What makes Sentinel fundamentally different from traditional Trust & Safety tools
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="sentinel-card-elevated p-8 rounded-3xl flex flex-col group hover:-translate-y-1 transition-transform bg-background/50 border"
          >
            <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-6 text-primary group-hover:scale-110 transition-transform">
              <Lightbulb className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-medium mb-3 text-foreground">Explainable AI</h3>
            <p className="text-muted-foreground mb-8 flex-1">
              Every recommendation includes a complete evidence chain and reasoning trace. No black boxes.
            </p>
            <div className="mt-auto flex gap-2">
              <div className="h-6 flex-1 rounded-full bg-background border glass text-[10px] flex items-center justify-center font-medium text-foreground">IP Risk</div>
              <div className="h-6 flex-1 rounded-full bg-background border glass text-[10px] flex items-center justify-center font-medium text-foreground">Behavior</div>
              <div className="h-6 flex-1 rounded-full bg-background border glass text-[10px] flex items-center justify-center font-medium text-foreground">History</div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="sentinel-card-elevated p-8 rounded-3xl flex flex-col group hover:-translate-y-1 transition-transform bg-background/50 border"
          >
            <div className="w-12 h-12 rounded-xl bg-chart-2/10 flex items-center justify-center mb-6 text-chart-2 group-hover:scale-110 transition-transform">
              <Users className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-medium mb-3 text-foreground">Human-in-the-Loop</h3>
            <p className="text-muted-foreground mb-8 flex-1">
              AI assists, humans decide. Investigators review recommendations with full context and can override or validate.
            </p>
            <div className="mt-auto flex items-center justify-center gap-2 bg-background/50 rounded-xl p-3 border">
              <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center text-primary text-xs font-bold">AI</div>
              <div className="h-px w-6 bg-border" />
              <div className="w-8 h-8 rounded-full bg-chart-4/20 flex items-center justify-center text-chart-4 text-xs"><Users className="w-4 h-4"/></div>
              <div className="h-px w-6 bg-border" />
              <div className="w-8 h-8 rounded-full bg-green-500/20 flex items-center justify-center text-green-500 text-xs"><Check className="w-4 h-4"/></div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="sentinel-card-elevated p-8 rounded-3xl flex flex-col group hover:-translate-y-1 transition-transform bg-background/50 border"
          >
            <div className="w-12 h-12 rounded-xl bg-chart-3/10 flex items-center justify-center mb-6 text-chart-3 group-hover:scale-110 transition-transform">
              <Shield className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-medium mb-3 text-foreground">Unified Intelligence</h3>
            <p className="text-muted-foreground mb-8 flex-1">
              Six intelligence modules correlate signals across domains. No more fragmented investigations.
            </p>
            <div className="mt-auto relative h-12 flex items-center justify-center">
               <div className="absolute inset-0 flex items-center justify-center">
                 <svg className="w-full h-full text-border" viewBox="0 0 100 40">
                   <path d="M20,20 L50,10 L80,20 L50,30 Z" fill="none" stroke="currentColor" strokeWidth="1" />
                   <path d="M50,10 L50,30" fill="none" stroke="currentColor" strokeWidth="1" />
                 </svg>
               </div>
               <div className="w-2 h-2 rounded-full bg-primary absolute top-1 left-[48%]" />
               <div className="w-2 h-2 rounded-full bg-chart-2 absolute top-[40%] left-[20%]" />
               <div className="w-2 h-2 rounded-full bg-chart-3 absolute top-[40%] right-[20%]" />
               <div className="w-2 h-2 rounded-full bg-chart-4 absolute bottom-1 left-[48%]" />
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : { opacity: 0 }}
          transition={{ duration: 0.7, delay: 0.5 }}
          className="max-w-4xl mx-auto sentinel-card p-1 rounded-2xl bg-gradient-to-br from-border/50 to-background"
        >
          <div className="bg-background/80 backdrop-blur-xl rounded-xl p-6 sm:p-10 border overflow-hidden">
            <h4 className="text-center font-medium text-lg mb-8 text-foreground">The Sentinel Advantage</h4>
            <div className="space-y-4">
              {comparisons.map((comp, i) => (
                <div key={i} className="flex flex-col sm:flex-row items-center gap-4 sm:gap-0 border-b border-border/50 pb-4 last:border-0 last:pb-0">
                  <div className="flex-1 flex items-center gap-3 text-muted-foreground sm:justify-end sm:pr-8 w-full sm:w-auto">
                    <X className="w-4 h-4 text-destructive/50 shrink-0" />
                    <span className="line-through decoration-destructive/30 text-sm sm:text-base">{comp.trad}</span>
                  </div>
                  <div className="h-8 w-px bg-border hidden sm:block" />
                  <div className="flex-1 flex items-center gap-3 font-medium sm:pl-8 text-foreground w-full sm:w-auto">
                    <Check className="w-4 h-4 text-green-500 shrink-0" />
                    <span className="text-sm sm:text-base">{comp.sentinel}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
