'use client';

import React from 'react';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';

interface ChartFiltersProps {
  periods?: { label: string; value: string }[];
  activePeriod?: string;
  onPeriodChange?: (value: string) => void;
  extraFilters?: React.ReactNode;
  className?: string;
}

const defaultPeriods = [
  { label: '7D', value: '7d' },
  { label: '30D', value: '30d' },
  { label: '90D', value: '90d' },
  { label: '1Y', value: '1y' },
  { label: 'All', value: 'all' },
];

export function ChartFilters({
  periods = defaultPeriods,
  activePeriod = '30d',
  onPeriodChange,
  extraFilters,
  className
}: ChartFiltersProps) {
  return (
    <div className={cn("flex flex-wrap items-center justify-between gap-4", className)}>
      <div className="flex items-center p-1 bg-muted/50 rounded-lg">
        {periods.map((period) => {
          const isActive = activePeriod === period.value;
          return (
            <button
              key={period.value}
              onClick={() => onPeriodChange?.(period.value)}
              className={cn(
                "px-3 py-1.5 text-xs font-medium rounded-md transition-colors",
                isActive 
                  ? "bg-background text-foreground shadow-sm" 
                  : "text-muted-foreground hover:text-foreground hover:bg-background/50"
              )}
            >
              {period.label}
            </button>
          );
        })}
      </div>
      
      {extraFilters && (
        <div className="flex items-center gap-2">
          {extraFilters}
        </div>
      )}
    </div>
  );
}
