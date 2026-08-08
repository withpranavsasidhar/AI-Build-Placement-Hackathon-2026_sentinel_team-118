'use client';

import React from 'react';
import { cn } from '@/lib/utils';
import { InvestigationStatus, RiskLevel } from '@/types/sentinel';
import { StatusBadge } from './status-badge';
import { RiskIndicator } from './risk-indicator';
import { FileText, Clock, User } from 'lucide-react';

export interface CaseCardProps {
  id: string;
  title: string;
  status: InvestigationStatus;
  riskLevel: RiskLevel;
  assignee: string;
  assigneeAvatar?: string;
  evidenceCount: number;
  createdAt: string;
  priority?: 'high' | 'medium' | 'low';
  onClick?: () => void;
  className?: string;
}

export function CaseCard({
  id,
  title,
  status,
  riskLevel,
  assignee,
  assigneeAvatar,
  evidenceCount,
  createdAt,
  priority,
  onClick,
  className,
}: CaseCardProps) {
  
  const priorityColor = 
    priority === 'high' ? 'border-t-risk-critical' :
    priority === 'medium' ? 'border-t-risk-moderate' :
    priority === 'low' ? 'border-t-risk-trusted' : 'border-t-transparent';

  return (
    <div 
      className={cn(
        "sentinel-card p-5 border-t-2 flex flex-col gap-4 transition-all duration-200",
        priorityColor,
        onClick && "cursor-pointer hover:-translate-y-1 hover:shadow-md",
        className
      )}
      onClick={onClick}
    >
      <div className="flex justify-between items-start gap-4">
        <div className="flex flex-col gap-2 flex-1">
          <div className="flex items-center gap-2">
            <span className="text-xs font-mono text-muted-foreground bg-surface-elevated px-1.5 py-0.5 rounded">
              {id}
            </span>
            <StatusBadge status={status} />
          </div>
          <h3 className="text-base font-medium text-foreground leading-snug line-clamp-2">
            {title}
          </h3>
        </div>
        <div className="shrink-0 mt-1">
          <RiskIndicator level={riskLevel} size="sm" />
        </div>
      </div>

      <div className="flex items-center justify-between pt-4 mt-auto border-t border-border/50 text-xs text-muted-foreground">
        <div className="flex items-center gap-2">
          {assigneeAvatar ? (
            <img src={assigneeAvatar} alt={assignee} className="w-5 h-5 rounded-full object-cover" />
          ) : (
            <div className="w-5 h-5 rounded-full bg-surface-elevated flex items-center justify-center">
              <User className="w-3 h-3" />
            </div>
          )}
          <span className="font-medium text-foreground/80">{assignee}</span>
        </div>
        
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1" title="Evidence count">
            <FileText className="w-3.5 h-3.5" />
            <span>{evidenceCount}</span>
          </div>
          <div className="flex items-center gap-1" title="Created at">
            <Clock className="w-3.5 h-3.5" />
            <span>{createdAt}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
