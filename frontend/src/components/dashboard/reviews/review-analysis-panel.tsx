'use client';

import { motion } from 'framer-motion';
import { Brain, Loader2, CheckCircle } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Progress } from '@/components/ui/progress';

interface ReviewAnalysisPanelProps {
  progress: number;
  currentStage: number;
  stages: { name: string; icon: string }[];
}

export function ReviewAnalysisPanel({ progress, currentStage, stages }: ReviewAnalysisPanelProps) {
  return (
    <div className="sentinel-card border border-border/50 rounded-xl bg-card/50 backdrop-blur-sm overflow-hidden">
      <div className="p-6 border-b border-border/50">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-lg bg-primary/10">
              <Brain className="h-5 w-5 text-primary animate-pulse" />
            </div>
            <div>
              <h2 className="text-lg font-semibold">AI Analysis in Progress</h2>
              <p className="text-sm text-muted-foreground">STIL™ Trust Intelligence Lifecycle</p>
            </div>
          </div>
          <div className="text-right">
            <div className="text-2xl font-bold text-primary">{Math.round(progress)}%</div>
            <div className="text-xs text-muted-foreground">Complete</div>
          </div>
        </div>
        <Progress value={progress} className="h-2" />
      </div>

      <div className="p-6">
        <div className="space-y-3">
          {stages.map((stage, index) => {
            const isActive = index === currentStage;
            const isCompleted = index < currentStage;
            const isPending = index > currentStage;

            return (
              <motion.div
                key={stage.name}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
                className={cn(
                  "flex items-center gap-3 p-3 rounded-lg border transition-all",
                  isActive && "border-primary bg-primary/5",
                  isCompleted && "border-success/20 bg-success/5",
                  isPending && "border-border/30 bg-muted/30 opacity-50"
                )}
              >
                <div className={cn(
                  "p-2 rounded-lg text-lg",
                  isActive && "bg-primary text-primary-foreground",
                  isCompleted && "bg-success text-success-foreground",
                  isPending && "bg-muted text-muted-foreground"
                )}>
                  {isCompleted ? <CheckCircle className="h-4 w-4" /> : stage.icon}
                </div>
                <div className="flex-1">
                  <div className="text-sm font-medium">{stage.name}</div>
                  {isActive && (
                    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-xs text-muted-foreground">
                      Processing...
                    </motion.div>
                  )}
                  {isCompleted && (
                    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-xs text-success">
                      Complete
                    </motion.div>
                  )}
                </div>
              </motion.div>
            );
          })}
        </div>

        <div className="mt-6 p-4 rounded-lg bg-muted/30 border border-border/50">
          <div className="flex items-center gap-2 text-sm">
            <Loader2 className="h-4 w-4 text-primary animate-spin" />
            <span className="text-muted-foreground">Analyzing review patterns...</span>
          </div>
        </div>
      </div>
    </div>
  );
}