'use client';

import { motion } from 'framer-motion';
import { Shield, CheckCircle, AlertTriangle } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Progress } from '@/components/ui/progress';

interface ConfidenceMeterProps {
  confidence: number;
  label?: string;
  size?: 'sm' | 'md' | 'lg';
}

export function ConfidenceMeter({ confidence, label = 'Confidence', size = 'md' }: ConfidenceMeterProps) {
  const sizeConfig = {
    sm: { height: 'h-2', text: 'text-lg' },
    md: { height: 'h-3', text: 'text-2xl' },
    lg: { height: 'h-4', text: 'text-3xl' },
  };

  const config = sizeConfig[size];
  const color = confidence >= 80 ? 'success' : confidence >= 60 ? 'warning' : 'destructive';
  const Icon = confidence >= 80 ? CheckCircle : AlertTriangle;

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between">
        <span className="text-sm text-muted-foreground">{label}</span>
        <div className="flex items-center gap-2">
          <Icon className={cn("h-4 w-4", color === 'success' ? 'text-success' : color === 'warning' ? 'text-warning' : 'text-destructive')} />
          <span className={cn("font-bold", config.text, color === 'success' ? 'text-success' : color === 'warning' ? 'text-warning' : 'text-destructive')}>{confidence}%</span>
        </div>
      </div>
      <Progress value={confidence} className={config.height} />
    </div>
  );
}