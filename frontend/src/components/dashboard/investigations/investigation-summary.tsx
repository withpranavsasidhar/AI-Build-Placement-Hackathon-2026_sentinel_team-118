'use client';

import { motion } from 'framer-motion';
import { FileText, Download, Share2, Printer, CheckCircle, Clock, User, Shield, AlertTriangle } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';

interface InvestigationSummaryProps {
  case: {
    id: string;
    status: string;
    trustScore: number;
    evidenceScore: number;
    riskLevel: string;
    createdDate: string;
    lastUpdated: string;
  };
}

export function InvestigationSummary({ case: investigationCase }: InvestigationSummaryProps) {
  const statusConfig: Record<string, any> = {
    'in-progress': { color: 'text-primary', bg: 'bg-primary/10', icon: Clock },
    completed: { color: 'text-success', bg: 'bg-success/10', icon: CheckCircle },
    escalated: { color: 'text-destructive', bg: 'bg-destructive/10', icon: AlertTriangle },
  };

  const status = statusConfig[investigationCase.status];
  const StatusIcon = status.icon;

  return (
    <div className="sentinel-card border border-border/50 rounded-xl bg-card/50 backdrop-blur-sm overflow-hidden">
      <div className="p-6 border-b border-border/50">
        <div className="flex items-center gap-3">
          <div className="p-2 rounded-lg bg-primary/10">
            <FileText className="h-5 w-5 text-primary" />
          </div>
          <div>
            <h2 className="text-lg font-semibold">Investigation Summary</h2>
            <p className="text-sm text-muted-foreground">Case overview and actions</p>
          </div>
        </div>
      </div>

      <div className="p-6 space-y-4">
        <div className="grid grid-cols-2 gap-4">
          <div className="p-4 rounded-lg bg-muted/30 border border-border/50">
            <div className="flex items-center gap-2 mb-2">
              <Shield className="h-4 w-4 text-muted-foreground" />
              <span className="text-xs text-muted-foreground">Trust Score</span>
            </div>
            <div className="text-2xl font-bold text-primary">{investigationCase.trustScore}</div>
          </div>
          <div className="p-4 rounded-lg bg-muted/30 border border-border-50">
            <div className="flex items-center gap-2 mb-2">
              <Shield className="h-4 w-4 text-muted-foreground" />
              <span className="text-xs text-muted-foreground">Evidence Score</span>
            </div>
            <div className="text-2xl font-bold text-success">{investigationCase.evidenceScore}</div>
          </div>
        </div>

        <div className="flex items-center gap-4 text-sm">
          <div className="flex items-center gap-2">
            <StatusIcon className={cn("h-4 w-4", status.color)} />
            <span className="text-muted-foreground">Status:</span>
            <Badge className={cn("text-xs", status.bg, status.color)}>{investigationCase.status}</Badge>
          </div>
          <div className="flex items-center gap-2">
            <Clock className="h-4 w-4 text-muted-foreground" />
            <span className="text-muted-foreground">Created:</span>
            <span className="font-medium">{investigationCase.createdDate}</span>
          </div>
        </div>

        <div className="flex gap-2">
          <Button variant="outline" size="sm" className="flex-1">
            <Download className="h-4 w-4 mr-2" />
            Export Report
          </Button>
          <Button variant="outline" size="sm" className="flex-1">
            <Share2 className="h-4 w-4 mr-2" />
            Share
          </Button>
          <Button variant="outline" size="sm" className="flex-1">
            <Printer className="h-4 w-4 mr-2" />
            Print
          </Button>
        </div>
      </div>
    </div>
  );
}
