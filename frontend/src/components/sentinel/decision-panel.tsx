'use client';

import React, { useState } from 'react';
import { cn } from '@/lib/utils';
import { RiskLevel, TrustAction } from '@/types/sentinel';
import { CheckCircle, Eye, AlertTriangle, ShieldAlert, XOctagon, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';

export interface DecisionPanelProps {
  entityName: string;
  entityType: string;
  currentRisk: RiskLevel;
  recommendedAction: TrustAction;
  confidence: number;
  onDecision: (action: TrustAction, notes?: string) => void;
  className?: string;
}

export const DecisionPanel = ({
  entityName,
  entityType,
  currentRisk,
  recommendedAction,
  confidence,
  onDecision,
  className
}: DecisionPanelProps) => {
  const [selectedAction, setSelectedAction] = useState<TrustAction | null>(null);
  const [notes, setNotes] = useState('');

  const actions: { id: TrustAction; label: string; icon: React.ReactNode; colorClass: string; bgHoverClass: string }[] = [
    { id: 'approve', label: 'Approve', icon: <CheckCircle className="w-4 h-4" />, colorClass: 'text-emerald-500 border-emerald-500/30', bgHoverClass: 'hover:bg-emerald-500/10' },
    { id: 'monitor', label: 'Monitor', icon: <Eye className="w-4 h-4" />, colorClass: 'text-blue-500 border-blue-500/30', bgHoverClass: 'hover:bg-blue-500/10' },
    { id: 'hold', label: 'Hold', icon: <AlertTriangle className="w-4 h-4" />, colorClass: 'text-amber-500 border-amber-500/30', bgHoverClass: 'hover:bg-amber-500/10' },
    { id: 'escalate', label: 'Escalate', icon: <ShieldAlert className="w-4 h-4" />, colorClass: 'text-orange-500 border-orange-500/30', bgHoverClass: 'hover:bg-orange-500/10' },
    { id: 'reject', label: 'Reject', icon: <XOctagon className="w-4 h-4" />, colorClass: 'text-red-500 border-red-500/30', bgHoverClass: 'hover:bg-red-500/10' },
  ];

  const handleDecision = () => {
    if (selectedAction) {
      onDecision(selectedAction, notes);
    }
  };

  return (
    <div className={cn("sentinel-card p-5 border shadow-lg flex flex-col gap-6", className)}>
      <div className="flex justify-between items-start">
        <div>
          <h3 className="text-lg font-semibold tracking-tight">{entityName}</h3>
          <p className="text-sm text-muted-foreground uppercase tracking-wide">{entityType}</p>
        </div>
        <Badge variant="outline" className="uppercase tracking-wider">
          Risk: {currentRisk}
        </Badge>
      </div>

      <div className="p-3 bg-primary/5 border border-primary/20 rounded-md flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Sparkles className="w-4 h-4 text-primary" />
          <span className="text-sm font-medium">AI Recommended Action</span>
        </div>
        <div className="flex items-center gap-3">
          <Badge variant="default" className="bg-primary text-primary-foreground capitalize">
            {recommendedAction}
          </Badge>
          <span className="text-xs font-semibold text-muted-foreground">{confidence}% Confidence</span>
        </div>
      </div>

      <div className="flex flex-col gap-3">
        <span className="text-sm font-medium">Select Decision</span>
        <div className="grid grid-cols-5 gap-2">
          {actions.map(action => (
            <button
              key={action.id}
              onClick={() => setSelectedAction(action.id)}
              className={cn(
                "flex flex-col items-center justify-center p-3 rounded-md border bg-background transition-all duration-200",
                action.bgHoverClass,
                selectedAction === action.id 
                  ? cn("ring-2 ring-offset-1 ring-offset-background", action.id === recommendedAction ? "ring-primary" : "ring-muted-foreground", action.colorClass) 
                  : "border-border text-muted-foreground hover:text-foreground",
                action.id === recommendedAction && selectedAction !== action.id && "border-primary/50 shadow-[0_0_10px_rgba(var(--primary),0.2)] glow"
              )}
            >
              <div className="mb-2">{action.icon}</div>
              <span className="text-xs font-medium">{action.label}</span>
              {action.id === recommendedAction && (
                <span className="text-[9px] uppercase tracking-wider text-primary mt-1">Recommended</span>
              )}
            </button>
          ))}
        </div>
      </div>

      <div className="flex flex-col gap-2">
        <span className="text-sm font-medium">Decision Notes (Optional)</span>
        <Textarea 
          placeholder="Provide context or rationale for this decision..." 
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          className="min-h-[80px] resize-none"
        />
      </div>

      <div className="flex justify-end pt-2">
        <Button 
          onClick={handleDecision}
          disabled={!selectedAction}
          className="w-full sm:w-auto min-w-[120px]"
        >
          Confirm Decision
        </Button>
      </div>
    </div>
  );
};

export default DecisionPanel;
