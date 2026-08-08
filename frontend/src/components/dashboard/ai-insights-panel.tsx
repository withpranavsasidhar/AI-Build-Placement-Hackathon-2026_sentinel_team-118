'use client';

import { motion } from 'framer-motion';
import { Brain, TrendingUp, AlertTriangle, Eye, MessageSquare, ChevronRight } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Badge } from '@/components/ui/badge';

const insights = [
  {
    type: 'risk',
    icon: AlertTriangle,
    color: 'text-destructive',
    bg: 'bg-destructive/10',
    title: 'Emerging Counterfeit Pattern',
    description: 'New image manipulation technique detected in electronics category',
    impact: 'high'
  },
  {
    type: 'trend',
    icon: TrendingUp,
    color: 'text-warning',
    bg: 'bg-warning/10',
    title: 'Review Spam Surge',
    description: '34% increase in AI-generated reviews in fashion category',
    impact: 'medium'
  },
  {
    type: 'insight',
    icon: Eye,
    color: 'text-primary',
    bg: 'bg-primary/10',
    title: 'Seller Behavior Anomaly',
    description: 'Coordinated price manipulation detected across 12 sellers',
    impact: 'high'
  },
  {
    type: 'review',
    icon: MessageSquare,
    color: 'text-success',
    bg: 'bg-success/10',
    title: 'Review Integrity Improvement',
    description: 'Trust score improved by 12% after recent interventions',
    impact: 'low'
  },
];

const impactConfig: Record<string, string> = {
  high: 'bg-destructive/10 text-destructive border-destructive/20',
  medium: 'bg-warning/10 text-warning border-warning/20',
  low: 'bg-success/10 text-success border-success/20',
};

export function AIInsightsPanel() {
  return (
    <div className="sentinel-card border border-border/50 rounded-xl bg-card/50 backdrop-blur-sm overflow-hidden">
      <div className="p-4 border-b border-border/50">
        <div className="flex items-center gap-2">
          <Brain className="h-5 w-5 text-primary" />
          <h2 className="font-semibold">AI Insights</h2>
        </div>
      </div>

      <div className="p-3 space-y-2 max-h-[350px] overflow-y-auto">
        {insights.map((insight, index) => {
          const Icon = insight.icon;
          const impact = impactConfig[insight.impact];
          
          return (
            <motion.div
              key={insight.title}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
              className="p-3 rounded-lg bg-muted/30 border border-border/30 hover:bg-muted/50 transition-colors cursor-pointer"
            >
              <div className="flex items-start gap-3">
                <div className={cn("p-2 rounded-lg", insight.bg)}>
                  <Icon className={cn("h-4 w-4", insight.color)} />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <h3 className="text-sm font-medium">{insight.title}</h3>
                    <Badge className={cn("text-xs", impact)}>
                      {insight.impact}
                    </Badge>
                  </div>
                  <p className="text-xs text-muted-foreground line-clamp-2">
                    {insight.description}
                  </p>
                </div>
                <ChevronRight className="h-4 w-4 text-muted-foreground shrink-0" />
              </div>
            </motion.div>
          );
        })}
      </div>

      <div className="p-3 border-t border-border/50">
        <button className="w-full text-sm text-primary hover:underline flex items-center justify-center gap-1">
          View All Insights
          <ChevronRight className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}