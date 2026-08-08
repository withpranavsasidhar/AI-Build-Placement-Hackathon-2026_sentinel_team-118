'use client';

import React from 'react';
import { cn } from '@/lib/utils';
import { RiskLevel } from '@/types/sentinel';
import { Package, Store, User } from 'lucide-react';

export interface MarketplaceCardProps {
  id: string;
  name: string;
  type: 'product' | 'seller' | 'buyer';
  status: string;
  imageUrl?: string;
  riskLevel?: RiskLevel;
  metrics?: { label: string; value: string | number }[];
  onClick?: () => void;
  className?: string;
}

export function MarketplaceCard({
  id,
  name,
  type,
  status,
  imageUrl,
  riskLevel,
  metrics,
  onClick,
  className,
}: MarketplaceCardProps) {
  
  const getTypeIcon = () => {
    switch(type) {
      case 'product': return <Package className="w-5 h-5" />;
      case 'seller': return <Store className="w-5 h-5" />;
      case 'buyer': return <User className="w-5 h-5" />;
    }
  };

  return (
    <div 
      className={cn(
        "sentinel-card p-4 flex flex-col gap-4 transition-all duration-200",
        onClick && "cursor-pointer hover:border-primary/50 hover:bg-surface-elevated",
        className
      )}
      onClick={onClick}
    >
      <div className="flex items-start gap-4">
        <div className="w-12 h-12 rounded-lg bg-surface flex items-center justify-center shrink-0 border border-border/50 overflow-hidden">
          {imageUrl ? (
            <img src={imageUrl} alt={name} className="w-full h-full object-cover" />
          ) : (
            <div className="text-muted-foreground">
              {getTypeIcon()}
            </div>
          )}
        </div>
        
        <div className="flex-1 min-w-0">
          <div className="flex justify-between items-start mb-1">
            <h3 className="text-base font-medium text-foreground truncate pr-2">{name}</h3>
            {riskLevel && (
              <span className={cn(
                "text-[10px] uppercase font-bold px-1.5 py-0.5 rounded-sm border",
                riskLevel.toLowerCase() === 'critical' ? "bg-risk-critical/10 text-risk-critical border-risk-critical/20" :
                riskLevel.toLowerCase() === 'high' ? "bg-risk-high/10 text-risk-high border-risk-high/20" :
                riskLevel.toLowerCase() === 'suspicious' ? "bg-risk-suspicious/10 text-risk-suspicious border-risk-suspicious/20" :
                "bg-risk-trusted/10 text-risk-trusted border-risk-trusted/20"
              )}>
                {riskLevel}
              </span>
            )}
          </div>
          
          <div className="flex items-center gap-2 text-xs text-muted-foreground">
            <span className="capitalize">{type}</span>
            <span className="w-1 h-1 rounded-full bg-border" />
            <span className="truncate">{id}</span>
            <span className="w-1 h-1 rounded-full bg-border" />
            <span className={cn(
              "font-medium",
              status.toLowerCase() === 'active' ? "text-success" : 
              status.toLowerCase() === 'suspended' ? "text-destructive" : 
              "text-muted-foreground"
            )}>
              {status}
            </span>
          </div>
        </div>
      </div>

      {metrics && metrics.length > 0 && (
        <div className="grid grid-cols-3 gap-2 pt-3 border-t border-border/40 mt-auto">
          {metrics.map((metric, idx) => (
            <div key={idx} className="flex flex-col">
              <span className="text-[10px] text-muted-foreground uppercase tracking-wider truncate">
                {metric.label}
              </span>
              <span className="text-sm font-medium text-foreground">
                {metric.value}
              </span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
