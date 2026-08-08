'use client';

import { motion } from 'framer-motion';
import { FileText, AlertTriangle, Activity, BarChart3 } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface EmptyStateProps {
  type: 'investigations' | 'alerts' | 'activity' | 'reports';
  title?: string;
  description?: string;
  action?: {
    label: string;
    onClick: () => void;
  };
}

const emptyStateConfig = {
  investigations: {
    icon: FileText,
    title: 'No Active Investigations',
    description: 'There are currently no ongoing investigations. All cases have been resolved.',
  },
  alerts: {
    icon: AlertTriangle,
    title: 'No Risk Alerts',
    description: 'Great! No risk alerts have been detected in the marketplace.',
  },
  activity: {
    icon: Activity,
    title: 'No Recent Activity',
    description: 'No recent activity to display. Check back later for updates.',
  },
  reports: {
    icon: BarChart3,
    title: 'No Reports Available',
    description: 'No reports have been generated yet. Create your first report to get started.',
  },
};

export function EmptyState({ type, title, description, action }: EmptyStateProps) {
  const config = emptyStateConfig[type];
  const Icon = config.icon;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="flex flex-col items-center justify-center py-16 px-4 text-center"
    >
      <div className="w-16 h-16 rounded-full bg-muted flex items-center justify-center mb-4">
        <Icon className="h-8 w-8 text-muted-foreground" />
      </div>
      <h3 className="text-lg font-semibold mb-2">{title || config.title}</h3>
      <p className="text-muted-foreground max-w-md mb-6">
        {description || config.description}
      </p>
      {action && (
        <Button onClick={action.onClick}>{action.label}</Button>
      )}
    </motion.div>
  );
}