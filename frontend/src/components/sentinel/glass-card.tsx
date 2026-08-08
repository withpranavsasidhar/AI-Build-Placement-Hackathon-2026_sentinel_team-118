'use client';

import React from 'react';
import { cn } from '@/lib/utils';

export interface GlassCardProps {
  children: React.ReactNode;
  className?: string;
  hover?: boolean;
  glow?: boolean;
}

export function GlassCard({
  children,
  className,
  hover = false,
  glow = false,
}: GlassCardProps) {
  return (
    <div className={cn(
      "sentinel-card-glass p-6",
      hover && "hover:-translate-y-1 hover:shadow-xl transition-all duration-300",
      glow && "glow",
      className
    )}>
      {children}
    </div>
  );
}
