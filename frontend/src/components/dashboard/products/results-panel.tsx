'use client';

import { motion } from 'framer-motion';
import { Shield, AlertTriangle, CheckCircle, Clock, Package, Store, Timer } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';

interface ResultsPanelProps {
  result: {
    id: string;
    productName: string;
    category: string;
    brand: string;
    marketplace: string;
    analysisTime: string;
    trustScore: number;
    confidenceScore: number;
    riskLevel: 'low' | 'medium' | 'high';
    authenticityStatus: 'authentic' | 'suspicious' | 'counterfeit';
    recommendation: 'approve' | 'monitor' | 'escalate' | 'reject';
    findings: any[];
  };
}

export function ResultsPanel({ result }: ResultsPanelProps) {
  const riskConfig = {
    low: { color: 'text-success', bg: 'bg-success/10', border: 'border-success/20', icon: CheckCircle },
    medium: { color: 'text-warning', bg: 'bg-warning/10', border: 'border-warning/20', icon: AlertTriangle },
    high: { color: 'text-destructive', bg: 'bg-destructive/10', border: 'border-destructive/20', icon: AlertTriangle },
  };

  const authenticityConfig = {
    authentic: { color: 'text-success', bg: 'bg-success/10', border: 'border-success/20' },
    suspicious: { color: 'text-warning', bg: 'bg-warning/10', border: 'border-warning/20' },
    counterfeit: { color: 'text-destructive', bg: 'bg-destructive/10', border: 'border-destructive/20' },
  };

  const recommendationConfig = {
    approve: { color: 'text-success', bg: 'bg-success/10', border: 'border-success/20', label: 'Approve' },
    monitor: { color: 'text-warning', bg: 'bg-warning/10', border: 'border-warning/20', label: 'Monitor' },
    escalate: { color: 'text-destructive', bg: 'bg-destructive/10', border: 'border-destructive/20', label: 'Escalate' },
    reject: { color: 'text-destructive', bg: 'bg-destructive/10', border: 'border-destructive/20', label: 'Reject' },
  };

  const risk = riskConfig[result.riskLevel];
  const authenticity = authenticityConfig[result.authenticityStatus];
  const recommendation = recommendationConfig[result.recommendation];
  const RiskIcon = risk.icon;

  return (
    <div className="sentinel-card border border-border/50 rounded-xl bg-card/50 backdrop-blur-sm overflow-hidden">
      <div className="p-6 border-b border-border/50">
        <div className="flex items-center gap-3 mb-4">
          <div className="p-2 rounded-lg bg-primary/10">
            <Shield className="h-5 w-5 text-primary" />
          </div>
          <div>
            <h2 className="text-lg font-semibold">Trust Assessment Results</h2>
            <p className="text-sm text-muted-foreground">AI-powered counterfeit detection analysis</p>
          </div>
        </div>
      </div>

      <div className="p-6">
        {/* Product Information */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
          <div className="p-3 rounded-lg bg-muted/30 border border-border/50">
            <div className="flex items-center gap-2 mb-1">
              <Package className="h-4 w-4 text-muted-foreground" />
              <span className="text-xs text-muted-foreground">Product</span>
            </div>
            <p className="text-sm font-medium truncate">{result.productName}</p>
          </div>
          <div className="p-3 rounded-lg bg-muted/30 border border-border/50">
            <div className="flex items-center gap-2 mb-1">
              <Store className="h-4 w-4 text-muted-foreground" />
              <span className="text-xs text-muted-foreground">Marketplace</span>
            </div>
            <p className="text-sm font-medium">{result.marketplace}</p>
          </div>
          <div className="p-3 rounded-lg bg-muted/30 border border-border/50">
            <div className="flex items-center gap-2 mb-1">
              <Timer className="h-4 w-4 text-muted-foreground" />
              <span className="text-xs text-muted-foreground">Analysis Time</span>
            </div>
            <p className="text-sm font-medium">{result.analysisTime}</p>
          </div>
          <div className="p-3 rounded-lg bg-muted/30 border border-border/50">
            <div className="flex items-center gap-2 mb-1">
              <Clock className="h-4 w-4 text-muted-foreground" />
              <span className="text-xs text-muted-foreground">Analysis ID</span>
            </div>
            <p className="text-sm font-medium">{result.id}</p>
          </div>
        </div>

        {/* Trust Scores */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
          {/* Trust Score */}
          <div className="p-4 rounded-lg bg-muted/30 border border-border/50">
            <div className="flex items-center justify-between mb-3">
              <span className="text-sm font-medium">Trust Score</span>
              <span className="text-2xl font-bold text-primary">{result.trustScore}/100</span>
            </div>
            <Progress value={result.trustScore} className="h-2" />
            <div className="flex justify-between mt-2 text-xs text-muted-foreground">
              <span>Low Risk</span>
              <span>High Risk</span>
            </div>
          </div>

          {/* Confidence Score */}
          <div className="p-4 rounded-lg bg-muted/30 border border-border/50">
            <div className="flex items-center justify-between mb-3">
              <span className="text-sm font-medium">AI Confidence</span>
              <span className="text-2xl font-bold text-success">{result.confidenceScore}%</span>
            </div>
            <Progress value={result.confidenceScore} className="h-2" />
            <div className="flex justify-between mt-2 text-xs text-muted-foreground">
              <span>Low Confidence</span>
              <span>High Confidence</span>
            </div>
          </div>
        </div>

        {/* Risk Assessment */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
          <div className={cn("p-4 rounded-lg border", risk.bg, risk.border)}>
            <div className="flex items-center gap-2 mb-2">
              <RiskIcon className={cn("h-5 w-5", risk.color)} />
              <span className="text-sm font-medium">Risk Level</span>
            </div>
            <p className={cn("text-xl font-bold capitalize", risk.color)}>
              {result.riskLevel}
            </p>
          </div>

          <div className={cn("p-4 rounded-lg border", authenticity.bg, authenticity.border)}>
            <div className="flex items-center gap-2 mb-2">
              <Shield className={cn("h-5 w-5", authenticity.color)} />
              <span className="text-sm font-medium">Authenticity</span>
            </div>
            <p className={cn("text-xl font-bold capitalize", authenticity.color)}>
              {result.authenticityStatus}
            </p>
          </div>

          <div className={cn("p-4 rounded-lg border", recommendation.bg, recommendation.border)}>
            <div className="flex items-center gap-2 mb-2">
              <AlertTriangle className={cn("h-5 w-5", recommendation.color)} />
              <span className="text-sm font-medium">Recommendation</span>
            </div>
            <p className={cn("text-xl font-bold", recommendation.color)}>
              {recommendation.label}
            </p>
          </div>
        </div>

        {/* AI Findings */}
        <div>
          <h3 className="text-sm font-medium mb-3">AI Findings</h3>
          <div className="space-y-2">
            {result.findings.map((finding, index) => (
              <motion.div
                key={finding.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className={cn(
                  "p-3 rounded-lg border flex items-center justify-between",
                  finding.status === 'detected' && "bg-destructive/5 border-destructive/20",
                  finding.status === 'not-detected' && "bg-success/5 border-success/20",
                  finding.status === 'inconclusive' && "bg-warning/5 border-warning/20"
                )}
              >
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <Badge className={cn(
                      "text-xs",
                      finding.status === 'detected' && "bg-destructive/10 text-destructive",
                      finding.status === 'not-detected' && "bg-success/10 text-success",
                      finding.status === 'inconclusive' && "bg-warning/10 text-warning"
                    )}>
                      {finding.status}
                    </Badge>
                    <span className="text-sm font-medium">{finding.description}</span>
                  </div>
                  <div className="text-xs text-muted-foreground">
                    Confidence: {finding.confidence}%
                  </div>
                </div>
                <div className="ml-4">
                  <div className="h-2 w-16 bg-muted rounded-full overflow-hidden">
                    <div
                      className={cn(
                        "h-full rounded-full",
                        finding.confidence >= 70 ? "bg-destructive" :
                        finding.confidence >= 40 ? "bg-warning" : "bg-success"
                      )}
                      style={{ width: `${finding.confidence}%` }}
                    />
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}