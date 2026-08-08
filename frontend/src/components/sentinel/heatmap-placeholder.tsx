'use client';

import React from 'react';
import { cn } from '@/lib/utils';

interface HeatmapPlaceholderProps {
  title?: string;
  description?: string;
  rows?: number;
  cols?: number;
  className?: string;
}

export function HeatmapPlaceholder({
  title,
  description,
  rows = 5,
  cols = 7,
  className
}: HeatmapPlaceholderProps) {
  
  // Helper to get color based on intensity (0-1)
  const getColor = (intensity: number) => {
    if (intensity < 0.2) return 'bg-green-500/20';
    if (intensity < 0.4) return 'bg-green-500/40';
    if (intensity < 0.6) return 'bg-yellow-500/40';
    if (intensity < 0.8) return 'bg-orange-500/60';
    return 'bg-red-500/60';
  };

  const getHoverColor = (intensity: number) => {
    if (intensity < 0.2) return 'hover:bg-green-500/40';
    if (intensity < 0.4) return 'hover:bg-green-500/60';
    if (intensity < 0.6) return 'hover:bg-yellow-500/60';
    if (intensity < 0.8) return 'hover:bg-orange-500/80';
    return 'hover:bg-red-500/80';
  };

  // Generate deterministic but pseudo-random data
  const gridData = Array.from({ length: rows }).map((_, r) => 
    Array.from({ length: cols }).map((_, c) => {
      // Create some patterns rather than pure random
      const val = Math.sin(r * 0.5) * Math.cos(c * 0.5) * 0.5 + 0.5;
      const noise = (Math.sin(r * 13.1 + c * 4.3) + 1) * 0.1;
      return Math.min(1, Math.max(0, val + noise));
    })
  );

  return (
    <div className={cn("flex flex-col space-y-4", className)}>
      {(title || description) && (
        <div className="space-y-1">
          {title && <h4 className="font-semibold">{title}</h4>}
          {description && <p className="text-sm text-muted-foreground">{description}</p>}
        </div>
      )}
      
      <div className="w-full overflow-x-auto pb-2">
        <div className="min-w-[400px]">
          {/* Col headers */}
          <div className="flex mb-1 ml-12">
            {Array.from({ length: cols }).map((_, c) => (
              <div key={`col-${c}`} className="flex-1 text-center text-xs text-muted-foreground">
                Col {c + 1}
              </div>
            ))}
          </div>
          
          {/* Grid body */}
          <div className="flex flex-col gap-1">
            {gridData.map((row, r) => (
              <div key={`row-${r}`} className="flex items-center">
                <div className="w-10 pr-2 text-right text-xs text-muted-foreground truncate">
                  R{r + 1}
                </div>
                <div className="flex-1 flex gap-1">
                  {row.map((val, c) => (
                    <div 
                      key={`cell-${r}-${c}`}
                      title={`Value: ${Math.round(val * 100)}%`}
                      className={cn(
                        "h-8 flex-1 rounded-sm cursor-pointer transition-colors border border-border/50",
                        getColor(val),
                        getHoverColor(val)
                      )}
                    />
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
