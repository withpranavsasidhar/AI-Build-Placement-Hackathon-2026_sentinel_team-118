'use client';

import { motion } from 'framer-motion';
import { TrendingUp, Shield, AlertTriangle } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Progress } from '@/components/ui/progress';

interface EvidenceScoreProps {
  score: number;
  label?: string;
  breakdown?: {
    image: number;
    behavioral: number;
    metadata: number;
    contextual: number;
  };
}

export function EvidenceScore({ score, label = 'Evidence Score', breakdown }: EvidenceScoreProps) {
  return (
    <div className="sentinel-card border border-border/50 rounded-xl bg-card/50 backdrop-blur-sm overflow-hidden">
      <div className="p-6 border-b border-border-50">
        <div className="flex items-center gap-3">
          <div className="p-2 rounded-lg bg-primary/10">
            <TrendingUp className="h-5 w-5 text-primary" />
          </div>
          <div>
            <h2 className="text-lg font-semibold">{label}</h2>
            <p className="text-sm text-muted-foreground">Composite evidence strength</p>
          </div>
        </div>
      </div>

      <div className="p-6">
        <div className="flex items-center justify-between mb-4">
          <span className="text-3xl font-bold text-primary">{score}</span>
          <div className={cn(
            "px-3 py-1 rounded-full text-xs font-medium",
            score >= 80 ? "bg-success/10 text-success" :
            score >= 60 ? "bg-warning/10 text-warning" :
            "bg-destructive/10 text-destructive"
          )}>
            {score >= 80 ? 'Strong' : score >= 60 ? 'Moderate' : 'Weak'}
          </div>
        </div>
        <Progress value={score} className="h-3 mb-6" />

        {breakdown && (
          <div className="space-y-3">
            <div className="flex items-center justify-between text-sm">
              <span className="text-muted-foreground">Image Evidence</span>
              <span className="font-medium">{breakdown.image}%</span>
            </div>
            <Progress value={breakdown.image} className="h-1.5" />
            <div className="flex items-center justify-between text-sm">
              <span className="text-muted-foreground">Behavioral</span>
              <span className="font-medium">{breakdown.behavioral}%</span>
            </div>
            <Progress value={breakdown.behavioral} className="h-1.5" />
            <div className="flex items-center justify-between text-sm">
              <span className="text-muted-foreground">Metadata</span>
              <span className="font-medium">{breakdown.metadata}%</span>
            </div>
            <Progress value={breakdown.metadata} className="h-1.5" />
            <div className="flex items-center justify-between text-sm">
              <span className="text-muted-foreground">Contextual</span>
              <span className="font-medium">{breakdown.contextual}%</span>
            </div>
            <Progress value={breakdown.contextual} className="h-1.5" />
          </div>
        )}
      </div>
    </div>
  );
}
