'use client';

import { motion } from 'framer-motion';
import { Shield, AlertTriangle, Clock, User, Store, Calendar, TrendingUp, FileText, Tag, Download, Share2, MoreVertical } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';

interface InvestigationHeaderProps {
  case: {
    id: string;
    marketplace: string;
    priority: string;
    status: string;
    assignedInvestigator: string;
    createdDate: string;
    lastUpdated: string;
    trustScore: number;
    evidenceScore: number;
    riskLevel: string;
  };
}

export function InvestigationHeader({ case: investigationCase }: InvestigationHeaderProps) {
  const priorityConfig: Record<string, any> = {
    high: { color: 'text-destructive', bg: 'bg-destructive/10', border: 'border-destructive/20' },
    medium: { color: 'text-warning', bg: 'bg-warning/10', border: 'border-warning/20' },
    low: { color: 'text-success', bg: 'bg-success/10', border: 'border-success/20' },
  };

  const statusConfig: Record<string, any> = {
    'in-progress': { color: 'text-primary', bg: 'bg-primary/10', border: 'border-primary/20' },
    pending: { color: 'text-muted-foreground', bg: 'bg-muted', border: 'border-border/50' },
    completed: { color: 'text-success', bg: 'bg-success/10', border: 'border-success/20' },
    escalated: { color: 'text-destructive', bg: 'bg-destructive/10', border: 'border-destructive/20' },
  };

  const priority = priorityConfig[investigationCase.priority];
  const status = statusConfig[investigationCase.status];

  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
      <div className="sentinel-card border border-border/50 rounded-xl bg-card/50 backdrop-blur-sm overflow-hidden">
        <div className="p-6">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
            {/* Case Info */}
            <div className="flex-1">
              <div className="flex items-center gap-3 mb-4">
                <div className="p-2 rounded-lg bg-primary/10">
                  <FileText className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <h2 className="text-xl font-bold">{investigationCase.id}</h2>
                  <p className="text-sm text-muted-foreground">Counterfeit Investigation</p>
                </div>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="flex items-center gap-2">
                  <Store className="h-4 w-4 text-muted-foreground" />
                  <div>
                    <div className="text-xs text-muted-foreground">Marketplace</div>
                    <div className="text-sm font-medium">{investigationCase.marketplace}</div>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <User className="h-4 w-4 text-muted-foreground" />
                  <div>
                    <div className="text-xs text-muted-foreground">Investigator</div>
                    <div className="text-sm font-medium">{investigationCase.assignedInvestigator}</div>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <Calendar className="h-4 w-4 text-muted-foreground" />
                  <div>
                    <div className="text-xs text-muted-foreground">Created</div>
                    <div className="text-sm font-medium">{investigationCase.createdDate}</div>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <Clock className="h-4 w-4 text-muted-foreground" />
                  <div>
                    <div className="text-xs text-muted-foreground">Updated</div>
                    <div className="text-sm font-medium">{investigationCase.lastUpdated}</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Scores & Status */}
            <div className="flex flex-col lg:flex-row gap-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="p-4 rounded-lg bg-muted/30 border border-border/50 text-center">
                  <div className="text-xs text-muted-foreground mb-1">Trust Score</div>
                  <div className="text-2xl font-bold text-primary">{investigationCase.trustScore}</div>
                </div>
                <div className="p-4 rounded-lg bg-muted/30 border border-border/50 text-center">
                  <div className="text-xs text-muted-foreground mb-1">Evidence Score</div>
                  <div className="text-2xl font-bold text-success">{investigationCase.evidenceScore}</div>
                </div>
              </div>

              <div className="flex gap-2">
                <Badge className={cn("text-xs", priority.bg, priority.border, priority.color)}>
                  {investigationCase.priority} Priority
                </Badge>
                <Badge className={cn("text-xs", status.bg, status.border, status.color)}>
                  {investigationCase.status}
                </Badge>
              </div>
            </div>
          </div>

          {/* Quick Actions */}
          <div className="px-6 pb-6 pt-0 border-t border-border/50 flex gap-2">
            <Button variant="outline" size="sm">
              <Download className="h-4 w-4 mr-2" />
              Export
            </Button>
            <Button variant="outline" size="sm">
              <Share2 className="h-4 w-4 mr-2" />
              Share
            </Button>
            <Button variant="outline" size="sm">
              <MoreVertical className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
