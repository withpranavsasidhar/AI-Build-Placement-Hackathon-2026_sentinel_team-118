'use client';

import React from 'react';
import { cn } from '@/lib/utils';
import { ArrowUpRight, ArrowDownRight, Minus } from 'lucide-react';

export interface MetricsCardProps {
  title: string;
  value: string | number;
  change?: number;
  trend?: 'up' | 'down' | 'neutral';
  icon?: React.ReactNode;
  description?: string;
  className?: string;
}

export function MetricsCard({
  title,
  value,
  change,
  trend = 'neutral',
  icon,
  description,
  className,
}: MetricsCardProps) {
  const renderTrendIcon = () => {
    if (trend === 'up') return <ArrowUpRight className="w-4 h-4 text-success" />;
    if (trend === 'down') return <ArrowDownRight className="w-4 h-4 text-destructive" />;
    return <Minus className="w-4 h-4 text-muted-foreground" />;
  };

  const trendColor = trend === 'up' ? 'text-success' : trend === 'down' ? 'text-destructive' : 'text-muted-foreground';

  return (
    <div
      className={cn(
        "sentinel-card p-6 flex flex-col gap-4 relative overflow-hidden",
        "bg-card border rounded-xl",
        className
      )}
    >
      <div className="flex justify-between items-start">
        <h3 className="text-overline">{title}</h3>
        {icon && (
          <div className="p-2 bg-muted/50 rounded-full text-muted-foreground">
            {icon}
          </div>
        )}
      </div>

      <div className="flex flex-col gap-1">
        <div className="text-metric text-foreground">
          {value}
        </div>

        {(change !== undefined || description) && (
          <div className="flex items-center gap-2 mt-1">
            {change !== undefined && (
              <div className={cn("flex items-center text-sm font-medium gap-0.5", trendColor)}>
                {renderTrendIcon()}
                <span>{Math.abs(change)}%</span>
              </div>
            )}
            {description && (
              <span className="text-caption">{description}</span>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
