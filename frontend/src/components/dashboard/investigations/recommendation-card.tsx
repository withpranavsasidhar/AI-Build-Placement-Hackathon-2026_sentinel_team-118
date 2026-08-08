'use client';

import { motion } from 'framer-motion';
import { Brain, CheckCircle, AlertTriangle, XCircle, Lightbulb, ChevronDown, ChevronUp, Shield } from 'lucide-react';
import { useState } from 'react';
import { cn } from '@/lib/utils';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';

interface RecommendationCardProps {
  recommendation: 'approve' | 'monitor' | 'escalate' | 'reject';
  confidence: number;
  reasoning: string[];
  confidenceBreakdown?: {
    evidence: number;
    patterns: number;
    context: number;
  };
}

export function RecommendationCard({ recommendation, confidence, reasoning, confidenceBreakdown }: RecommendationCardProps) {
  const [isExpanded, setIsExpanded] = useState(false);

  const config: Record<string, any> = {
    approve: {
      icon: CheckCircle,
      color: 'text-success',
      bg: 'bg-success/10',
      border: 'border-success/20',
      title: 'Approve Case',
      description: 'Evidence supports authenticity with high confidence'
    },
    monitor: {
      icon: AlertTriangle,
      color: 'text-warning',
      bg: 'bg-warning/10',
      border: 'border-warning/20',
      title: 'Monitor Case',
      description: 'Requires continued observation and investigation'
    },
    escalate: {
      icon: Shield,
      color: 'text-destructive',
      bg: 'bg-destructive/10',
      border: 'border-destructive/20',
      title: 'Escalate Case',
      description: 'High-risk indicators requiring senior review'
    },
    reject: {
      icon: XCircle,
      color: 'text-destructive',
      bg: 'bg-destructive/10',
      border: 'border-destructive/20',
      title: 'Reject Case',
      description: 'Clear evidence of policy violation'
    },
  };

  const recommendationConfig = config[recommendation];
  const Icon = recommendationConfig.icon;

  return (
    <div className="sentinel-card border border-border/50 rounded-xl bg-card/50 backdrop-blur-sm overflow-hidden">
      <div className="p-6 border-b border-border-50">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-lg bg-primary/10">
              <Brain className="h-5 w-5 text-primary" />
            </div>
            <div>
              <h2 className="text-lg font-semibold">AI Recommendation</h2>
              <p className="text-sm text-muted-foreground">Explainable decision intelligence</p>
            </div>
          </div>
          <Button
            variant="ghost"
            size="icon"
            className="h-6 w-6"
            onClick={() => setIsExpanded(!isExpanded)}
          >
            {isExpanded ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
          </Button>
        </div>
      </div>

      <div className="p-6">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className={cn("p-6 rounded-xl border mb-4", recommendationConfig.bg, recommendationConfig.border)}
        >
          <div className="flex items-start gap-4">
            <div className={cn("p-3 rounded-full", recommendationConfig.bg)}>
              <Icon className={cn("h-8 w-8", recommendationConfig.color)} />
            </div>
            <div className="flex-1">
              <h3 className={cn("text-xl font-bold mb-2", recommendationConfig.color)}>
                {recommendationConfig.title}
              </h3>
              <p className="text-muted-foreground mb-4">{recommendationConfig.description}</p>
              <div className="flex items-center gap-4 text-sm">
                <div className="flex items-center gap-2">
                  <span className="text-muted-foreground">Confidence:</span>
                  <span className="font-semibold">{confidence}%</span>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {isExpanded && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            className="space-y-4"
          >
            <div>
              <div className="flex items-center gap-2 mb-3">
                <Lightbulb className="h-4 w-4 text-warning" />
                <span className="text-sm font-medium">AI Reasoning</span>
              </div>
              <div className="space-y-2">
                {reasoning.map((point, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className="flex items-start gap-2 text-sm p-3 rounded-lg bg-muted/30 border border-border/50"
                  >
                    <div className="h-1.5 w-1.5 rounded-full bg-primary mt-1.5 shrink-0" />
                    <p className="text-muted-foreground">{point}</p>
                  </motion.div>
                ))}
              </div>
            </div>

            {confidenceBreakdown && (
              <div className="p-4 rounded-lg bg-muted/30 border border-border/50">
                <div className="text-sm font-medium mb-3">Confidence Breakdown</div>
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Evidence</span>
                    <span className="font-medium">{confidenceBreakdown.evidence}%</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Patterns</span>
                    <span className="font-medium">{confidenceBreakdown.patterns}%</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Context</span>
                    <span className="font-medium">{confidenceBreakdown.context}%</span>
                  </div>
                </div>
              </div>
            )}
          </motion.div>
        )}
      </div>
    </div>
  );
}
