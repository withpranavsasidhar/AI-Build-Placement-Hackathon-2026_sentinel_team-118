'use client';

import React from 'react';
import { cn } from '@/lib/utils';
import { Sparkles, Check, AlertTriangle, XCircle, Info, Lock } from 'lucide-react';

export interface RecommendationCardProps {
  action: 'approve' | 'monitor' | 'hold' | 'escalate' | 'reject';
  confidence: number;
  reasoning: string;
  evidence: string[];
  source: string;
  timestamp?: string;
  className?: string;
}

export function RecommendationCard({
  action,
  confidence,
  reasoning,
  evidence,
  source,
  timestamp,
  className,
}: RecommendationCardProps) {
  
  const getActionConfig = (act: string) => {
    switch (act) {
      case 'approve':
        return { color: 'text-success', bg: 'bg-success/10', border: 'border-success/20', icon: <Check className="w-4 h-4" /> };
      case 'reject':
        return { color: 'text-destructive', bg: 'bg-destructive/10', border: 'border-destructive/20', icon: <XCircle className="w-4 h-4" /> };
      case 'escalate':
        return { color: 'text-risk-critical', bg: 'bg-risk-critical/10', border: 'border-risk-critical/20', icon: <AlertTriangle className="w-4 h-4" /> };
      case 'hold':
        return { color: 'text-warning', bg: 'bg-warning/10', border: 'border-warning/20', icon: <Lock className="w-4 h-4" /> };
      case 'monitor':
      default:
        return { color: 'text-info', bg: 'bg-info/10', border: 'border-info/20', icon: <Info className="w-4 h-4" /> };
    }
  };

  const config = getActionConfig(action);

  return (
    <div className={cn(
      "sentinel-card-elevated p-6 relative overflow-hidden border-border/60 hover:border-primary/40 transition-colors shadow-lg shadow-primary/5",
      className
    )}>
      {/* Background gradient hint */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 rounded-full blur-3xl -mr-32 -mt-32 pointer-events-none" />
      
      <div className="flex justify-between items-start mb-5 relative z-10">
        <div className="flex items-center gap-2">
          <div className="bg-primary/10 p-1.5 rounded-md text-primary">
            <Sparkles className="w-4 h-4" />
          </div>
          <span className="text-sm font-semibold text-primary tracking-wide">AI Recommendation</span>
        </div>
        
        <div className="flex items-center gap-3">
          <div className="flex flex-col items-end">
            <span className="text-[10px] text-muted-foreground uppercase font-semibold">Confidence</span>
            <span className="text-sm font-bold">{confidence}%</span>
          </div>
          <div className={cn(
            "flex items-center gap-1.5 px-3 py-1.5 rounded-md border font-medium text-sm capitalize shadow-sm",
            config.bg, config.color, config.border
          )}>
            {config.icon}
            {action}
          </div>
        </div>
      </div>

      <div className="relative z-10 space-y-4">
        <div>
          <h4 className="text-xs font-semibold text-muted-foreground uppercase mb-2">Reasoning</h4>
          <p className="text-sm text-foreground/90 leading-relaxed bg-surface/50 p-3 rounded-md border border-border/40">
            {reasoning}
          </p>
        </div>

        <div>
          <h4 className="text-xs font-semibold text-muted-foreground uppercase mb-2">Supporting Evidence</h4>
          <ul className="space-y-2">
            {evidence.map((ev, idx) => (
              <li key={idx} className="flex items-start gap-2 text-sm text-foreground/80">
                <div className="w-1.5 h-1.5 rounded-full bg-primary/60 mt-1.5 shrink-0" />
                <span className="leading-snug">{ev}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="flex items-center justify-between mt-6 pt-4 border-t border-border/50 text-xs text-muted-foreground relative z-10">
        <span>Source: {source}</span>
        {timestamp && <span>{timestamp}</span>}
      </div>
    </div>
  );
}
