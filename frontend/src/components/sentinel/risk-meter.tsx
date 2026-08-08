'use client';

import React from 'react';
import { cn } from '@/lib/utils';
import { RiskLevel } from '@/types/sentinel';

export interface RiskMeterProps {
  score: number; // 0-100 (0=safe, 100=critical)
  size?: 'sm' | 'md' | 'lg';
  showLabel?: boolean;
  showScore?: boolean;
  className?: string;
}

const getRiskLevel = (score: number): RiskLevel => {
  if (score <= 20) return 'trusted';
  if (score <= 40) return 'moderate';
  if (score <= 60) return 'suspicious';
  if (score <= 80) return 'high';
  return 'critical';
};

const getRiskColorClass = (level: RiskLevel): string => {
  switch (level) {
    case 'trusted': return 'text-[var(--risk-trusted)]';
    case 'moderate': return 'text-[var(--risk-moderate)]';
    case 'suspicious': return 'text-[var(--risk-suspicious)]';
    case 'high': return 'text-[var(--risk-high)]';
    case 'critical': return 'text-[var(--risk-critical)]';
    default: return 'text-muted-foreground';
  }
};

const getRiskHexColor = (level: RiskLevel): string => {
  // Fallbacks if CSS vars aren't directly usable in SVG stroke
  switch (level) {
    case 'trusted': return '#10b981'; // green-500
    case 'moderate': return '#3b82f6'; // blue-500
    case 'suspicious': return '#f59e0b'; // amber-500
    case 'high': return '#f97316'; // orange-500
    case 'critical': return '#ef4444'; // red-500
    default: return '#64748b';
  }
};

export const RiskMeter = ({
  score,
  size = 'md',
  showLabel = true,
  showScore = true,
  className
}: RiskMeterProps) => {
  const level = getRiskLevel(score);
  const colorClass = getRiskColorClass(level);
  const colorHex = getRiskHexColor(level);

  const sizeMap = {
    sm: { width: 120, height: 60, strokeWidth: 8, cx: 60, cy: 55, r: 45, fontSize: 'text-2xl' },
    md: { width: 160, height: 80, strokeWidth: 12, cx: 80, cy: 75, r: 60, fontSize: 'text-3xl' },
    lg: { width: 200, height: 100, strokeWidth: 16, cx: 100, cy: 90, r: 75, fontSize: 'text-4xl' },
  };

  const s = sizeMap[size];
  const arcLength = Math.PI * s.r;
  const strokeDashoffset = arcLength - (score / 100) * arcLength;
  const rotation = (score / 100) * 180 - 90;

  return (
    <div className={cn("flex flex-col items-center justify-center font-sans", className)}>
      <div className="relative" style={{ width: s.width, height: s.height }}>
        <svg
          width={s.width}
          height={s.height + 10} // Padding for needle
          viewBox={`0 0 ${s.width} ${s.height + 10}`}
          className="overflow-visible"
        >
          {/* Background Arc */}
          <path
            d={`M ${s.cx - s.r} ${s.cy} A ${s.r} ${s.r} 0 0 1 ${s.cx + s.r} ${s.cy}`}
            fill="none"
            stroke="currentColor"
            strokeWidth={s.strokeWidth}
            className="text-muted/20"
            strokeLinecap="round"
          />
          
          {/* Gradient Def (optional, using simple stroke here) */}
          <defs>
            <linearGradient id="risk-grad" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#10b981" />
              <stop offset="50%" stopColor="#f59e0b" />
              <stop offset="100%" stopColor="#ef4444" />
            </linearGradient>
          </defs>

          {/* Active Arc */}
          <path
            d={`M ${s.cx - s.r} ${s.cy} A ${s.r} ${s.r} 0 0 1 ${s.cx + s.r} ${s.cy}`}
            fill="none"
            stroke="url(#risk-grad)"
            strokeWidth={s.strokeWidth}
            strokeLinecap="round"
            strokeDasharray={arcLength}
            strokeDashoffset={strokeDashoffset}
            className="transition-all duration-1000 ease-out"
          />

          {/* Needle */}
          <g
            transform={`translate(${s.cx}, ${s.cy}) rotate(${rotation})`}
            className="transition-transform duration-1000 ease-out drop-shadow-md"
          >
            <path d="M -4 0 L 0 -45 L 4 0 Z" fill="currentColor" className="text-foreground" />
            <circle cx="0" cy="0" r="6" fill="currentColor" className="text-foreground" />
            <circle cx="0" cy="0" r="2" fill="var(--background)" />
          </g>
        </svg>

        {showScore && (
          <div className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-full text-center mt-2">
            <span className={cn("font-bold tracking-tighter text-foreground", s.fontSize, colorClass)}>
              {Math.round(score)}
            </span>
          </div>
        )}
      </div>
      
      {(showScore || showLabel) && <div className="h-6" />} {/* Spacer */}

      {showLabel && (
        <div className="mt-2 text-center">
          <span className={cn("uppercase tracking-widest text-xs font-semibold", colorClass)}>
            {level} Risk
          </span>
        </div>
      )}
    </div>
  );
};

export default RiskMeter;
