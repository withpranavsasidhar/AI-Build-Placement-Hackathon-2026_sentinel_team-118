'use client';

import { motion } from 'framer-motion';
import { Shield, AlertTriangle, CheckCircle, TrendingUp } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Progress } from '@/components/ui/progress';
import { Badge } from '@/components/ui/badge';

interface TrustAssessmentProps {
  result: {
    spamProbability: number;
    authenticityScore: number;
    riskLevel: string;
    trustScore: number;
    confidenceScore: number;
  };
}

export function TrustAssessment({ result }: TrustAssessmentProps) {
  const riskConfig: Record<string, any> = {
    low: { color: 'text-success', bg: 'bg-success/10', border: 'border-success/20', icon: CheckCircle },
    medium: { color: 'text-warning', bg: 'bg-warning/10', border: 'border-warning/20', icon: AlertTriangle },
    high: { color: 'text-destructive', bg: 'bg-destructive/10', border: 'border-destructive/20', icon: AlertTriangle },
  };

  const risk = riskConfig[result.riskLevel];
  const RiskIcon = risk.icon;

  return (
    <div className="sentinel-card border border-border/50 rounded-xl bg-card/50 backdrop-blur-sm overflow-hidden">
      <div className="p-6 border-b border-border/50">
        <div className="flex items-center gap-3">
          <div className="p-2 rounded-lg bg-primary/10">
            <Shield className="h-5 w-5 text-primary" />
          </div>
          <div>
            <h2 className="text-lg font-semibold">Trust Assessment</h2>
            <p className="text-sm text-muted-foreground">AI-powered credibility evaluation</p>
          </div>
        </div>
      </div>

      <div className="p-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
          <div className="p-4 rounded-lg bg-muted/30 border border-border/50">
            <div className="flex items-center justify-between mb-3">
              <span className="text-sm font-medium">Trust Score</span>
              <span className="text-2xl font-bold text-primary">{result.trustScore}/100</span>
            </div>
            <Progress value={result.trustScore} className="h-2" />
          </div>

          <div className="p-4 rounded-lg bg-muted/30 border border-border/50">
            <div className="flex items-center justify-between mb-3">
              <span className="text-sm font-medium">Confidence</span>
              <span className="text-2xl font-bold text-success">{result.confidenceScore}%</span>
            </div>
            <Progress value={result.confidenceScore} className="h-2" />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className={cn("p-4 rounded-lg border", risk.bg, risk.border)}>
            <div className="flex items-center gap-2 mb-2">
              <RiskIcon className={cn("h-5 w-5", risk.color)} />
              <span className="text-sm font-medium">Risk Level</span>
            </div>
            <p className={cn("text-xl font-bold capitalize", risk.color)}>{result.riskLevel}</p>
          </div>

          <div className="p-4 rounded-lg bg-muted/30 border border-border/50">
            <div className="text-xs text-muted-foreground mb-1">Spam Probability</div>
            <p className="text-xl font-bold">{result.spamProbability}%</p>
          </div>

          <div className="p-4 rounded-lg bg-muted/30 border border-border/50">
            <div className="text-xs text-muted-foreground mb-1">Authenticity</div>
            <p className="text-xl font-bold">{result.authenticityScore}%</p>
          </div>
        </div>
      </div>
    </div>
  );
}