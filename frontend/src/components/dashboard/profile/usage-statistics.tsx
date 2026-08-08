'use client';

import { motion } from 'framer-motion';
import { Package, MessageSquare, FileText, Clock, Shield, Target } from 'lucide-react';
import { cn } from '@/lib/utils';

const stats = [
  { label: 'Products Analyzed', value: '1,234', icon: Package, color: 'text-primary', bg: 'bg-primary/10' },
  { label: 'Reviews Analyzed', value: '5,678', icon: MessageSquare, color: 'text-success', bg: 'bg-success/10' },
  { label: 'Investigations', value: '156', icon: FileText, color: 'text-warning', bg: 'bg-warning/10' },
  { label: 'Reports Generated', value: '89', icon: Clock, color: 'text-destructive', bg: 'bg-destructive/10' },
  { label: 'Avg Resolution', value: '2.1d', icon: Shield, color: 'text-primary', bg: 'bg-primary/10' },
  { label: 'Trust Decisions', value: '234', icon: Target, color: 'text-success', bg: 'bg-success/10' },
];

export function UsageStatistics() {
  return (
    <div className="sentinel-card border border-border/50 rounded-xl bg-card/50 backdrop-blur-sm overflow-hidden">
      <div className="p-6 border-b border-border/50">
        <h2 className="text-lg font-semibold">Usage Statistics</h2>
        <p className="text-sm text-muted-foreground">Your activity metrics</p>
      </div>

      <div className="p-6">
        <div className="grid grid-cols-2 gap-4">
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.05 }}
                className="p-4 rounded-lg bg-muted/30 border border-border/50"
              >
                <div className={cn("p-2 rounded-lg w-fit mb-2", stat.bg)}>
                  <Icon className={cn("h-4 w-4", stat.color)} />
                </div>
                <div className="text-xl font-bold">{stat.value}</div>
                <div className="text-xs text-muted-foreground">{stat.label}</div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
