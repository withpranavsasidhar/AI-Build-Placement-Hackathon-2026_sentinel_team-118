'use client';

import { motion } from 'framer-motion';
import { Brain, CheckCircle, AlertTriangle, Shield, XCircle, Lightbulb } from 'lucide-react';
import { cn } from '@/lib/utils';

interface RecommendationPanelProps {
  result: {
    recommendation: string;
    trustScore: number;
    confidenceScore: number;
  };
}

export function RecommendationPanel({ result }: RecommendationPanelProps) {
  const recommendationConfig: Record<string, any> = {
    approve: {
      icon: CheckCircle,
      color: 'text-success',
      bg: 'bg-success/10',
      border: 'border-success/20',
      title: 'Approve Review',
      description: 'Review appears authentic with high confidence'
    },
    monitor: {
      icon: AlertTriangle,
      color: 'text-warning',
      bg: 'bg-warning/10',
      border: 'border-warning/20',
      title: 'Monitor Review',
      description: 'Review requires further investigation'
    },
    escalate: {
      icon: Shield,
      color: 'text-destructive',
      bg: 'bg-destructive/10',
      border: 'border-destructive/20',
      title: 'Escalate for Review',
      description: 'Review shows high-risk indicators'
    },
    reject: {
      icon: XCircle,
      color: 'text-destructive',
      bg: 'bg-destructive/10',
      border: 'border-destructive/20',
      title: 'Reject Review',
      description: 'Review identified as fake or spam'
    },
  };

  const config = recommendationConfig[result.recommendation];
  const Icon = config.icon;

  return (
    <div className="sentinel-card border border-border/50 rounded-xl bg-card/50 backdrop-blur-sm overflow-hidden">
      <div className="p-6 border-b border-border/50">
        <div className="flex items-center gap-3">
          <div className="p-2 rounded-lg bg-primary/10">
            <Brain className="h-5 w-5 text-primary" />
          </div>
          <div>
            <h2 className="text-lg font-semibold">Decision Intelligence</h2>
            <p className="text-sm text-muted-foreground">AI-powered recommendation with reasoning</p>
          </div>
        </div>
      </div>

      <div className="p-6">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className={cn("p-6 rounded-xl border mb-6", config.bg, config.border)}
        >
          <div className="flex items-start gap-4">
            <div className={cn("p-3 rounded-full", config.bg)}>
              <Icon className={cn("h-8 w-8", config.color)} />
            </div>
            <div className="flex-1">
              <h3 className={cn("text-xl font-bold mb-2", config.color)}>{config.title}</h3>
              <p className="text-muted-foreground mb-4">{config.description}</p>
              <div className="flex items-center gap-4 text-sm">
                <div className="flex items-center gap-2">
                  <span className="text-muted-foreground">Confidence:</span>
                  <span className="font-semibold">{result.confidenceScore}%</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-muted-foreground">Trust Score:</span>
                  <span className="font-semibold">{result.trustScore}/100</span>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        <div className="space-y-3">
          <div className="flex items-center gap-2 mb-4">
            <Lightbulb className="h-4 w-4 text-primary" />
            <h4 className="text-sm font-medium">AI Reasoning</h4>
          </div>

          <div className="p-4 rounded-lg bg-muted/30 border border-border/50">
            <div className="space-y-2 text-sm">
              <div className="flex items-start gap-2">
                <div className="h-1.5 w-1.5 rounded-full bg-primary mt-1.5 shrink-0" />
                <p className="text-muted-foreground">Writing patterns consistent with authentic user reviews</p>
              </div>
              <div className="flex items-start gap-2">
                <div className="h-1.5 w-1.5 rounded-full bg-warning mt-1.5 shrink-0" />
                <p className="text-muted-foreground">Moderate AI-generated content probability detected</p>
              </div>
              <div className="flex items-start gap-2">
                <div className="h-1.5 w-1.5 rounded-full bg-success mt-1.5 shrink-0" />
                <p className="text-muted-foreground">No duplicate or spam patterns identified</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}