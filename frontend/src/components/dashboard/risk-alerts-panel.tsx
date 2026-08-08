'use client';

import { motion } from 'framer-motion';
import { AlertTriangle, Shield, Eye, MessageSquare, User, TrendingUp, X } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';

const alerts = [
  {
    id: 1,
    type: 'counterfeit',
    severity: 'high',
    title: 'Counterfeit Product Detected',
    description: 'Suspicious listing for iPhone 15 Pro Max',
    marketplace: 'Flipkart',
    time: '5 min ago'
  },
  {
    id: 2,
    type: 'fraud',
    severity: 'high',
    title: 'Payment Fraud Pattern',
    description: 'Unusual transaction behavior detected',
    marketplace: 'Amazon',
    time: '12 min ago'
  },
  {
    id: 3,
    type: 'review',
    severity: 'medium',
    title: 'Fake Review Cluster',
    description: '47 suspicious reviews on single product',
    marketplace: 'Flipkart',
    time: '25 min ago'
  },
  {
    id: 4,
    type: 'behavior',
    severity: 'medium',
    title: 'Seller Behavior Anomaly',
    description: 'Rapid price changes detected',
    marketplace: 'Myntra',
    time: '1 hour ago'
  },
  {
    id: 5,
    type: 'counterfeit',
    severity: 'low',
    title: 'Potential Counterfeit',
    description: 'Image similarity match 78%',
    marketplace: 'Amazon',
    time: '2 hours ago'
  },
];

const alertConfig: Record<string, any> = {
  counterfeit: { icon: Eye, color: 'text-destructive', bg: 'bg-destructive/10', border: 'border-destructive/20' },
  fraud: { icon: Shield, color: 'text-destructive', bg: 'bg-destructive/10', border: 'border-destructive/20' },
  review: { icon: MessageSquare, color: 'text-warning', bg: 'bg-warning/10', border: 'border-warning/20' },
  behavior: { icon: User, color: 'text-warning', bg: 'bg-warning/10', border: 'border-warning/20' },
};

const severityConfig: Record<string, any> = {
  high: { badge: 'bg-destructive/10 text-destructive border-destructive/20' },
  medium: { badge: 'bg-warning/10 text-warning border-warning/20' },
  low: { badge: 'bg-success/10 text-success border-success/20' },
};

export function RiskAlertsPanel() {
  return (
    <div className="sentinel-card border border-border/50 rounded-xl bg-card/50 backdrop-blur-sm overflow-hidden">
      <div className="p-4 border-b border-border/50">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <AlertTriangle className="h-5 w-5 text-destructive" />
            <h2 className="font-semibold">Risk Alerts</h2>
          </div>
          <Badge variant="outline" className="text-xs">
            5 Active
          </Badge>
        </div>
      </div>

      <div className="p-2 space-y-1 max-h-[400px] overflow-y-auto">
        {alerts.map((alert, index) => {
          const config = alertConfig[alert.type];
          const Icon = config.icon;
          const severity = severityConfig[alert.severity];
          
          return (
            <motion.div
              key={alert.id}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.05 }}
              className={cn(
                "p-3 rounded-lg border hover:bg-muted/30 transition-colors cursor-pointer",
                config.border
              )}
            >
              <div className="flex items-start gap-3">
                <div className={cn("p-2 rounded-lg", config.bg)}>
                  <Icon className={cn("h-4 w-4", config.color)} />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <h3 className="text-sm font-medium truncate">{alert.title}</h3>
                    <Badge className={cn("text-xs", severity.badge)}>
                      {alert.severity}
                    </Badge>
                  </div>
                  <p className="text-xs text-muted-foreground mb-2 line-clamp-2">
                    {alert.description}
                  </p>
                  <div className="flex items-center gap-2 text-xs text-muted-foreground">
                    <span>{alert.marketplace}</span>
                    <span>•</span>
                    <span>{alert.time}</span>
                  </div>
                </div>
                <Button variant="ghost" size="icon" className="h-6 w-6 shrink-0">
                  <X className="h-3 w-3" />
                </Button>
              </div>
            </motion.div>
          );
        })}
      </div>

      <div className="p-3 border-t border-border/50">
        <Button variant="outline" size="sm" className="w-full">
          View All Alerts
        </Button>
      </div>
    </div>
  );
}