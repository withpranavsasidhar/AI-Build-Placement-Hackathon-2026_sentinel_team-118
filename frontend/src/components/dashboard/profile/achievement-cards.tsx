'use client';

import { motion } from 'framer-motion';
import { Award, Target, TrendingUp, Zap } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Badge } from '@/components/ui/badge';

const achievements = [
  { title: 'Investigation Expert', description: 'Completed 100+ investigations', icon: Award, color: 'text-warning', bg: 'bg-warning/10' },
  { title: 'Accuracy Master', description: '95%+ decision accuracy', icon: Target, color: 'text-success', bg: 'bg-success/10' },
  { title: 'Rising Star', description: 'Top performer this quarter', icon: TrendingUp, color: 'text-primary', bg: 'bg-primary/10' },
  { title: 'Fast Responder', description: 'Average resolution < 2 days', icon: Zap, color: 'text-destructive', bg: 'bg-destructive/10' },
];

export function AchievementCards() {
  return (
    <div className="sentinel-card border border-border/50 rounded-xl bg-card/50 backdrop-blur-sm overflow-hidden">
      <div className="p-6 border-b border-border/50">
        <h2 className="text-lg font-semibold">Achievements</h2>
        <p className="text-sm text-muted-foreground">Your performance milestones</p>
      </div>

      <div className="p-6 space-y-3">
        {achievements.map((achievement, index) => {
          const Icon = achievement.icon;
          return (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.1 }}
              className="p-4 rounded-lg bg-muted/30 border border-border/50"
            >
              <div className="flex items-start gap-3">
                <div className={cn("p-2 rounded-lg", achievement.bg)}>
                  <Icon className={cn("h-4 w-4", achievement.color)} />
                </div>
                <div className="flex-1">
                  <div className="text-sm font-medium mb-1">{achievement.title}</div>
                  <div className="text-xs text-muted-foreground">{achievement.description}</div>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
