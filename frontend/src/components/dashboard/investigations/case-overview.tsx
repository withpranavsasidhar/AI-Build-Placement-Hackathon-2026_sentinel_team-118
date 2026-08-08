'use client';

import { motion } from 'framer-motion';
import { Package, Store, Tag, AlertTriangle, Shield, FileText } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Badge } from '@/components/ui/badge';

interface CaseOverviewProps {
  case: {
    summary: string;
    description: string;
    affectedProduct: string;
    affectedSeller: string;
    marketplace: string;
    status: string;
    riskLevel: string;
  };
}

export function CaseOverview({ case: investigationCase }: CaseOverviewProps) {
  const riskConfig: Record<string, any> = {
    high: { color: 'text-destructive', bg: 'bg-destructive/10' },
    medium: { color: 'text-warning', bg: 'bg-warning/10' },
    low: { color: 'text-success', bg: 'bg-success/10' },
  };

  const risk = riskConfig[investigationCase.riskLevel];

  return (
    <div className="sentinel-card border border-border/50 rounded-xl bg-card/50 backdrop-blur-sm overflow-hidden">
      <div className="p-6 border-b border-border/50">
        <div className="flex items-center gap-3">
          <div className="p-2 rounded-lg bg-primary/10">
            <FileText className="h-5 w-5 text-primary" />
          </div>
          <div>
            <h2 className="text-lg font-semibold">Case Overview</h2>
            <p className="text-sm text-muted-foreground">Investigation summary and details</p>
          </div>
        </div>
      </div>

      <div className="p-6 space-y-4">
        <div>
          <div className="text-xs text-muted-foreground mb-1">Summary</div>
          <p className="text-sm font-medium">{investigationCase.summary}</p>
        </div>

        <div>
          <div className="text-xs text-muted-foreground mb-1">Description</div>
          <p className="text-sm text-muted-foreground">{investigationCase.description}</p>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="p-3 rounded-lg bg-muted/30 border border-border/50">
            <div className="flex items-center gap-2 mb-1">
              <Package className="h-4 w-4 text-muted-foreground" />
              <span className="text-xs text-muted-foreground">Product</span>
            </div>
            <p className="text-sm font-medium">{investigationCase.affectedProduct}</p>
          </div>
          <div className="p-3 rounded-lg bg-muted/30 border border-border/50">
            <div className="flex items-center gap-2 mb-1">
              <Store className="h-4 w-4 text-muted-foreground" />
              <span className="text-xs text-muted-foreground">Seller</span>
            </div>
            <p className="text-sm font-medium">{investigationCase.affectedSeller}</p>
          </div>
        </div>

        <div className="flex gap-2">
          <Badge className="text-xs">{investigationCase.marketplace}</Badge>
          <Badge className={cn("text-xs", risk.bg, risk.color)}>{investigationCase.riskLevel} Risk</Badge>
        </div>
      </div>
    </div>
  );
}
