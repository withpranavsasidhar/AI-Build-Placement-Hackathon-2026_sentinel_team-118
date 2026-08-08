'use client';

import * as React from 'react';
import { 
  Dialog, 
  DialogContent, 
  DialogHeader, 
  DialogTitle, 
  DialogClose 
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { X, FileText, Server, Clock, Activity, Shield, Hash } from 'lucide-react';
import { Progress } from '@/components/ui/progress';
import { cn } from '@/lib/utils';
import type { EvidenceItem } from '@/types/sentinel';

export interface EvidenceDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  evidence: EvidenceItem | null;
}

export function EvidenceDialog({
  open,
  onOpenChange,
  evidence,
}: EvidenceDialogProps) {
  if (!evidence) return null;

  const getSourceIcon = (source: string) => {
    switch(source.toLowerCase()) {
      case 'log':
        return <FileText className="h-5 w-5 text-muted-foreground" />;
      case 'network':
        return <Activity className="h-5 w-5 text-muted-foreground" />;
      case 'endpoint':
        return <Server className="h-5 w-5 text-muted-foreground" />;
      case 'threat_intel':
        return <Shield className="h-5 w-5 text-muted-foreground" />;
      default:
        return <Hash className="h-5 w-5 text-muted-foreground" />;
    }
  };

  const getStatusColor = (status?: string) => {
    switch (status?.toLowerCase()) {
      case 'verified':
        return 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400 border-green-200 dark:border-green-800';
      case 'pending':
        return 'bg-amber-100 text-amber-800 dark:bg-amber-900/30 dark:text-amber-400 border-amber-200 dark:border-amber-800';
      case 'rejected':
        return 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400 border-red-200 dark:border-red-800';
      default:
        return 'bg-slate-100 text-slate-800 dark:bg-slate-800 dark:text-slate-300 border-slate-200 dark:border-slate-700';
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-2xl">
        <DialogHeader className="flex flex-row items-center justify-between space-y-0 pb-4 border-b">
          <div className="flex items-center space-x-2">
            {getSourceIcon(evidence.sourceModule)}
            <DialogTitle className="text-xl font-semibold">Evidence Details</DialogTitle>
          </div>
          <Button variant="ghost" className="h-8 w-8 p-0 rounded-full" onClick={() => onOpenChange(false)}>
            <X className="h-4 w-4" />
            <span className="sr-only">Close</span>
          </Button>
        </DialogHeader>

        <div className="grid gap-6 py-4">
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1">
              <p className="text-sm font-medium text-muted-foreground">Source Module</p>
              <p className="text-base font-semibold">{evidence.sourceModule}</p>
            </div>
            <div className="space-y-1">
              <p className="text-sm font-medium text-muted-foreground">Timestamp</p>
              <div className="flex items-center space-x-1.5">
                <Clock className="h-4 w-4 text-muted-foreground" />
                <span className="text-base">{new Date(evidence.timestamp).toLocaleString()}</span>
              </div>
            </div>
          </div>

          <div className="space-y-2">
            <p className="text-sm font-medium text-muted-foreground">Description</p>
            <div className="bg-muted/50 p-4 rounded-md border text-sm leading-relaxed">
              {evidence.description}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <p className="text-sm font-medium text-muted-foreground flex justify-between">
                <span>Confidence</span>
                <span>{evidence.confidence}%</span>
              </p>
              <Progress value={evidence.confidence} className="h-2" />
            </div>
            
            {evidence.status && (
              <div className="space-y-1">
                <p className="text-sm font-medium text-muted-foreground">Status</p>
                <span className={cn(
                  "inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold border",
                  getStatusColor(evidence.status)
                )}>
                  {evidence.status.charAt(0).toUpperCase() + evidence.status.slice(1)}
                </span>
              </div>
            )}
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
