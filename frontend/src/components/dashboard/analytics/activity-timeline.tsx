'use client';

import { motion } from 'framer-motion';
import { Clock, FileText, AlertTriangle, CheckCircle, Brain } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Badge } from '@/components/ui/badge';

const activityData = [
  { id: 1, type: 'investigation', title: 'New case created', time: '5 min ago', user: 'System' },
  { id: 2, type: 'ai', title: 'AI decision updated', time: '15 min ago', user: 'AI System' },
  { id: 3, type: 'report', title: 'Executive report generated', time: '1 hour ago', user: 'Admin' },
  { id: 4, type: 'alert', title: 'High risk alert triggered', time: '2 hours ago', user: 'System' },
  { id: 5, type: 'resolution', title: 'Case resolved', time: '3 hours ago', user: 'John Doe' },
];

const typeConfig: Record<string, any> = {
  investigation: { icon: FileText, color: 'text-primary', bg: 'bg-primary/10' },
  ai: { icon: Brain, color: 'text-warning', bg: 'bg-warning/10' },
  report: { icon: FileText, color: 'text-success', bg: 'bg-success/10' },
  alert: { icon: AlertTriangle, color: 'text-destructive', bg: 'bg-destructive/10' },
  resolution: { icon: CheckCircle, color: 'text-success', bg: 'bg-success/10' },
};

export function ActivityTimeline() {
  return (
    <div className="sentinel-card border border-border/50 rounded-xl bg-card/50 backdrop-blur-sm overflow-hidden">
      <div className="p-6 border-b border-border/50">
        <div className="flex items-center gap-3">
          <div className="p-2 rounded-lg bg-primary/10">
            <Clock className="h-5 w-5 text-primary" />
          </div>
          <div>
            <h2 className="text-lg font-semibold">Recent Activity</h2>
            <p className="text-sm text-muted-foreground">Latest system events</p>
          </div>
        </div>
      </div>

      <div className="p-6">
        <div className="space-y-3">
          {activityData.map((item, index) => {
            const config = typeConfig[item.type];
            const Icon = config.icon;
            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
                className="relative pl-6 pb-4 border-l-2 border-border/30 last:border-0"
              >
                <div className="absolute left-0 top-0 w-2 h-2 rounded-full bg-primary -translate-x-[4px] border-2 border-background" />
                <div className="p-3 rounded-lg bg-muted/30 border border-border/50">
                  <div className="flex items-center gap-2 mb-1">
                    <div className={cn("p-1 rounded-lg", config.bg)}>
                      <Icon className={cn("h-3 w-3", config.color)} />
                    </div>
                    <span className="text-sm font-medium">{item.title}</span>
                  </div>
                  <div className="flex items-center gap-2 text-xs text-muted-foreground">
                    <span>{item.user}</span>
                    <span>•</span>
                    <span>{item.time}</span>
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
