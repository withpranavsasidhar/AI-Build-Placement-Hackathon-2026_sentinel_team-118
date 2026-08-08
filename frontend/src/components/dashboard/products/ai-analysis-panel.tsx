'use client';

import { motion } from 'framer-motion';
import { Brain, Eye, Zap, Shield, FileText, CheckCircle, RefreshCw, Loader2 } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Progress } from '@/components/ui/progress';

interface AIAnalysisPanelProps {
  progress: number;
  currentStage: number;
  stages: { name: string; icon: any }[];
  uploadedImage: string | null;
}

export function AIAnalysisPanel({ progress, currentStage, stages, uploadedImage }: AIAnalysisPanelProps) {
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
              <p className="text-sm text-muted-foreground">
                STIL™ Trust Intelligence Lifecycle
              </p>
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
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Image Preview */}
          <div className="space-y-4">
            <h3 className="text-sm font-medium">Product Image</h3>
            {uploadedImage ? (
              <div className="relative rounded-lg overflow-hidden bg-muted/30 border border-border/50">
                <img
                  src={uploadedImage}
                  alt="Product being analyzed"
                  className="w-full h-48 object-contain"
                />
                <div className="absolute inset-0 bg-primary/5 flex items-center justify-center">
                  <Loader2 className="h-8 w-8 text-primary animate-spin" />
                </div>
              </div>
            ) : (
              <div className="h-48 rounded-lg bg-muted/30 border border-border/50 flex items-center justify-center">
                <Loader2 className="h-8 w-8 text-muted-foreground animate-spin" />
              </div>
            )}
          </div>

          {/* STIL Stages */}
          <div className="space-y-4">
            <h3 className="text-sm font-medium">Analysis Stages</h3>
            <div className="space-y-2">
              {stages.map((stage, index) => {
                const Icon = stage.icon;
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
                      "p-2 rounded-lg",
                      isActive && "bg-primary text-primary-foreground",
                      isCompleted && "bg-success text-success-foreground",
                      isPending && "bg-muted text-muted-foreground"
                    )}>
                      {isCompleted ? (
                        <CheckCircle className="h-4 w-4" />
                      ) : isActive ? (
                        <Icon className="h-4 w-4 animate-pulse" />
                      ) : (
                        <Icon className="h-4 w-4" />
                      )}
                    </div>
                    <div className="flex-1">
                      <div className="text-sm font-medium">{stage.name}</div>
                      {isActive && (
                        <motion.div
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          className="text-xs text-muted-foreground"
                        >
                          Processing...
                        </motion.div>
                      )}
                      {isCompleted && (
                        <motion.div
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          className="text-xs text-success"
                        >
                          Complete
                        </motion.div>
                      )}
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>

        {/* AI Processing Details */}
        <div className="mt-6 p-4 rounded-lg bg-muted/30 border border-border/50">
          <div className="flex items-center justify-between text-sm">
            <div className="flex items-center gap-2">
              <Brain className="h-4 w-4 text-primary animate-pulse" />
              <span className="text-muted-foreground">AI Processing</span>
            </div>
            <span className="font-medium">Running neural networks...</span>
          </div>
          <div className="flex items-center justify-between text-sm mt-2">
            <div className="flex items-center gap-2">
              <Zap className="h-4 w-4 text-warning animate-pulse" />
              <span className="text-muted-foreground">Correlation Engine</span>
            </div>
            <span className="font-medium">Analyzing patterns...</span>
          </div>
          <div className="flex items-center justify-between text-sm mt-2">
            <div className="flex items-center gap-2">
              <Shield className="h-4 w-4 text-success animate-pulse" />
              <span className="text-muted-foreground">Trust Evaluation</span>
            </div>
            <span className="font-medium">Calculating scores...</span>
          </div>
        </div>
      </div>
    </div>
  );
}