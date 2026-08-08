'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';

export interface TrustIndicatorProps extends React.HTMLAttributes<HTMLDivElement> {
  score: number;
  size?: 'sm' | 'md' | 'lg';
  showLabel?: boolean;
}

const sizeMap = {
  sm: { width: 48, strokeWidth: 4, textClass: 'text-sm' },
  md: { width: 72, strokeWidth: 6, textClass: 'text-xl' },
  lg: { width: 96, strokeWidth: 8, textClass: 'text-3xl' },
};

export const TrustIndicator = React.forwardRef<HTMLDivElement, TrustIndicatorProps>(
  ({ score, size = 'md', showLabel = true, className, ...props }, ref) => {
    const { width, strokeWidth, textClass } = sizeMap[size];
    const radius = (width - strokeWidth) / 2;
    const circumference = radius * 2 * Math.PI;
    const strokeDashoffset = circumference - (score / 100) * circumference;

    const getColor = (s: number) => {
      if (s >= 80) return 'text-trust-high';
      if (s >= 50) return 'text-trust-medium';
      return 'text-trust-low';
    };

    const colorClass = getColor(score);

    return (
      <div ref={ref} className={cn('relative flex flex-col items-center justify-center', className)} {...props}>
        <div className="relative flex items-center justify-center" style={{ width, height: width }}>
          {/* Background Circle */}
          <svg className="absolute w-full h-full transform -rotate-90">
            <circle
              cx={width / 2}
              cy={width / 2}
              r={radius}
              className="stroke-muted fill-transparent"
              strokeWidth={strokeWidth}
            />
            {/* Progress Circle */}
            <motion.circle
              cx={width / 2}
              cy={width / 2}
              r={radius}
              className={cn("fill-transparent transition-colors duration-500", colorClass)}
              stroke="currentColor"
              strokeWidth={strokeWidth}
              strokeDasharray={circumference}
              initial={{ strokeDashoffset: circumference }}
              animate={{ strokeDashoffset }}
              transition={{ duration: 1, ease: "easeOut" }}
              strokeLinecap="round"
            />
          </svg>
          <span className={cn('font-mono font-bold absolute', colorClass, textClass)}>
            {Math.round(score)}
          </span>
        </div>
        {showLabel && <span className="mt-2 text-xs font-medium text-muted-foreground uppercase tracking-wider">Trust Score</span>}
      </div>
    );
  }
);
TrustIndicator.displayName = 'TrustIndicator';
