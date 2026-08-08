'use client';

import { motion } from 'framer-motion';
import { Cpu, Activity, Brain, ShieldCheck, Zap, Eye, TrendingUp } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Badge } from '@/components/ui/badge';

export function AICommandCenter() {
  return (
    <div className="sentinel-card border border-border/50 rounded-xl bg-card/50 backdrop-blur-sm overflow-hidden">
      <div className="p-6 border-b border-border/50">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-lg bg-primary/10">
              <Cpu className="h-5 w-5 text-primary" />
            </div>
            <div>
              <h2 className="text-lg font-semibold">AI Command Center</h2>
              <p className="text-sm text-muted-foreground">Trust Intelligence Engine</p>
            </div>
          </div>
          <Badge className="bg-success/10 text-success border-success/20">
            <div className="h-1.5 w-1.5 rounded-full bg-success mr-1.5 animate-pulse" />
            Operational
          </Badge>
        </div>
      </div>

      <div className="p-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
          {/* Confidence Score */}
          <motion.div
            whileHover={{ scale: 1.02 }}
            className="bg-gradient-to-br from-primary/5 to-primary/10 rounded-lg p-4 border border-primary/20"
          >
            <div className="flex items-center gap-2 mb-2">
              <Brain className="h-4 w-4 text-primary" />
              <span className="text-sm font-medium">Confidence Score</span>
            </div>
            <div className="text-3xl font-bold text-primary mb-1">94.7%</div>
            <div className="text-xs text-muted-foreground">Model Accuracy</div>
          </motion.div>

          {/* Evidence Correlation */}
          <motion.div
            whileHover={{ scale: 1.02 }}
            className="bg-gradient-to-br from-success/5 to-success/10 rounded-lg p-4 border border-success/20"
          >
            <div className="flex items-center gap-2 mb-2">
              <ShieldCheck className="h-4 w-4 text-success" />
              <span className="text-sm font-medium">Evidence Correlation</span>
            </div>
            <div className="text-3xl font-bold text-success mb-1">847</div>
            <div className="text-xs text-muted-foreground">Signals Processed</div>
          </motion.div>

          {/* Decision Intelligence */}
          <motion.div
            whileHover={{ scale: 1.02 }}
            className="bg-gradient-to-br from-warning/5 to-warning/10 rounded-lg p-4 border border-warning/20"
          >
            <div className="flex items-center gap-2 mb-2">
              <Zap className="h-4 w-4 text-warning" />
              <span className="text-sm font-medium">Decision Intelligence</span>
            </div>
            <div className="text-3xl font-bold text-warning mb-1">1,247</div>
            <div className="text-xs text-muted-foreground">Recommendations Today</div>
          </motion.div>
        </div>

        {/* STIL Lifecycle Progress */}
        <div className="bg-muted/30 rounded-lg p-4 border border-border/50">
          <div className="flex items-center justify-between mb-3">
            <span className="text-sm font-medium">STIL™ Lifecycle Progress</span>
            <span className="text-sm text-muted-foreground">3/5 Stages Active</span>
          </div>
          <div className="space-y-3">
            <div className="flex items-center gap-3">
              <div className="flex-1">
                <div className="flex justify-between text-xs mb-1">
                  <span>Detection</span>
                  <span className="text-success">Complete</span>
                </div>
                <div className="h-2 bg-muted rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: '100%' }}
                    transition={{ duration: 1, delay: 0.2 }}
                    className="h-full bg-success rounded-full"
                  />
                </div>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="flex-1">
                <div className="flex justify-between text-xs mb-1">
                  <span>Analysis</span>
                  <span className="text-success">Complete</span>
                </div>
                <div className="h-2 bg-muted rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: '100%' }}
                    transition={{ duration: 1, delay: 0.3 }}
                    className="h-full bg-success rounded-full"
                  />
                </div>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="flex-1">
                <div className="flex justify-between text-xs mb-1">
                  <span>Correlation</span>
                  <span className="text-primary">In Progress</span>
                </div>
                <div className="h-2 bg-muted rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: '75%' }}
                    transition={{ duration: 1, delay: 0.4 }}
                    className="h-full bg-primary rounded-full"
                  />
                </div>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="flex-1">
                <div className="flex justify-between text-xs mb-1">
                  <span>Decision</span>
                  <span className="text-muted-foreground">Pending</span>
                </div>
                <div className="h-2 bg-muted rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: '25%' }}
                    transition={{ duration: 1, delay: 0.5 }}
                    className="h-full bg-muted-foreground/30 rounded-full"
                  />
                </div>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="flex-1">
                <div className="flex justify-between text-xs mb-1">
                  <span>Action</span>
                  <span className="text-muted-foreground">Pending</span>
                </div>
                <div className="h-2 bg-muted rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: '10%' }}
                    transition={{ duration: 1, delay: 0.6 }}
                    className="h-full bg-muted-foreground/30 rounded-full"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Current AI Activity */}
        <div className="mt-4 flex items-center gap-4 text-sm">
          <div className="flex items-center gap-2">
            <Activity className="h-4 w-4 text-primary animate-pulse" />
            <span className="text-muted-foreground">Processing 247 signals</span>
          </div>
          <div className="flex items-center gap-2">
            <Eye className="h-4 w-4 text-success" />
            <span className="text-muted-foreground">Monitoring 12 marketplaces</span>
          </div>
          <div className="flex items-center gap-2">
            <TrendingUp className="h-4 w-4 text-warning" />
            <span className="text-muted-foreground">Efficiency +23%</span>
          </div>
        </div>
      </div>
    </div>
  );
}