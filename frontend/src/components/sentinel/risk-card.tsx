'use client';

import React from 'react';
import { cn } from '@/lib/utils';
import { RiskLevel } from '@/types/sentinel';
import { Clock } from 'lucide-react';

export interface RiskCardProps {
  title: string;
  entityType: string;
  riskLevel: RiskLevel;
  score: number;
  factors: { label: string; severity: RiskLevel }[];
  lastUpdated?: string;
  onClick?: () => void;
  className?: string;
}

const riskColors: Record<string, string> = {
  critical: "bg-risk-critical border-risk-critical/30 text-risk-critical",
  high: "bg-risk-high border-risk-high/30 text-risk-high",
  suspicious: "bg-risk-suspicious border-risk-suspicious/30 text-risk-suspicious",
  moderate: "bg-risk-moderate border-risk-moderate/30 text-risk-moderate",
  low: "bg-risk-trusted border-risk-trusted/30 text-risk-trusted",
  trusted: "bg-risk-trusted border-risk-trusted/30 text-risk-trusted",
};

const borderLeftColors: Record<string, string> = {
  critical: "border-l-risk-critical",
  high: "border-l-risk-high",
  suspicious: "border-l-risk-suspicious",
  moderate: "border-l-risk-moderate",
  low: "border-l-risk-trusted",
  trusted: "border-l-risk-trusted",
};

export function RiskCard({
  title,
  entityType,
  riskLevel,
  score,
  factors,
  lastUpdated,
  onClick,
  className,
}: RiskCardProps) {
  const normalizedRiskLevel = (riskLevel?.toLowerCase() || 'trusted');
  const leftBorder = borderLeftColors[normalizedRiskLevel] || "border-l-border";
  
  return (
    <div 
      className={cn(
        "sentinel-card p-5 border-l-4 transition-all duration-300",
        leftBorder,
        onClick && "cursor-pointer hover:-translate-y-1 hover:shadow-lg",
        className
      )}
      onClick={onClick}
    >
      <div className="flex justify-between items-start mb-4">
        <div>
          <span className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground mb-1 block">
            {entityType}
          </span>
          <h3 className="text-lg font-medium text-foreground">{title}</h3>
        </div>
        
        <div className="flex flex-col items-end">
          <div className={cn(
            "flex items-center justify-center w-10 h-10 rounded-full border-2 bg-background font-bold shadow-sm",
            riskColors[normalizedRiskLevel]?.split(' ')[2], // Text color
            riskColors[normalizedRiskLevel]?.split(' ')[1]  // Border color
          )}>
            {score}
          </div>
        </div>
      </div>

      <div className="space-y-2 mb-4">
        <span className="text-xs font-medium text-muted-foreground uppercase tracking-wider">Risk Factors</span>
        <ul className="space-y-1.5">
          {factors.map((factor, idx) => {
            const factorRisk = (factor.severity?.toLowerCase() || 'trusted');
            return (
              <li key={idx} className="flex items-center gap-2 text-sm text-foreground/80">
                <span className={cn(
                  "w-2 h-2 rounded-full",
                  riskColors[factorRisk]?.split(' ')[0]
                )} />
                {factor.label}
              </li>
            );
          })}
        </ul>
      </div>

      {lastUpdated && (
        <div className="flex items-center gap-1.5 text-xs text-muted-foreground border-t border-border/50 pt-3 mt-auto">
          <Clock className="w-3.5 h-3.5" />
          <span>Updated {lastUpdated}</span>
        </div>
      )}
    </div>
  );
}
