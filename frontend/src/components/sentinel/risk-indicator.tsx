'use client';

import React from 'react';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '@/lib/utils';
import type { RiskLevel } from '@/types/sentinel';
import { ShieldAlert, Shield, ShieldCheck, ShieldOff } from 'lucide-react';

const riskIndicatorVariants = cva(
  'inline-flex items-center gap-2 font-medium rounded-full',
  {
    variants: {
      size: {
        sm: 'text-xs',
        md: 'text-sm',
        lg: 'text-base',
      },
    },
    defaultVariants: {
      size: 'md',
    },
  }
);

export interface RiskIndicatorProps extends VariantProps<typeof riskIndicatorVariants> {
  level: RiskLevel;
  showLabel?: boolean;
  showIcon?: boolean;
  animated?: boolean;
  className?: string;
}

const getRiskColor = (level: RiskLevel) => {
  switch (level) {
    case 'critical': return 'bg-risk-critical text-risk-critical';
    case 'high': return 'bg-risk-high text-risk-high';
    case 'suspicious': return 'bg-risk-suspicious text-risk-suspicious';
    case 'moderate': return 'bg-risk-moderate text-risk-moderate';
    case 'trusted': return 'bg-risk-trusted text-risk-trusted';
    default: return 'bg-muted text-muted-foreground';
  }
};

const getRiskLabel = (level: RiskLevel) => {
  return level.charAt(0).toUpperCase() + level.slice(1);
};

const getRiskIcon = (level: RiskLevel, className: string) => {
  switch (level) {
    case 'critical':
    case 'high': return <ShieldAlert className={className} />;
    case 'suspicious':
    case 'moderate': return <Shield className={className} />;
    case 'trusted': return <ShieldCheck className={className} />;
    default: return <ShieldOff className={className} />;
  }
};

export function RiskIndicator({
  level,
  size,
  showLabel = true,
  showIcon = false,
  animated = true,
  className,
}: RiskIndicatorProps) {
  const isHighRisk = level === 'critical' || level === 'high';
  const colorClass = getRiskColor(level);
  const bgColorClass = colorClass.split(' ')[0];
  const textColorClass = colorClass.split(' ')[1];

  return (
    <div
      className={cn(riskIndicatorVariants({ size }), className)}
      role="status"
      aria-label={`Risk level: ${getRiskLabel(level)}`}
    >
      {showIcon ? (
        getRiskIcon(level, cn("shrink-0", textColorClass, size === 'sm' ? 'w-4 h-4' : size === 'md' ? 'w-5 h-5' : 'w-6 h-6'))
      ) : (
        <span className="relative flex h-2.5 w-2.5 shrink-0">
          {isHighRisk && animated && (
            <span className={cn("animate-ping absolute inline-flex h-full w-full rounded-full opacity-75", bgColorClass)} />
          )}
          <span className={cn("relative inline-flex rounded-full h-2.5 w-2.5", bgColorClass)} />
        </span>
      )}
      {showLabel && <span className={textColorClass}>{getRiskLabel(level)}</span>}
    </div>
  );
}
