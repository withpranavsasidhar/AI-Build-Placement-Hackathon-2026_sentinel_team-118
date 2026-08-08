'use client';

import { motion } from 'framer-motion';
import { BarChart3, TrendingUp, Activity, AlertCircle } from 'lucide-react';
import { cn } from '@/lib/utils';

interface ReviewMetricsProps {
  totalReviews: number;
  fakeReviews: number;
  avgTrustScore: number;
  analysisAccuracy: number;
}

export function ReviewMetrics({ totalReviews, fakeReviews, avgTrustScore, analysisAccuracy }: ReviewMetricsProps) {
  const metrics = [
    { label: 'Total Reviews', value: totalReviews, icon: BarChart3, color: 'text-primary', bg: 'bg-primary/10' },
    { label: 'Fake Reviews', value: fakeReviews, icon: AlertCircle, color: 'text-destructive', bg: 'bg-destructive/10' },
    { label: 'Avg Trust Score', value: `${avgTrustScore}%`, icon: TrendingUp, color: 'text-success', bg: 'bg-success/10' },
    { label: 'Accuracy', value: `${analysisAccuracy}%`, icon: Activity, color: 'text-warning', bg: 'bg-warning/10' },
  ];

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
      {metrics.map((metric, index) => {
        const Icon = metric.icon;
        return (
          <motion.div
            key={metric.label}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className="p-4 rounded-lg bg-muted/30 border border-border/50"
          >
            <div className={cn("p-2 rounded-lg w-fit mb-2", metric.bg)}>
              <Icon className={cn("h-4 w-4", metric.color)} />
            </div>
            <div className="text-2xl font-bold">{metric.value}</div>
            <div className="text-xs text-muted-foreground">{metric.label}</div>
          </motion.div>
        );
      })}
    </div>
  );
}