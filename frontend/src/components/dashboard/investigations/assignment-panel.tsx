'use client';

import { motion } from 'framer-motion';
import { User, Calendar, Tag, Flag, CheckCircle } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

interface AssignmentPanelProps {
  case: {
    assignedInvestigator: string;
    priority: string;
    status: string;
  };
}

export function AssignmentPanel({ case: investigationCase }: AssignmentPanelProps) {
  return (
    <div className="sentinel-card border border-border/50 rounded-xl bg-card/50 backdrop-blur-sm overflow-hidden">
      <div className="p-6 border-b border-border/50">
        <div className="flex items-center gap-3">
          <div className="p-2 rounded-lg bg-primary/10">
            <User className="h-5 w-5 text-primary" />
          </div>
          <div>
            <h2 className="text-lg font-semibold">Assignment</h2>
            <p className="text-sm text-muted-foreground">Case assignment and priority</p>
          </div>
        </div>
      </div>

      <div className="p-6 space-y-4">
        <div>
          <label className="text-sm font-medium mb-2 block">Assigned To</label>
          <Input value={investigationCase.assignedInvestigator} className="h-9" />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="text-sm font-medium mb-2 block">Priority</label>
            <Badge className={cn(
              "text-xs",
              investigationCase.priority === 'high' ? 'bg-destructive/10 text-destructive' :
              investigationCase.priority === 'medium' ? 'bg-warning/10 text-warning' :
              'bg-success/10 text-success'
            )}>
              {investigationCase.priority}
            </Badge>
          </div>
          <div>
            <label className="text-sm font-medium mb-2 block">Status</label>
            <Badge className="text-xs bg-primary/10 text-primary">
              {investigationCase.status}
            </Badge>
          </div>
        </div>

        <div>
          <label className="text-sm font-medium mb-2 block">Due Date</label>
          <Input type="date" className="h-9" />
        </div>

        <div className="flex gap-2">
          <Button size="sm" className="flex-1">
            <CheckCircle className="h-4 w-4 mr-2" />
            Update Assignment
          </Button>
          <Button variant="outline" size="sm">
            <Flag className="h-4 w-4 mr-2" />
            Flag Issue
          </Button>
        </div>
      </div>
    </div>
  );
}
