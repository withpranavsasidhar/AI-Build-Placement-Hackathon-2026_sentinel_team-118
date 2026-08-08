'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { FileText, User, Download, Share2, AlertCircle, CheckCircle } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';

interface InvestigatorPanelProps {
  result: {
    id: string;
    productName: string;
  };
}

export function InvestigatorPanel({ result }: InvestigatorPanelProps) {
  const [notes, setNotes] = useState('');
  const [assignedTo, setAssignedTo] = useState('');

  return (
    <div className="sentinel-card border border-border/50 rounded-xl bg-card/50 backdrop-blur-sm overflow-hidden">
      <div className="p-6 border-b border-border/50">
        <div className="flex items-center gap-3">
          <div className="p-2 rounded-lg bg-primary/10">
            <User className="h-5 w-5 text-primary" />
          </div>
          <div>
            <h2 className="text-lg font-semibold">Investigator Actions</h2>
            <p className="text-sm text-muted-foreground">
              Case management and documentation
            </p>
          </div>
        </div>
      </div>

      <div className="p-6 space-y-4">
        {/* Investigator Notes */}
        <div>
          <label className="text-sm font-medium mb-2 block">Investigator Notes</label>
          <Textarea
            placeholder="Add your investigation notes here..."
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            className="min-h-[100px] resize-none"
          />
        </div>

        {/* Assign Case */}
        <div>
          <label className="text-sm font-medium mb-2 block">Assign To</label>
          <div className="flex gap-2">
            <input
              type="text"
              placeholder="Enter investigator name"
              value={assignedTo}
              onChange={(e) => setAssignedTo(e.target.value)}
              className="flex-1 px-3 py-2 rounded-lg border border-border/50 bg-background text-sm focus:outline-none focus:ring-2 focus:ring-primary/50"
            />
            <Button variant="outline" size="sm">
              Assign
            </Button>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="space-y-2">
          <label className="text-sm font-medium block">Quick Actions</label>
          <div className="grid grid-cols-2 gap-2">
            <Button variant="outline" size="sm" className="justify-start">
              <FileText className="h-4 w-4 mr-2" />
              Create Investigation
            </Button>
            <Button variant="outline" size="sm" className="justify-start">
              <Download className="h-4 w-4 mr-2" />
              Download Evidence
            </Button>
            <Button variant="outline" size="sm" className="justify-start">
              <Share2 className="h-4 w-4 mr-2" />
              Share Report
            </Button>
            <Button variant="outline" size="sm" className="justify-start">
              <AlertCircle className="h-4 w-4 mr-2" />
              Flag Issue
            </Button>
          </div>
        </div>

        {/* Case Status */}
        <div className="p-4 rounded-lg bg-muted/30 border border-border/50">
          <div className="flex items-center justify-between mb-3">
            <span className="text-sm font-medium">Case Status</span>
            <Badge className="bg-warning/10 text-warning border-warning/20">
              Under Review
            </Badge>
          </div>
          <div className="flex items-center gap-2 text-xs text-muted-foreground">
            <CheckCircle className="h-3 w-3 text-success" />
            <span>Created: {new Date().toLocaleString()}</span>
          </div>
        </div>
      </div>
    </div>
  );
}