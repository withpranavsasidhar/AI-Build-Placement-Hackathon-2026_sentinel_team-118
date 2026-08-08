'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { History, Search, Filter, Clock, CheckCircle, AlertTriangle, Shield } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';

const mockHistory = [
  { id: 'REV-001', marketplace: 'Flipkart', trustScore: 78, riskLevel: 'low', decision: 'approve', date: '2 hours ago' },
  { id: 'REV-002', marketplace: 'Amazon', trustScore: 45, riskLevel: 'high', decision: 'reject', date: '5 hours ago' },
  { id: 'REV-003', marketplace: 'Myntra', trustScore: 62, riskLevel: 'medium', decision: 'monitor', date: '1 day ago' },
  { id: 'REV-004', marketplace: 'Flipkart', trustScore: 89, riskLevel: 'low', decision: 'approve', date: '2 days ago' },
  { id: 'REV-005', marketplace: 'Amazon', trustScore: 34, riskLevel: 'high', decision: 'reject', date: '3 days ago' },
];

const statusConfig: Record<string, any> = {
  approve: { icon: CheckCircle, color: 'text-success', bg: 'bg-success/10', border: 'border-success/20' },
  monitor: { icon: AlertTriangle, color: 'text-warning', bg: 'bg-warning/10', border: 'border-warning/20' },
  reject: { icon: Shield, color: 'text-destructive', bg: 'bg-destructive/10', border: 'border-destructive/20' },
};

const riskConfig: Record<string, any> = {
  low: { color: 'text-success', bg: 'bg-success/10' },
  medium: { color: 'text-warning', bg: 'bg-warning/10' },
  high: { color: 'text-destructive', bg: 'bg-destructive/10' },
};

export function ReviewHistoryTable() {
  const [searchQuery, setSearchQuery] = useState('');

  const filteredHistory = mockHistory.filter(item =>
    item.marketplace.toLowerCase().includes(searchQuery.toLowerCase()) ||
    item.id.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="sentinel-card border border-border/50 rounded-xl bg-card/50 backdrop-blur-sm overflow-hidden">
      <div className="p-4 border-b border-border/50">
        <div className="flex items-center gap-2 mb-3">
          <History className="h-5 w-5 text-primary" />
          <h2 className="font-semibold">Review History</h2>
        </div>
        <div className="flex gap-2">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search reviews..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10 h-8 text-sm"
            />
          </div>
          <Button variant="outline" size="icon" className="h-8 w-8">
            <Filter className="h-4 w-4" />
          </Button>
        </div>
      </div>

      <div className="p-2 max-h-[600px] overflow-y-auto">
        <div className="space-y-1">
          {filteredHistory.map((item, index) => {
            const status = statusConfig[item.decision];
            const risk = riskConfig[item.riskLevel];
            const StatusIcon = status.icon;

            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.05 }}
                className="p-3 rounded-lg hover:bg-muted/30 transition-colors cursor-pointer border border-transparent hover:border-border/30"
              >
                <div className="flex items-start gap-3">
                  <div className={cn("p-2 rounded-lg", status.bg)}>
                    <StatusIcon className={cn("h-4 w-4", status.color)} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-sm font-medium">{item.id}</span>
                      <Badge className={cn("text-xs", risk.bg, risk.color)}>{item.riskLevel}</Badge>
                    </div>
                    <div className="flex items-center gap-2 text-xs text-muted-foreground mb-2">
                      <span>{item.marketplace}</span>
                      <span>•</span>
                      <span>{item.date}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="flex-1 h-1.5 bg-muted rounded-full overflow-hidden">
                        <div
                          className={cn(
                            "h-full rounded-full",
                            item.trustScore >= 70 ? "bg-success" : item.trustScore >= 40 ? "bg-warning" : "bg-destructive"
                          )}
                          style={{ width: `${item.trustScore}%` }}
                        />
                      </div>
                      <span className="text-xs font-medium">{item.trustScore}%</span>
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>

      <div className="p-3 border-t border-border/50">
        <Button variant="outline" size="sm" className="w-full">
          View All History
        </Button>
      </div>
    </div>
  );
}