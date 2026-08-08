'use client';

import { motion } from 'framer-motion';
import { Brain, Lightbulb, AlertTriangle, TrendingUp, Target, Shield } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Badge } from '@/components/ui/badge';

const aiInsights = [
  { type: 'pattern', title: 'Emerging Fraud Pattern', description: 'New counterfeit method detected in electronics category', confidence: 87, icon: AlertTriangle },
  { type: 'hotspot', title: 'Counterfeit Hotspot', description: 'Increased activity in South India marketplace', confidence: 92, icon: Target },
  { type: 'spam', title: 'Review Spam Trend', description: 'AI-generated reviews increased by 15% this month', confidence: 78, icon: Lightbulb },
  { type: 'behavior', title: 'Behavioral Anomaly', description: 'Seller behavior patterns indicating coordinated fraud', confidence: 84, icon: Brain },
];

const typeConfig: Record<string, any> = {
  pattern: { color: 'text-destructive', bg: 'bg-destructive/10' },
  hotspot: { color: 'text-warning', bg: 'bg-warning/10' },
  spam: { color: 'text-primary', bg: 'bg-primary/10' },
  behavior: { color: 'text-success', bg: 'bg-success/10' },
};

export function AIInsightsPanel() {
  return (
    <div className="sentinel-card border border-border/50 rounded-xl bg-card/50 backdrop-blur-sm overflow-hidden">
      <div className="p-6 border-b border-border/50">
        <div className="flex items-center gap-3">
          <div className="p-2 rounded-lg bg-primary/10">
            <Brain className="h-5 w-5 text-primary" />
          </div>
          <div>
            <h2 className="text-lg font-semibold">AI Insights</h2>
            <p className="text-sm text-muted-foreground">Executive intelligence and recommendations</p>
          </div>
        </div>
      </div>

      <div className="p-6">
        <div className="space-y-3">
          {aiInsights.map((insight, index) => {
            const config = typeConfig[insight.type];
            const Icon = insight.icon;
            return (
              <motion.div
                key={insight.title}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className={cn("p-4 rounded-lg border", config.bg, "border-transparent")}
              >
                <div className="flex items-start gap-3">
                  <div className={cn("p-2 rounded-lg", config.bg)}>
                    <Icon className={cn("h-4 w-4", config.color)} />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-1">
                      <h3 className="text-sm font-medium">{insight.title}</h3>
                      <Badge className={cn("text-xs", config.bg, config.color)}>{insight.confidence}%</Badge>
                    </div>
                    <p className="text-xs text-muted-foreground">{insight.description}</p>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        <div className="mt-4 p-4 rounded-lg bg-muted/30 border border-border/50">
          <div className="flex items-center gap-2 mb-2">
            <Shield className="h-4 w-4 text-primary" />
            <span className="text-sm font-medium">Executive Recommendation</span>
          </div>
          <p className="text-xs text-muted-foreground">
            Increase monitoring in electronics category and implement additional verification for South India sellers
          </p>
        </div>
      </div>
    </div>
  );
}
