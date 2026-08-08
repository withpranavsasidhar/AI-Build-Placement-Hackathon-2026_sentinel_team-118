'use client';

import { motion } from 'framer-motion';
import { Bot, Smile, Copy, AlertTriangle, Shield, MessageSquare } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Badge } from '@/components/ui/badge';

interface ReviewInsightsProps {
  result: {
    reviewLength: number;
    language: string;
    sentiment: string;
    writingStyle: string;
    spamProbability: number;
    authenticityScore: number;
    aiGeneratedProbability: number;
    duplicateProbability: number;
    toxicityScore: number;
    insights: any[];
  };
}

export function ReviewInsights({ result }: ReviewInsightsProps) {
  const insightConfig: Record<string, any> = {
    fake: { icon: Bot, color: 'text-warning', bg: 'bg-warning/10' },
    sentiment: { icon: Smile, color: 'text-success', bg: 'bg-success/10' },
    duplicate: { icon: Copy, color: 'text-primary', bg: 'bg-primary/10' },
    toxicity: { icon: AlertTriangle, color: 'text-destructive', bg: 'bg-destructive/10' },
  };

  return (
    <div className="sentinel-card border border-border/50 rounded-xl bg-card/50 backdrop-blur-sm overflow-hidden">
      <div className="p-6 border-b border-border/50">
        <div className="flex items-center gap-3">
          <div className="p-2 rounded-lg bg-primary/10">
            <MessageSquare className="h-5 w-5 text-primary" />
          </div>
          <div>
            <h2 className="text-lg font-semibold">Review Intelligence</h2>
            <p className="text-sm text-muted-foreground">AI-powered review analysis insights</p>
          </div>
        </div>
      </div>

      <div className="p-6">
        {/* Review Metrics */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
          <div className="p-3 rounded-lg bg-muted/30 border border-border/50">
            <div className="text-xs text-muted-foreground mb-1">Length</div>
            <div className="text-sm font-medium">{result.reviewLength} chars</div>
          </div>
          <div className="p-3 rounded-lg bg-muted/30 border border-border/50">
            <div className="text-xs text-muted-foreground mb-1">Language</div>
            <div className="text-sm font-medium">{result.language}</div>
          </div>
          <div className="p-3 rounded-lg bg-muted/30 border border-border/50">
            <div className="text-xs text-muted-foreground mb-1">Sentiment</div>
            <div className="text-sm font-medium capitalize">{result.sentiment}</div>
          </div>
          <div className="p-3 rounded-lg bg-muted/30 border border-border/50">
            <div className="text-xs text-muted-foreground mb-1">Style</div>
            <div className="text-sm font-medium">{result.writingStyle}</div>
          </div>
        </div>

        {/* AI Findings */}
        <div className="space-y-2">
          {result.insights.map((insight, index) => {
            const config = insightConfig[insight.type];
            const Icon = config.icon;

            return (
              <motion.div
                key={insight.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className={cn(
                  "p-3 rounded-lg border flex items-center justify-between",
                  insight.status === 'detected' && "bg-warning/5 border-warning/20",
                  insight.status === 'not-detected' && "bg-success/5 border-success/20"
                )}
              >
                <div className="flex items-center gap-3">
                  <div className={cn("p-2 rounded-lg", config.bg)}>
                    <Icon className={cn("h-4 w-4", config.color)} />
                  </div>
                  <div>
                    <div className="text-sm font-medium">{insight.description}</div>
                    <div className="text-xs text-muted-foreground">Confidence: {insight.confidence}%</div>
                  </div>
                </div>
                <Badge className={cn(
                  "text-xs",
                  insight.status === 'detected' ? "bg-warning/10 text-warning" : "bg-success/10 text-success"
                )}>
                  {insight.status}
                </Badge>
              </motion.div>
            );
          })}
        </div>
      </div>
    </div>
  );
}