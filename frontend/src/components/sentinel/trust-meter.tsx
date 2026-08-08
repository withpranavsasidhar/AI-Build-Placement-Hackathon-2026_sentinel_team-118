'use client';

import React from 'react';
import { cn } from '@/lib/utils';
import { motion } from 'framer-motion';

export interface TrustMeterProps {
  score: number; // 0-100 (0=untrusted, 100=fully trusted)
  size?: 'sm' | 'md' | 'lg';
  showLabel?: boolean;
  showScore?: boolean;
  className?: string;
}

const getTrustLevel = (score: number): string => {
  if (score >= 80) return 'trust-high';
  if (score >= 50) return 'trust-medium';
  return 'trust-low';
};

const getTrustColorClass = (level: string): string => {
  switch (level) {
    case 'trust-high': return 'text-[var(--trust-high)]';
    case 'trust-medium': return 'text-[var(--trust-medium)]';
    case 'trust-low': return 'text-[var(--trust-low)]';
    default: return 'text-muted-foreground';
  }
};

const getTrustBgColorClass = (level: string): string => {
  switch (level) {
    case 'trust-high': return 'bg-[var(--trust-high)]';
    case 'trust-medium': return 'bg-[var(--trust-medium)]';
    case 'trust-low': return 'bg-[var(--trust-low)]';
    default: return 'bg-muted';
  }
};

export const TrustMeter = ({
  score,
  size = 'md',
  showLabel = true,
  showScore = true,
  className
}: TrustMeterProps) => {
  const level = getTrustLevel(score);
  const colorClass = getTrustColorClass(level);
  
  const sizeMap = {
    sm: 'h-[6px]',
    md: 'h-[8px]',
    lg: 'h-[12px]'
  };

  return (
    <div className={cn("w-full flex flex-col gap-1.5", className)}>
      <div className="flex justify-between items-end mb-1">
        {showLabel && (
          <span className={cn("uppercase tracking-wider text-xs font-semibold", colorClass)}>
            {level.replace('-', ' ')}
          </span>
        )}
        {showScore && (
          <span className={cn("font-bold text-sm", colorClass)}>
            {Math.round(score)}/100
          </span>
        )}
      </div>

      <div className={cn("w-full bg-muted/30 rounded-full overflow-hidden relative", sizeMap[size])}>
        {/* Background gradient from red to green */}
        <div className="absolute inset-0 bg-gradient-to-r from-red-500 via-yellow-500 to-emerald-500 opacity-20" />
        
        {/* Active fill */}
        <motion.div 
          className="absolute inset-y-0 left-0 bg-gradient-to-r from-red-500 via-yellow-500 to-emerald-500"
          initial={{ width: 0 }}
          animate={{ width: `${score}%` }}
          transition={{ duration: 1, ease: "easeOut" }}
        />
        
        {/* Indicator */}
        <motion.div 
          className="absolute top-0 bottom-0 w-1 bg-white shadow-sm shadow-black/20"
          initial={{ left: 0 }}
          animate={{ left: `calc(${score}% - 2px)` }}
          transition={{ duration: 1, ease: "easeOut" }}
        />
      </div>
    </div>
  );
};

export default TrustMeter;
