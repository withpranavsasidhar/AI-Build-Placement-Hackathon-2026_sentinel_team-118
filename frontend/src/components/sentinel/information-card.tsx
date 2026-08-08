'use client';

import React, { useState } from 'react';
import { cn } from '@/lib/utils';
import { ChevronDown, ChevronUp } from 'lucide-react';

export interface InformationCardProps {
  title: string;
  icon?: React.ReactNode;
  children: React.ReactNode;
  variant?: 'default' | 'info' | 'warning' | 'success' | 'danger';
  collapsible?: boolean;
  defaultExpanded?: boolean;
  className?: string;
}

export function InformationCard({
  title,
  icon,
  children,
  variant = 'default',
  collapsible = false,
  defaultExpanded = true,
  className,
}: InformationCardProps) {
  const [isExpanded, setIsExpanded] = useState(defaultExpanded);

  const variantStyles = {
    default: "border-l-border text-foreground",
    info: "border-l-info bg-info/5 text-info",
    warning: "border-l-warning bg-warning/5 text-warning",
    success: "border-l-success bg-success/5 text-success",
    danger: "border-l-destructive bg-destructive/5 text-destructive",
  };

  const headerColor = {
    default: "text-foreground",
    info: "text-info",
    warning: "text-warning",
    success: "text-success",
    danger: "text-destructive",
  };

  return (
    <div className={cn(
      "sentinel-card border-l-4 overflow-hidden", 
      variantStyles[variant],
      className
    )}>
      <div 
        className={cn(
          "flex items-center justify-between p-4",
          collapsible && "cursor-pointer hover:bg-foreground/5 transition-colors"
        )}
        onClick={() => collapsible && setIsExpanded(!isExpanded)}
      >
        <div className="flex items-center gap-3">
          {icon && (
            <div className={cn("flex items-center justify-center", headerColor[variant])}>
              {icon}
            </div>
          )}
          <h3 className={cn("text-sm font-semibold", headerColor[variant])}>
            {title}
          </h3>
        </div>
        
        {collapsible && (
          <button className="text-muted-foreground hover:text-foreground transition-colors">
            {isExpanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
          </button>
        )}
      </div>

      {(!collapsible || isExpanded) && (
        <div className="p-4 pt-0 text-sm text-foreground/80">
          {children}
        </div>
      )}
    </div>
  );
}
