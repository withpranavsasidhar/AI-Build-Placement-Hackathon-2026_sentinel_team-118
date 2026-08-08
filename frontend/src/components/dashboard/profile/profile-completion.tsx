'use client';

import { motion } from 'framer-motion';
import { CheckCircle, AlertCircle } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Progress } from '@/components/ui/progress';

const completionItems = [
  { label: 'Personal Information', completed: true },
  { label: 'Professional Details', completed: true },
  { label: 'Security Setup', completed: true },
  { label: 'Notification Preferences', completed: true },
  { label: 'Profile Photo', completed: false },
  { label: 'Skills & Certifications', completed: false },
];

export function ProfileCompletion() {
  const completedCount = completionItems.filter(item => item.completed).length;
  const percentage = Math.round((completedCount / completionItems.length) * 100);

  return (
    <div className="sentinel-card border border-border/50 rounded-xl bg-card/50 backdrop-blur-sm overflow-hidden">
      <div className="p-6 border-b border-border/50">
        <h2 className="text-lg font-semibold">Profile Completion</h2>
        <p className="text-sm text-muted-foreground">Complete your profile</p>
      </div>

      <div className="p-6">
        <div className="flex items-center justify-between mb-4">
          <span className="text-3xl font-bold text-primary">{percentage}%</span>
          <span className="text-sm text-muted-foreground">{completedCount}/{completionItems.length} complete</span>
        </div>
        <Progress value={percentage} className="h-2 mb-6" />

        <div className="space-y-2">
          {completionItems.map((item, index) => (
            <div key={index} className="flex items-center gap-2 text-sm">
              {item.completed ? (
                <CheckCircle className="h-4 w-4 text-success" />
              ) : (
                <AlertCircle className="h-4 w-4 text-muted-foreground" />
              )}
              <span className={item.completed ? 'text-foreground' : 'text-muted-foreground'}>{item.label}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
