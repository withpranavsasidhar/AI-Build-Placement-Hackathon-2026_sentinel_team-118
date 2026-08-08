'use client';

import React from 'react';
import { cn } from '@/lib/utils';
import { motion } from 'framer-motion';

export interface ConfidenceMeterProps {
  score: number; // 0-100
  label?: string;
  size?: 'sm' | 'md' | 'lg';
  showPercentage?: boolean;
  variant?: 'bar' | 'ring';
  className?: string;
}

const getConfidenceColor = (score: number) => {
  if (score >= 90) return 'text-emerald-500 bg-emerald-500 stroke-emerald-500';
  if (score >= 70) return 'text-blue-500 bg-blue-500 stroke-blue-500';
  if (score >= 50) return 'text-yellow-500 bg-yellow-500 stroke-yellow-500';
  return 'text-red-500 bg-red-500 stroke-red-500';
};

const getConfidenceStrokeColor = (score: number) => {
  if (score >= 90) return '#10b981';
  if (score >= 70) return '#3b82f6';
  if (score >= 50) return '#eab308';
  return '#ef4444';
};

const getConfidenceTextColor = (score: number) => {
  if (score >= 90) return 'text-emerald-500';
  if (score >= 70) return 'text-blue-500';
  if (score >= 50) return 'text-yellow-500';
  return 'text-red-500';
};

export const ConfidenceMeter = ({
  score,
  label,
  size = 'md',
  showPercentage = true,
  variant = 'bar',
  className
}: ConfidenceMeterProps) => {
  const colorClass = getConfidenceColor(score);
  const textColorClass = getConfidenceTextColor(score);
  const strokeColor = getConfidenceStrokeColor(score);

  if (variant === 'ring') {
    const sizeMap = {
      sm: { w: 32, h: 32, stroke: 3, text: 'text-[10px]' },
      md: { w: 48, h: 48, stroke: 4, text: 'text-xs' },
      lg: { w: 64, h: 64, stroke: 6, text: 'text-sm' },
    };
    const s = sizeMap[size];
    const r = (s.w - s.stroke * 2) / 2;
    const cx = s.w / 2;
    const cy = s.h / 2;
    const arc = 2 * Math.PI * r;
    const offset = arc - (score / 100) * arc;

    return (
      <div className={cn("flex flex-col items-center gap-1", className)}>
        <div className="relative flex items-center justify-center" style={{ width: s.w, height: s.h }}>
          <svg width={s.w} height={s.h} className="transform -rotate-90">
            <circle
              cx={cx} cy={cy} r={r}
              fill="transparent"
              stroke="currentColor"
              strokeWidth={s.stroke}
              className="text-muted/20"
            />
            <motion.circle
              cx={cx} cy={cy} r={r}
              fill="transparent"
              stroke={strokeColor}
              strokeWidth={s.stroke}
              strokeDasharray={arc}
              strokeDashoffset={arc}
              strokeLinecap="round"
              animate={{ strokeDashoffset: offset }}
              transition={{ duration: 1, ease: "easeOut" }}
            />
          </svg>
          {showPercentage && (
            <div className={cn("absolute font-bold text-foreground", s.text)}>
              {Math.round(score)}%
            </div>
          )}
        </div>
        {label && <span className="text-xs text-muted-foreground font-medium">{label}</span>}
      </div>
    );
  }

  // Bar variant
  const barSizeMap = {
    sm: 'h-[4px]',
    md: 'h-[6px]',
    lg: 'h-[8px]',
  };

  return (
    <div className={cn("flex flex-col gap-1 w-full", className)}>
      {(label || showPercentage) && (
        <div className="flex justify-between items-center">
          {label && <span className="text-xs font-medium text-muted-foreground">{label}</span>}
          {showPercentage && <span className={cn("text-xs font-bold", textColorClass)}>{Math.round(score)}%</span>}
        </div>
      )}
      <div className={cn("w-full bg-muted/30 rounded-full overflow-hidden", barSizeMap[size])}>
        <motion.div
          className={cn("h-full rounded-full bg-current", colorClass.split(' ')[1])} // using the bg class
          initial={{ width: 0 }}
          animate={{ width: `${score}%` }}
          transition={{ duration: 1, ease: "easeOut" }}
        />
      </div>
    </div>
  );
};

export default ConfidenceMeter;
