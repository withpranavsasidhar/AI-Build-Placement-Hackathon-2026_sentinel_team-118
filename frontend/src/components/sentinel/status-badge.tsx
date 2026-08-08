'use client';

import React from 'react';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '@/lib/utils';
import type { InvestigationStatus, EvidenceStatus } from '@/types/sentinel';

const statusBadgeVariants = cva(
  'inline-flex items-center justify-center gap-1.5 rounded-full font-medium transition-colors',
  {
    variants: {
      variant: {
        default: 'border-transparent',
        outline: 'bg-transparent border',
        subtle: 'border-transparent',
      },
      size: {
        sm: 'px-2 py-0.5 text-xs',
        md: 'px-2.5 py-1 text-sm',
      },
    },
    defaultVariants: {
      variant: 'default',
      size: 'md',
    },
  }
);

export interface StatusBadgeProps extends React.HTMLAttributes<HTMLDivElement>, VariantProps<typeof statusBadgeVariants> {
  status: InvestigationStatus | EvidenceStatus;
}

const getStatusStyles = (status: string, variant: string) => {
  const normalized = status.toUpperCase();
  
  if (['OPEN', 'PENDING'].includes(normalized)) {
    if (variant === 'default') return 'bg-status-open text-status-open-foreground';
    if (variant === 'outline') return 'border-status-open text-status-open';
    return 'bg-status-open/10 text-status-open';
  }
  if (['IN_PROGRESS', 'VERIFIED'].includes(normalized)) {
    if (variant === 'default') return 'bg-status-in-progress text-status-in-progress-foreground';
    if (variant === 'outline') return 'border-status-in-progress text-status-in-progress';
    return 'bg-status-in-progress/10 text-status-in-progress';
  }
  if (['RESOLVED', 'CLOSED'].includes(normalized)) {
    if (variant === 'default') return 'bg-status-resolved text-status-resolved-foreground';
    if (variant === 'outline') return 'border-status-resolved text-status-resolved';
    return 'bg-status-resolved/10 text-status-resolved';
  }
  if (['ESCALATED', 'DISPUTED'].includes(normalized)) {
    if (variant === 'default') return 'bg-status-escalated text-status-escalated-foreground';
    if (variant === 'outline') return 'border-status-escalated text-status-escalated';
    return 'bg-status-escalated/10 text-status-escalated';
  }
  
  // Default fallback
  if (variant === 'default') return 'bg-muted text-muted-foreground';
  if (variant === 'outline') return 'border-muted text-muted-foreground';
  return 'bg-muted/10 text-muted-foreground';
};

export const StatusBadge = React.forwardRef<HTMLDivElement, StatusBadgeProps>(
  ({ status, variant = 'default', size, className, ...props }, ref) => {
    const formattedStatus = status.replace(/_/g, ' ').toLowerCase().replace(/\b\w/g, c => c.toUpperCase());
    const styles = getStatusStyles(status, variant || 'default');
    
    // Dot color based on status text color for subtle/outline, or inverse for default
    const isDefault = variant === 'default';
    const dotColorClass = isDefault ? 'bg-current' : styles.split(' ').find(c => c.startsWith('text-'))?.replace('text-', 'bg-');

    return (
      <div
        ref={ref}
        className={cn(statusBadgeVariants({ variant, size }), styles, className)}
        {...props}
      >
        <span className={cn("h-1.5 w-1.5 rounded-full shrink-0", dotColorClass || 'bg-current')} />
        {formattedStatus}
      </div>
    );
  }
);
StatusBadge.displayName = 'StatusBadge';
