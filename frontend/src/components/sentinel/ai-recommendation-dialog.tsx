'use client';

import * as React from 'react';
import { 
  Dialog, 
  DialogContent, 
  DialogHeader, 
  DialogTitle,
  DialogFooter,
  DialogClose
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { Sparkles, X, Check, ArrowRight, Activity, AlertCircle, ShieldAlert } from 'lucide-react';
import { cn } from '@/lib/utils';

export interface AIRecommendationDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  action: 'approve' | 'monitor' | 'hold' | 'escalate' | 'reject';
  confidence: number;
  reasoning: string;
  evidence: string[];
  source?: string;
  onAccept?: () => void;
  onOverride?: () => void;
}

export function AIRecommendationDialog({
  open,
  onOpenChange,
  action,
  confidence,
  reasoning,
  evidence,
  source = "Sentinel Core AI",
  onAccept,
  onOverride
}: AIRecommendationDialogProps) {
  
  const getActionDetails = (act: string) => {
    switch (act) {
      case 'approve':
        return { label: 'Approve', color: 'bg-green-100 text-green-800 dark:bg-green-900/40 dark:text-green-400 border-green-200', icon: Check };
      case 'reject':
        return { label: 'Reject', color: 'bg-red-100 text-red-800 dark:bg-red-900/40 dark:text-red-400 border-red-200', icon: X };
      case 'escalate':
        return { label: 'Escalate', color: 'bg-orange-100 text-orange-800 dark:bg-orange-900/40 dark:text-orange-400 border-orange-200', icon: ShieldAlert };
      case 'monitor':
        return { label: 'Monitor', color: 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/40 dark:text-yellow-400 border-yellow-200', icon: Activity };
      case 'hold':
        return { label: 'Hold', color: 'bg-amber-100 text-amber-800 dark:bg-amber-900/40 dark:text-amber-400 border-amber-200', icon: AlertCircle };
      default:
        return { label: act, color: 'bg-slate-100 text-slate-800 dark:bg-slate-800 dark:text-slate-300', icon: Sparkles };
    }
  };

  const actionDetails = getActionDetails(action);
  const ActionIcon = actionDetails.icon;

  const handleAccept = () => {
    if (onAccept) onAccept();
    onOpenChange(false);
  };

  const handleOverride = () => {
    if (onOverride) onOverride();
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-2xl bg-gradient-to-b from-slate-50 to-white dark:from-slate-950 dark:to-slate-900">
        <DialogHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <div className="flex items-center space-x-2 text-indigo-600 dark:text-indigo-400">
            <Sparkles className="h-5 w-5" />
            <DialogTitle className="text-xl font-semibold">AI Recommendation</DialogTitle>
          </div>
          <Button variant="ghost" className="h-8 w-8 p-0 rounded-full" onClick={() => onOpenChange(false)}>
            <X className="h-4 w-4" />
            <span className="sr-only">Close</span>
          </Button>
        </DialogHeader>

        <div className="grid gap-6 py-4">
          <div className="flex items-center justify-between bg-white dark:bg-slate-900 p-4 rounded-lg border shadow-sm">
            <div className="space-y-1">
              <p className="text-sm font-medium text-muted-foreground">Suggested Action</p>
              <div className={cn(
                "inline-flex items-center px-3 py-1 rounded-full text-sm font-semibold border space-x-1.5",
                actionDetails.color
              )}>
                <ActionIcon className="h-4 w-4" />
                <span>{actionDetails.label}</span>
              </div>
            </div>
            <div className="w-48 space-y-2">
              <div className="flex justify-between text-sm font-medium text-muted-foreground">
                <span>Confidence</span>
                <span className={cn(
                  confidence > 85 ? "text-green-600 dark:text-green-400" :
                  confidence > 60 ? "text-amber-600 dark:text-amber-400" : "text-red-600 dark:text-red-400"
                )}>{confidence}%</span>
              </div>
              <Progress value={confidence} className="h-2" />
            </div>
          </div>

          <div className="space-y-3">
            <h4 className="font-medium text-sm flex items-center space-x-2">
              <Activity className="h-4 w-4 text-muted-foreground" />
              <span>Reasoning</span>
            </h4>
            <p className="text-sm text-muted-foreground leading-relaxed bg-slate-100/50 dark:bg-slate-800/30 p-4 rounded-md border border-slate-100 dark:border-slate-800">
              {reasoning}
            </p>
          </div>

          <div className="space-y-3">
            <h4 className="font-medium text-sm flex items-center space-x-2">
              <Check className="h-4 w-4 text-muted-foreground" />
              <span>Key Evidence</span>
            </h4>
            <ul className="space-y-2">
              {evidence.map((point, idx) => (
                <li key={idx} className="flex items-start space-x-2 text-sm bg-white dark:bg-slate-900 p-3 rounded-md border border-slate-100 dark:border-slate-800 shadow-sm">
                  <ArrowRight className="h-4 w-4 text-indigo-500 mt-0.5 flex-shrink-0" />
                  <span className="text-muted-foreground">{point}</span>
                </li>
              ))}
            </ul>
          </div>
          
          <div className="text-xs text-muted-foreground text-right pt-2 border-t">
            Source: {source}
          </div>
        </div>

        <DialogFooter className="flex flex-col sm:flex-row gap-2 sm:gap-0">
          <Button variant="outline" onClick={handleOverride} className="w-full sm:w-auto">
            Override
          </Button>
          <Button onClick={handleAccept} className="w-full sm:w-auto bg-indigo-600 hover:bg-indigo-700 text-white">
            <Sparkles className="mr-2 h-4 w-4" />
            Accept Recommendation
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
