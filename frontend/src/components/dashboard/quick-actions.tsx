'use client';

import { motion } from 'framer-motion';
import { Package, MessageSquare, FileText, BarChart3, Zap, ArrowRight } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';

const actions = [
  { icon: Package, label: 'Analyze Product', color: 'bg-primary/10 text-primary border-primary/20' },
  { icon: MessageSquare, label: 'Analyze Review', color: 'bg-success/10 text-success border-success/20' },
  { icon: FileText, label: 'Create Investigation', color: 'bg-warning/10 text-warning border-warning/20' },
  { icon: BarChart3, label: 'View Analytics', color: 'bg-primary/10 text-primary border-primary/20' },
  { icon: Zap, label: 'Generate Report', color: 'bg-destructive/10 text-destructive border-destructive/20' },
];

export function QuickActions() {
  return (
    <div className="sentinel-card border border-border/50 rounded-xl bg-card/50 backdrop-blur-sm overflow-hidden">
      <div className="p-4 border-b border-border/50">
        <h2 className="font-semibold">Quick Actions</h2>
      </div>

      <div className="p-3 space-y-1">
        {actions.map((action, index) => {
          const Icon = action.icon;
          return (
            <motion.button
              key={action.label}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.05 }}
              className={cn(
                "w-full flex items-center gap-3 p-3 rounded-lg border text-left hover:bg-muted/30 transition-colors group",
                action.color
              )}
            >
              <Icon className="h-4 w-4" />
              <span className="flex-1 text-sm font-medium">{action.label}</span>
              <ArrowRight className="h-4 w-4 opacity-0 group-hover:opacity-100 transition-opacity" />
            </motion.button>
          );
        })}
      </div>
    </div>
  );
}