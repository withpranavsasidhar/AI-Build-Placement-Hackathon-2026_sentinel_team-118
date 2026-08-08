'use client';

import { motion } from 'framer-motion';
import { Clock, FileText, Brain, BarChart3 } from 'lucide-react';
import { cn } from '@/lib/utils';

const activities = [
  { type: 'login', title: 'Logged in from Chrome on Windows', time: '2 hours ago', icon: Clock },
  { type: 'investigation', title: 'Completed case INV-001', time: '5 hours ago', icon: FileText },
  { type: 'analysis', title: 'Analyzed product P-12345', time: '1 day ago', icon: Brain },
  { type: 'report', title: 'Generated weekly report', time: '2 days ago', icon: BarChart3 },
];

export function AccountActivity() {
  return (
    <div className="sentinel-card border border-border/50 rounded-xl bg-card/50 backdrop-blur-sm overflow-hidden">
      <div className="p-6 border-b border-border/50">
        <h2 className="text-lg font-semibold">Recent Activity</h2>
        <p className="text-sm text-muted-foreground">Your recent account activities</p>
      </div>

      <div className="p-6">
        <div className="space-y-3">
          {activities.map((activity, index) => {
            const Icon = activity.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
                className="relative pl-6 pb-4 border-l-2 border-border/30 last:border-0"
              >
                <div className="absolute left-0 top-0 w-2 h-2 rounded-full bg-primary -translate-x-[4px] border-2 border-background" />
                <div className="p-3 rounded-lg bg-muted/30 border border-border/50">
                  <div className="flex items-center gap-2 mb-1">
                    <Icon className="h-3 w-3 text-muted-foreground" />
                    <span className="text-sm font-medium">{activity.title}</span>
                  </div>
                  <div className="text-xs text-muted-foreground">{activity.time}</div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
