'use client';

import { motion } from 'framer-motion';
import { Shield, CheckCircle, AlertTriangle, XCircle, TrendingUp, Brain } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';

interface TrustDecisionPanelProps {
  case: {
    trustScore: number;
    evidenceScore: number;
    riskLevel: string;
  };
}

export function TrustDecisionPanel({ case: investigationCase }: TrustDecisionPanelProps) {
  const riskConfig: Record<string, any> = {
    high: { color: 'text-destructive', bg: 'bg-destructive/10', border: 'border-destructive/20', icon: AlertTriangle },
    medium: { color: 'text-warning', bg: 'bg-warning/10', border: 'border-warning/20', icon: AlertTriangle },
    low: { color: 'text-success', bg: 'bg-success/10', border: 'border-success/20', icon: CheckCircle },
  };

  const risk = riskConfig[investigationCase.riskLevel];
  const RiskIcon = risk.icon;

  return (
    <div className="sentinel-card border border-border/50 rounded-xl bg-card/50 backdrop-blur-sm overflow-hidden">
      <div className="p-6 border-b border-border/50">
        <div className="flex items-center gap-3">
          <div className="p-2 rounded-lg bg-primary/10">
            <Shield className="h-5 w-5 text-primary" />
          </div>
          <div>
            <h2 className="text-lg font-semibold">Trust Decision</h2>
            <p className="text-sm text-muted-foreground">AI-powered trust assessment</p>
          </div>
        </div>
      </div>

      <div className="p-6 space-y-4">
        <div className="grid grid-cols-2 gap-4">
          <div className="p-4 rounded-lg bg-muted/30 border border-border/50">
            <div className="text-xs text-muted-foreground mb-2">Trust Score</div>
            <div className="text-2xl font-bold text-primary">{investigationCase.trustScore}</div>
            <Progress value={investigationCase.trustScore} className="h-2 mt-2" />
          </div>
          <div className="p-4 rounded-lg bg-muted/30 border border-border/50">
            <div className="text-xs text-muted-foreground mb-2">Evidence Score</div>
            <div className="text-2xl font-bold text-success">{investigationCase.evidenceScore}</div>
            <Progress value={investigationCase.evidenceScore} className="h-2 mt-2" />
          </div>
        </div>

        <div className={cn("p-4 rounded-lg border", risk.bg, risk.border)}>
          <div className="flex items-center gap-2 mb-2">
            <RiskIcon className={cn("h-5 w-5", risk.color)} />
            <span className="text-sm font-medium">Risk Level</span>
          </div>
          <p className={cn("text-xl font-bold capitalize", risk.color)}>{investigationCase.riskLevel}</p>
        </div>

        <div className="space-y-2">
          <div className="flex items-center gap-2 mb-3">
            <Brain className="h-4 w-4 text-primary" />
            <span className="text-sm font-medium">AI Recommendation</span>
          </div>
          <div className="grid grid-cols-2 gap-2">
            <Button variant="outline" size="sm" className="justify-start">
              <CheckCircle className="h-4 w-4 mr-2 text-success" />
              Approve
            </Button>
            <Button variant="outline" size="sm" className="justify-start">
              <AlertTriangle className="h-4 w-4 mr-2 text-warning" />
              Monitor
            </Button>
            <Button variant="outline" size="sm" className="justify-start">
              <TrendingUp className="h-4 w-4 mr-2 text-destructive" />
              Escalate
            </Button>
            <Button variant="outline" size="sm" className="justify-start">
              <XCircle className="h-4 w-4 mr-2 text-destructive" />
              Reject
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
