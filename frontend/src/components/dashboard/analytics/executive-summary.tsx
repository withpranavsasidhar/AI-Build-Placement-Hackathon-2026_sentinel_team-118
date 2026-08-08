'use client';

import { motion } from 'framer-motion';
import { TrendingUp, AlertTriangle, Shield, CheckCircle, ArrowUpRight, ArrowDownRight } from 'lucide-react';
import { cn } from '@/lib/utils';

const summaryData = [
  { label: 'Total Marketplace Health', value: '87%', change: '+2.3%', trend: 'up', icon: Shield },
  { label: 'Fraud Detection Rate', value: '94%', change: '+3.2%', trend: 'up', icon: AlertTriangle },
  { label: 'Investigation Resolution', value: '78%', change: '-1.5%', trend: 'down', icon: CheckCircle },
  { label: 'AI Recommendation Accuracy', value: '96%', change: '+2.7%', trend: 'up', icon: TrendingUp },
];

export function ExecutiveSummary() {
  return (
    <div className="sentinel-card border border-border/50 rounded-xl bg-card/50 backdrop-blur-sm overflow-hidden">
      <div className="p-6 border-b border-border/50">
        <h2 className="text-lg font-semibold">Executive Summary</h2>
        <p className="text-sm text-muted-foreground">Key performance indicators at a glance</p>
      </div>

      <div className="p-6">
        <div className="grid grid-cols-2 gap-4">
          {summaryData.map((item, index) => {
            const Icon = item.icon;
            const TrendIcon = item.trend === 'up' ? ArrowUpRight : ArrowDownRight;
            return (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.1 }}
                className="p-4 rounded-lg bg-muted/30 border border-border/50"
              >
                <div className="flex items-center gap-2 mb-2">
                  <Icon className="h-4 w-4 text-primary" />
                  <span className="text-xs text-muted-foreground">{item.label}</span>
                </div>
                <div className="text-2xl font-bold mb-1">{item.value}</div>
                <div className={cn(
                  "flex items-center gap-1 text-xs",
                  item.trend === 'up' ? 'text-success' : 'text-destructive'
                )}>
                  <TrendIcon className="h-3 w-3" />
                  <span>{item.change}</span>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
