'use client';

import { motion } from 'framer-motion';
import { Brain, Lightbulb, AlertTriangle, CheckCircle, ChevronDown, ChevronUp } from 'lucide-react';
import { useState } from 'react';
import { cn } from '@/lib/utils';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';

export function AIReasoningPanel() {
  const [isExpanded, setIsExpanded] = useState(false);

  const reasoning = [
    { type: 'positive', text: 'Image similarity 87% match with authentic product database', icon: CheckCircle },
    { type: 'warning', text: 'Price 45% below market average requires investigation', icon: AlertTriangle },
    { type: 'positive', text: 'Brand validation confirms Apple trademark', icon: CheckCircle },
    { type: 'warning', text: 'OCR text indicates potential product misrepresentation', icon: AlertTriangle },
  ];

  return (
    <div className="sentinel-card border border-border/50 rounded-xl bg-card/50 backdrop-blur-sm overflow-hidden">
      <div className="p-6 border-b border-border/50">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-lg bg-primary/10">
              <Brain className="h-5 w-5 text-primary" />
            </div>
            <div>
              <h2 className="text-lg font-semibold">AI Reasoning</h2>
              <p className="text-sm text-muted-foreground">Explainable AI decision logic</p>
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
        <div className="space-y-3">
          {reasoning.map((item, index) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
                className={cn(
                  "flex items-start gap-3 p-3 rounded-lg border",
                  item.type === 'positive' ? 'bg-success/5 border-success/20' : 'bg-warning/5 border-warning/20'
                )}
              >
                <div className={cn(
                  "p-1.5 rounded-lg",
                  item.type === 'positive' ? 'bg-success/10 text-success' : 'bg-warning/10 text-warning'
                )}>
                  <Icon className="h-3 w-3" />
                </div>
                <p className="text-sm flex-1">{item.text}</p>
              </motion.div>
            );
          })}
        </div>

        {isExpanded && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            className="mt-4 p-4 rounded-lg bg-muted/30 border border-border/50"
          >
            <div className="flex items-center gap-2 mb-3">
              <Lightbulb className="h-4 w-4 text-warning" />
              <span className="text-sm font-medium">Confidence Summary</span>
            </div>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Overall Confidence</span>
                <span className="font-semibold text-primary">94%</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Evidence Strength</span>
                <span className="font-semibold text-success">87%</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Pattern Match</span>
                <span className="font-semibold text-warning">72%</span>
              </div>
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
}
