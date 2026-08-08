'use client';

import { motion } from 'framer-motion';
import { Grid3x3, AlertTriangle, Shield, CheckCircle } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Badge } from '@/components/ui/badge';

const heatmapData = [
  { marketplace: 'Flipkart', category: 'Electronics', risk: 87, priority: 'high' },
  { marketplace: 'Flipkart', category: 'Fashion', risk: 45, priority: 'medium' },
  { marketplace: 'Flipkart', category: 'Home', risk: 23, priority: 'low' },
  { marketplace: 'Amazon', category: 'Electronics', risk: 92, priority: 'high' },
  { marketplace: 'Amazon', category: 'Fashion', risk: 34, priority: 'low' },
  { marketplace: 'Amazon', category: 'Home', risk: 56, priority: 'medium' },
  { marketplace: 'Myntra', category: 'Electronics', risk: 67, priority: 'medium' },
  { marketplace: 'Myntra', category: 'Fashion', risk: 78, priority: 'high' },
  { marketplace: 'Myntra', category: 'Home', risk: 41, priority: 'medium' },
];

const priorityConfig: Record<string, any> = {
  high: { color: 'bg-destructive/20 border-destructive/50', text: 'text-destructive' },
  medium: { color: 'bg-warning/20 border-warning/50', text: 'text-warning' },
  low: { color: 'bg-success/20 border-success/50', text: 'text-success' },
};

export function RiskHeatmap() {
  return (
    <div className="sentinel-card border border-border/50 rounded-xl bg-card/50 backdrop-blur-sm overflow-hidden">
      <div className="p-6 border-b border-border/50">
        <div className="flex items-center gap-3">
          <div className="p-2 rounded-lg bg-primary/10">
            <Grid3x3 className="h-5 w-5 text-primary" />
          </div>
          <div>
            <h2 className="text-lg font-semibold">Risk Heatmap</h2>
            <p className="text-sm text-muted-foreground">Risk distribution by marketplace and category</p>
          </div>
        </div>
      </div>

      <div className="p-6">
        <div className="grid grid-cols-3 gap-4">
          {heatmapData.map((item, index) => {
            const priority = priorityConfig[item.priority];
            return (
              <motion.div
                key={`${item.marketplace}-${item.category}`}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.05 }}
                className={cn("p-4 rounded-lg border-2 cursor-pointer hover:scale-105 transition-transform", priority.color)}
              >
                <div className="text-xs text-muted-foreground mb-1">{item.marketplace}</div>
                <div className="text-sm font-medium mb-2">{item.category}</div>
                <div className="flex items-center justify-between">
                  <span className={cn("text-2xl font-bold", priority.text)}>{item.risk}</span>
                  <Badge className={cn("text-xs", priority.color.replace('/20', '/10'), priority.text)}>
                    {item.priority}
                  </Badge>
                </div>
              </motion.div>
            );
          })}
        </div>

        <div className="flex items-center justify-center gap-6 mt-6 pt-4 border-t border-border/50">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded bg-destructive/20 border-2 border-destructive/50" />
            <span className="text-xs text-muted-foreground">High Risk</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded bg-warning/20 border-2 border-warning/50" />
            <span className="text-xs text-muted-foreground">Medium Risk</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded bg-success/20 border-2 border-success/50" />
            <span className="text-xs text-muted-foreground">Low Risk</span>
          </div>
        </div>
      </div>
    </div>
  );
}
