'use client';

import { motion } from 'framer-motion';
import { Heart, Shield, AlertTriangle, CheckCircle, TrendingUp, Target, Clock, Brain, FileText } from 'lucide-react';
import { cn } from '@/lib/utils';

const kpiData = [
  { label: 'Marketplace Health', value: '87%', change: '+2.3%', icon: Heart, color: 'text-success', bg: 'bg-success/10' },
  { label: 'Avg Trust Score', value: '76', change: '+1.2%', icon: Shield, color: 'text-primary', bg: 'bg-primary/10' },
  { label: 'Open Investigations', value: '234', change: '-5.1%', icon: AlertTriangle, color: 'text-warning', bg: 'bg-warning/10' },
  { label: 'Resolved Cases', value: '1,892', change: '+12.4%', icon: CheckCircle, color: 'text-success', bg: 'bg-success/10' },
  { label: 'Fraud Detection Rate', value: '94%', change: '+3.2%', icon: Target, color: 'text-primary', bg: 'bg-primary/10' },
  { label: 'Counterfeit Detection', value: '89%', change: '+4.1%', icon: AlertTriangle, color: 'text-destructive', bg: 'bg-destructive/10' },
  { label: 'Review Integrity', value: '92%', change: '+1.8%', icon: FileText, color: 'text-success', bg: 'bg-success/10' },
  { label: 'Avg Resolution Time', value: '2.4d', change: '-8.5%', icon: Clock, color: 'text-warning', bg: 'bg-warning/10' },
  { label: 'AI Accuracy', value: '96%', change: '+2.7%', icon: Brain, color: 'text-primary', bg: 'bg-primary/10' },
  { label: 'Monthly Investigations', value: '3,456', change: '+15.2%', icon: TrendingUp, color: 'text-success', bg: 'bg-success/10' },
];

export function KPICards() {
  return (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
      {kpiData.map((kpi, index) => {
        const Icon = kpi.icon;
        return (
          <motion.div
            key={kpi.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.05 }}
            className="sentinel-card border border-border/50 rounded-xl bg-card/50 backdrop-blur-sm p-4"
          >
            <div className={cn("p-2 rounded-lg w-fit mb-3", kpi.bg)}>
              <Icon className={cn("h-4 w-4", kpi.color)} />
            </div>
            <div className="text-2xl font-bold mb-1">{kpi.value}</div>
            <div className="text-xs text-muted-foreground mb-2">{kpi.label}</div>
            <div className={cn("text-xs font-medium", kpi.change.startsWith('+') ? 'text-success' : 'text-destructive')}>
              {kpi.change}
            </div>
          </motion.div>
        );
      })}
    </div>
  );
}
