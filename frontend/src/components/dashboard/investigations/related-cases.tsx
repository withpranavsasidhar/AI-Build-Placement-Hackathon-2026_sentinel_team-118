'use client';

import { motion } from 'framer-motion';
import { FileText, Store, TrendingUp, CheckCircle, AlertTriangle, Shield } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Badge } from '@/components/ui/badge';

const mockRelatedCases = [
  { id: 'INV-2024-002', marketplace: 'Amazon', similarity: 78, trustScore: 45, status: 'suspicious' },
  { id: 'INV-2024-003', marketplace: 'Flipkart', similarity: 92, trustScore: 23, status: 'counterfeit' },
  { id: 'INV-2024-004', marketplace: 'Myntra', similarity: 56, trustScore: 67, status: 'monitor' },
];

const statusConfig: Record<string, any> = {
  suspicious: { color: 'text-warning', bg: 'bg-warning/10' },
  counterfeit: { color: 'text-destructive', bg: 'bg-destructive/10' },
  monitor: { color: 'text-primary', bg: 'bg-primary/10' },
};

export function RelatedCases() {
  return (
    <div className="sentinel-card border border-border/50 rounded-xl bg-card/50 backdrop-blur-sm overflow-hidden">
      <div className="p-6 border-b border-border-50">
        <div className="flex items-center gap-3">
          <div className="p-2 rounded-lg bg-primary/10">
            <FileText className="h-5 w-5 text-primary" />
          </div>
          <div>
            <h2 className="text-lg font-semibold">Related Cases</h2>
            <p className="text-sm text-muted-foreground">Similar investigations</p>
          </div>
        </div>
      </div>

      <div className="p-6">
        <div className="space-y-2">
          {mockRelatedCases.map((item, index) => {
            const status = statusConfig[item.status];
            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="p-3 rounded-lg bg-muted/30 border border-border/50 hover:bg-muted/50 transition-colors cursor-pointer"
              >
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium">{item.id}</span>
                  <Badge className={cn("text-xs", status.bg, status.color)}>{item.status}</Badge>
                </div>
                <div className="flex items-center gap-4 text-xs text-muted-foreground">
                  <div className="flex items-center gap-1">
                    <Store className="h-3 w-3" />
                    <span>{item.marketplace}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <TrendingUp className="h-3 w-3" />
                    <span>{item.similarity}% similar</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Shield className="h-3 w-3" />
                    <span>Trust: {item.trustScore}</span>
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
