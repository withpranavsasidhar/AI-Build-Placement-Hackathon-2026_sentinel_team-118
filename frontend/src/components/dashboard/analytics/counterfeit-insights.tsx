'use client';

import { motion } from 'framer-motion';
import { AlertTriangle, Package, Tag, TrendingUp } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Badge } from '@/components/ui/badge';

const counterfeitData = [
  { category: 'Electronics', count: 234, trend: '+12%', severity: 'high' },
  { category: 'Fashion', count: 189, trend: '+8%', severity: 'medium' },
  { category: 'Home & Living', count: 145, trend: '+5%', severity: 'medium' },
  { category: 'Beauty', count: 98, trend: '+15%', severity: 'high' },
  { category: 'Sports', count: 67, trend: '+3%', severity: 'low' },
];

const severityConfig: Record<string, any> = {
  high: { color: 'text-destructive', bg: 'bg-destructive/10' },
  medium: { color: 'text-warning', bg: 'bg-warning/10' },
  low: { color: 'text-success', bg: 'bg-success/10' },
};

export function CounterfeitInsights() {
  return (
    <div className="sentinel-card border border-border/50 rounded-xl bg-card/50 backdrop-blur-sm overflow-hidden">
      <div className="p-6 border-b border-border/50">
        <div className="flex items-center gap-3">
          <div className="p-2 rounded-lg bg-primary/10">
            <AlertTriangle className="h-5 w-5 text-primary" />
          </div>
          <div>
            <h2 className="text-lg font-semibold">Counterfeit Insights</h2>
            <p className="text-sm text-muted-foreground">Category-wise counterfeit detection</p>
          </div>
        </div>
      </div>

      <div className="p-6">
        <div className="space-y-3">
          {counterfeitData.map((item, index) => {
            const severity = severityConfig[item.severity];
            return (
              <motion.div
                key={item.category}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
                className="flex items-center justify-between p-3 rounded-lg bg-muted/30 border border-border/50"
              >
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-lg bg-primary/10">
                    <Package className="h-4 w-4 text-primary" />
                  </div>
                  <div>
                    <div className="text-sm font-medium">{item.category}</div>
                    <div className="text-xs text-muted-foreground">{item.count} cases</div>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <Badge className={cn("text-xs", severity.bg, severity.color)}>{item.severity}</Badge>
                  <div className="flex items-center gap-1 text-sm">
                    <TrendingUp className="h-3 w-3 text-success" />
                    <span className="text-success">{item.trend}</span>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
