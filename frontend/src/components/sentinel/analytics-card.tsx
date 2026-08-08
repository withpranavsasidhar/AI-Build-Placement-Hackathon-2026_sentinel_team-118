'use client';

import React from 'react';
import { cn } from '@/lib/utils';
import { ArrowUpRight, ArrowDownRight, Minus } from 'lucide-react';

export interface AnalyticsCardProps {
  title: string;
  value: string | number;
  change?: number;
  trend?: 'up' | 'down' | 'neutral';
  chart?: React.ReactNode;
  period?: string;
  className?: string;
}

export function AnalyticsCard({
  title,
  value,
  change,
  trend,
  chart,
  period,
  className,
}: AnalyticsCardProps) {
  return (
    <div className={cn("sentinel-card-elevated p-6 flex flex-col gap-4", className)}>
      <div className="flex justify-between items-center">
        <h3 className="text-overline text-muted-foreground">{title}</h3>
        {period && (
          <span className="text-xs bg-surface-elevated px-2 py-1 rounded-md text-muted-foreground border border-border/50">
            {period}
          </span>
        )}
      </div>
      
      <div className="flex items-end gap-3">
        <div className="text-metric font-semibold text-foreground tracking-tight">{value}</div>
        
        {(change !== undefined || trend) && (
          <div className={cn(
            "flex items-center text-sm font-medium mb-1.5",
            trend === 'up' ? "text-success" : 
            trend === 'down' ? "text-destructive" : 
            "text-muted-foreground"
          )}>
            {trend === 'up' && <ArrowUpRight className="w-4 h-4 mr-1" />}
            {trend === 'down' && <ArrowDownRight className="w-4 h-4 mr-1" />}
            {trend === 'neutral' && <Minus className="w-4 h-4 mr-1" />}
            {change !== undefined && <span>{Math.abs(change)}%</span>}
          </div>
        )}
      </div>

      {chart && (
        <div className="mt-2 h-16 w-full">
          {chart}
        </div>
      )}
    </div>
  );
}
