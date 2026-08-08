'use client';

import { motion } from 'framer-motion';
import { History, CheckCircle, XCircle, AlertTriangle, User, Clock } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Badge } from '@/components/ui/badge';

const mockDecisions = [
  { id: 1, decision: 'Monitor', user: 'John Doe', time: '30 min ago', reason: 'Awaiting additional evidence' },
  { id: 2, decision: 'Escalate', user: 'AI System', time: '1 hour ago', reason: 'High risk indicators detected' },
  { id: 3, decision: 'Assign', user: 'Admin', time: '2 hours ago', reason: 'Case assigned to investigator' },
];

const decisionConfig: Record<string, any> = {
  Monitor: { icon: AlertTriangle, color: 'text-warning', bg: 'bg-warning/10' },
  Escalate: { icon: XCircle, color: 'text-destructive', bg: 'bg-destructive/10' },
  Approve: { icon: CheckCircle, color: 'text-success', bg: 'bg-success/10' },
  Reject: { icon: XCircle, color: 'text-destructive', bg: 'bg-destructive/10' },
  Assign: { icon: User, color: 'text-primary', bg: 'bg-primary/10' },
};

export function DecisionHistory() {
  return (
    <div className="sentinel-card border border-border/50 rounded-xl bg-card/50 backdrop-blur-sm overflow-hidden">
      <div className="p-6 border-b border-border/50">
        <div className="flex items-center gap-3">
          <div className="p-2 rounded-lg bg-primary/10">
            <History className="h-5 w-5 text-primary" />
          </div>
          <div>
            <h2 className="text-lg font-semibold">Decision History</h2>
            <p className="text-sm text-muted-foreground">Timeline of case decisions</p>
          </div>
        </div>
      </div>

      <div className="p-6">
        <div className="space-y-3">
          {mockDecisions.map((item, index) => {
            const config = decisionConfig[item.decision];
            const Icon = config.icon;

            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
                className="flex items-start gap-3 p-3 rounded-lg bg-muted/30 border border-border/50"
              >
                <div className={cn("p-2 rounded-lg", config.bg)}>
                  <Icon className={cn("h-4 w-4", config.color)} />
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <Badge className={cn("text-xs", config.bg, config.color)}>{item.decision}</Badge>
                    <span className="text-xs text-muted-foreground">{item.time}</span>
                  </div>
                  <p className="text-sm">{item.reason}</p>
                  <div className="flex items-center gap-1 text-xs text-muted-foreground mt-1">
                    <User className="h-3 w-3" />
                    <span>{item.user}</span>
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
