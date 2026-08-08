'use client';

import React from 'react';
import { cn } from '@/lib/utils';
import type { EvidenceItem } from '@/types/sentinel';
import { FileText, Link, Shield, Clock } from 'lucide-react';
import { StatusBadge } from './status-badge';

export interface EvidenceCardProps extends React.HTMLAttributes<HTMLDivElement> {
  evidence: EvidenceItem;
  onClick?: () => void;
}

const getSourceIcon = (source: string) => {
  switch (source.toLowerCase()) {
    case 'document': return <FileText className="w-4 h-4" />;
    case 'url': return <Link className="w-4 h-4" />;
    case 'security': return <Shield className="w-4 h-4" />;
    default: return <FileText className="w-4 h-4" />;
  }
};

export const EvidenceCard = React.forwardRef<HTMLDivElement, EvidenceCardProps>(
  ({ evidence, onClick, className, ...props }, ref) => {
    
    const confidenceColor = evidence.confidence >= 80 ? 'bg-trust-high' : evidence.confidence >= 50 ? 'bg-trust-medium' : 'bg-trust-low';

    return (
      <div
        ref={ref}
        onClick={onClick}
        className={cn(
          "sentinel-card p-4 rounded-xl border bg-surface/50 backdrop-blur-sm transition-all duration-200 flex flex-col gap-3",
          onClick && "cursor-pointer hover:scale-[1.01] hover:shadow-md hover:border-primary/30",
          className
        )}
        {...props}
      >
        <div className="flex items-center justify-between gap-4">
          <div className="flex items-center gap-2 text-foreground flex-1 min-w-0">
            <span className="p-1.5 rounded-md bg-muted/50 text-muted-foreground shrink-0">
              {getSourceIcon(evidence.sourceModule)}
            </span>
            <span className="font-medium text-sm truncate">{evidence.title}</span>
          </div>
          <div className="flex items-center gap-1.5 text-xs text-muted-foreground shrink-0">
            <Clock className="w-3.5 h-3.5" />
            <span>{new Date(evidence.timestamp).toLocaleDateString()}</span>
          </div>
        </div>

        {evidence.description && (
          <p className="text-sm text-muted-foreground line-clamp-2">
            {evidence.description}
          </p>
        )}

        <div className="flex items-center justify-between mt-1 gap-4">
          <div className="flex flex-col gap-1 flex-1">
            <div className="flex justify-between text-xs text-muted-foreground mb-0.5">
              <span>Confidence</span>
              <span>{evidence.confidence}%</span>
            </div>
            <div className="h-1.5 w-full bg-muted rounded-full overflow-hidden">
              <div 
                className={cn("h-full rounded-full transition-all duration-500", confidenceColor)} 
                style={{ width: `${evidence.confidence}%` }}
              />
            </div>
          </div>
          <div className="shrink-0">
            <StatusBadge status={evidence.status} variant="subtle" size="sm" />
          </div>
        </div>
      </div>
    );
  }
);
EvidenceCard.displayName = 'EvidenceCard';
