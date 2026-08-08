'use client';

import React from 'react';
import { cn } from '@/lib/utils';
import { ArrowUpRight, ArrowDownRight, Minus, CheckCircle, AlertTriangle, Info } from 'lucide-react';

export interface TrustCardProps {
  entityName: string;
  entityType: string;
  trustScore: number;
  recommendation: string;
  signals: { label: string; value: number; trend: 'up' | 'down' | 'neutral' }[];
  onClick?: () => void;
  className?: string;
}

export function TrustCard({
  entityName,
  entityType,
  trustScore,
  recommendation,
  signals,
  onClick,
  className,
}: TrustCardProps) {
  
  const getScoreColor = (score: number) => {
    if (score >= 80) return "text-trust-high";
    if (score >= 60) return "text-trust-medium";
    return "text-trust-low";
  };
  
  const getRecommendationBadge = (rec: string) => {
    const r = rec.toLowerCase();
    if (r.includes('approve') || r.includes('trust')) 
      return "bg-trust-high/10 text-trust-high border-trust-high/20";
    if (r.includes('monitor') || r.includes('review')) 
      return "bg-trust-medium/10 text-trust-medium border-trust-medium/20";
    return "bg-trust-low/10 text-trust-low border-trust-low/20";
  };

  return (
    <div 
      className={cn(
        "sentinel-card-elevated p-6 flex flex-col gap-5 transition-all duration-300",
        onClick && "cursor-pointer hover:-translate-y-1 hover:shadow-xl",
        className
      )}
      onClick={onClick}
    >
      <div className="flex justify-between items-start">
        <div>
          <h3 className="text-xl font-semibold text-foreground tracking-tight">{entityName}</h3>
          <span className="text-sm text-muted-foreground">{entityType}</span>
        </div>
        
        <div className={cn(
          "px-2.5 py-1 rounded-md text-xs font-medium border flex items-center gap-1.5",
          getRecommendationBadge(recommendation)
        )}>
          {recommendation.toLowerCase().includes('approve') && <CheckCircle className="w-3.5 h-3.5" />}
          {recommendation.toLowerCase().includes('monitor') && <Info className="w-3.5 h-3.5" />}
          {recommendation.toLowerCase().includes('reject') && <AlertTriangle className="w-3.5 h-3.5" />}
          {recommendation}
        </div>
      </div>

      <div className="flex items-center gap-4 py-2">
        <div className="flex flex-col flex-1">
          <span className="text-xs text-muted-foreground uppercase tracking-widest font-semibold mb-1">Trust Score</span>
          <div className="flex items-end gap-2">
            <span className={cn("text-4xl font-bold tracking-tighter leading-none", getScoreColor(trustScore))}>
              {trustScore}
            </span>
            <span className="text-muted-foreground pb-1">/100</span>
          </div>
          <div className="w-full h-1.5 bg-surface-elevated rounded-full mt-2 overflow-hidden">
            <div 
              className={cn("h-full rounded-full", getScoreColor(trustScore).replace('text-', 'bg-'))} 
              style={{ width: `${trustScore}%` }}
            />
          </div>
        </div>
      </div>

      <div className="space-y-2.5 mt-2">
        {signals.map((signal, idx) => (
          <div key={idx} className="flex justify-between items-center text-sm">
            <span className="text-foreground/80">{signal.label}</span>
            <div className="flex items-center gap-2">
              <span className="font-medium">{signal.value}</span>
              <div className={cn(
                "flex items-center justify-center w-5 h-5 rounded-full bg-surface-elevated",
                signal.trend === 'up' ? "text-success" : 
                signal.trend === 'down' ? "text-destructive" : 
                "text-muted-foreground"
              )}>
                {signal.trend === 'up' && <ArrowUpRight className="w-3 h-3" />}
                {signal.trend === 'down' && <ArrowDownRight className="w-3 h-3" />}
                {signal.trend === 'neutral' && <Minus className="w-3 h-3" />}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
