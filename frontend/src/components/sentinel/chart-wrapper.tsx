'use client';

import * as React from 'react';
import { cn } from '@/lib/utils';
import { ResponsiveContainer } from 'recharts';

export interface ChartWrapperProps {
  children: React.ReactNode;
  title?: string;
  description?: string;
  height?: number;
  className?: string;
}

export function ChartWrapper({
  children,
  title,
  description,
  height = 300,
  className,
}: ChartWrapperProps) {
  return (
    <div className={cn('sentinel-card flex flex-col gap-4 p-6 bg-card border rounded-xl', className)}>
      {(title || description) && (
        <div className="flex flex-col gap-1.5">
          {title && <h3 className="text-lg font-semibold text-foreground">{title}</h3>}
          {description && <p className="text-sm text-muted-foreground">{description}</p>}
        </div>
      )}
      <div style={{ height }} className="w-full">
        <ResponsiveContainer width="100%" height="100%">
          {children as React.ReactElement}
        </ResponsiveContainer>
      </div>
    </div>
  );
}
