'use client';

import React from 'react';
import { cn } from '@/lib/utils';
import { Sparkles, TrendingUp, TrendingDown, Minus } from 'lucide-react';
import { motion } from 'framer-motion';

export interface AIConfidenceIndicatorProps {
  confidence: number; // 0-100
  model?: string;
  factors: { label: string; weight: number; impact: 'positive' | 'negative' | 'neutral' }[];
  className?: string;
}

export const AIConfidenceIndicator = ({
  confidence,
  model = 'Trust Intelligence Engine',
  factors,
  className
}: AIConfidenceIndicatorProps) => {
  
  const getConfidenceColor = (c: number) => {
    if (c >= 80) return 'text-emerald-500';
    if (c >= 60) return 'text-blue-500';
    if (c >= 40) return 'text-amber-500';
    return 'text-red-500';
  };

  const getConfidenceBg = (c: number) => {
    if (c >= 80) return 'bg-emerald-500';
    if (c >= 60) return 'bg-blue-500';
    if (c >= 40) return 'bg-amber-500';
    return 'bg-red-500';
  };

  return (
    <div className={cn("sentinel-card p-5 flex flex-col gap-4", className)}>
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="p-1.5 bg-primary/10 rounded-md text-primary">
            <Sparkles className="w-4 h-4" />
          </div>
          <span className="font-semibold">AI Confidence</span>
        </div>
        <span className={cn("text-2xl font-bold tracking-tight", getConfidenceColor(confidence))}>
          {Math.round(confidence)}%
        </span>
      </div>

      <div className="w-full h-1.5 bg-muted rounded-full overflow-hidden">
        <motion.div 
          className={cn("h-full rounded-full", getConfidenceBg(confidence))}
          initial={{ width: 0 }}
          animate={{ width: `${confidence}%` }}
          transition={{ duration: 1, ease: "easeOut" }}
        />
      </div>

      <div className="mt-2 flex flex-col gap-3">
        <span className="text-xs font-medium text-muted-foreground uppercase tracking-wider">Key Factors</span>
        <div className="flex flex-col gap-2.5">
          {factors.map((factor, idx) => (
            <div key={idx} className="flex items-center gap-3">
              <div className="w-5 flex justify-center">
                {factor.impact === 'positive' && <TrendingUp className="w-3.5 h-3.5 text-emerald-500" />}
                {factor.impact === 'negative' && <TrendingDown className="w-3.5 h-3.5 text-red-500" />}
                {factor.impact === 'neutral' && <Minus className="w-3.5 h-3.5 text-muted-foreground" />}
              </div>
              <span className="text-sm font-medium flex-1 truncate">{factor.label}</span>
              <div className="w-16 h-1.5 bg-muted/50 rounded-full overflow-hidden">
                <motion.div 
                  className={cn(
                    "h-full rounded-full",
                    factor.impact === 'positive' ? 'bg-emerald-500' :
                    factor.impact === 'negative' ? 'bg-red-500' : 'bg-muted-foreground'
                  )}
                  initial={{ width: 0 }}
                  animate={{ width: `${factor.weight * 100}%` }}
                  transition={{ duration: 0.8, delay: 0.1 * idx }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-2 pt-3 border-t border-border/50 text-xs text-muted-foreground flex justify-between items-center">
        <span>Powered by Model</span>
        <span className="font-medium">{model}</span>
      </div>
    </div>
  );
};

export default AIConfidenceIndicator;
