'use client';

import React from 'react';
import { cn } from '@/lib/utils';
import { CheckCircle2, FileText, XCircle } from 'lucide-react';
import { motion } from 'framer-motion';

export interface EvidenceScoreProps {
  score: number; // 0-100
  totalPieces: number;
  verifiedPieces: number;
  disputed: number;
  className?: string;
}

export const EvidenceScore = ({
  score,
  totalPieces,
  verifiedPieces,
  disputed,
  className
}: EvidenceScoreProps) => {
  const getScoreColor = (s: number) => {
    if (s >= 80) return 'text-emerald-500';
    if (s >= 50) return 'text-blue-500';
    return 'text-amber-500';
  };

  const getScoreBg = (s: number) => {
    if (s >= 80) return 'bg-emerald-500/10';
    if (s >= 50) return 'bg-blue-500/10';
    return 'bg-amber-500/10';
  };

  return (
    <div className={cn("sentinel-card p-4 flex flex-col gap-4", className)}>
      <div className="flex items-center justify-between">
        <div className="flex flex-col">
          <span className="text-sm text-muted-foreground font-medium uppercase tracking-wider">Evidence Quality</span>
          <div className="flex items-baseline gap-2">
            <span className={cn("text-3xl font-bold tracking-tight", getScoreColor(score))}>
              {Math.round(score)}
            </span>
            <span className="text-sm text-muted-foreground">/100</span>
          </div>
        </div>
        
        <div className={cn("flex items-center justify-center w-12 h-12 rounded-full", getScoreBg(score))}>
          <FileText className={cn("w-6 h-6", getScoreColor(score))} />
        </div>
      </div>

      <div className="flex flex-col gap-2">
        <div className="flex justify-between text-xs font-medium">
          <span className="text-muted-foreground">Verification Ratio</span>
          <span>{verifiedPieces} / {totalPieces} Verified</span>
        </div>
        <div className="w-full h-1.5 bg-muted rounded-full overflow-hidden flex">
          <motion.div 
            className="h-full bg-emerald-500"
            initial={{ width: 0 }}
            animate={{ width: `${totalPieces > 0 ? (verifiedPieces / totalPieces) * 100 : 0}%` }}
            transition={{ duration: 1 }}
          />
          <motion.div 
            className="h-full bg-red-500"
            initial={{ width: 0 }}
            animate={{ width: `${totalPieces > 0 ? (disputed / totalPieces) * 100 : 0}%` }}
            transition={{ duration: 1 }}
          />
        </div>
      </div>

      <div className="grid grid-cols-3 gap-2 mt-2 pt-4 border-t border-border/50">
        <div className="flex flex-col items-center justify-center p-2 rounded-md bg-muted/30">
          <FileText className="w-4 h-4 text-muted-foreground mb-1" />
          <span className="text-lg font-semibold">{totalPieces}</span>
          <span className="text-[10px] uppercase text-muted-foreground">Total</span>
        </div>
        <div className="flex flex-col items-center justify-center p-2 rounded-md bg-emerald-500/5 text-emerald-600 dark:text-emerald-400">
          <CheckCircle2 className="w-4 h-4 mb-1" />
          <span className="text-lg font-semibold">{verifiedPieces}</span>
          <span className="text-[10px] uppercase">Verified</span>
        </div>
        <div className="flex flex-col items-center justify-center p-2 rounded-md bg-red-500/5 text-red-600 dark:text-red-400">
          <XCircle className="w-4 h-4 mb-1" />
          <span className="text-lg font-semibold">{disputed}</span>
          <span className="text-[10px] uppercase">Disputed</span>
        </div>
      </div>
    </div>
  );
};

export default EvidenceScore;
