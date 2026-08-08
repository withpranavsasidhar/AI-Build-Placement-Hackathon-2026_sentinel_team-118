'use client';

import { motion } from 'framer-motion';
import { Clock, FileText, Package, MessageSquare, Shield, User, CheckCircle, AlertTriangle } from 'lucide-react';
import { cn } from '@/lib/utils';

const activities = [
  {
    id: 1,
    type: 'investigation',
    icon: FileText,
    color: 'text-primary',
    bg: 'bg-primary/10',
    title: 'Investigation INV-2024-003 Updated',
    description: 'Evidence score increased to 91%',
    user: 'Mike Johnson',
    time: '5 min ago'
  },
  {
    id: 2,
    type: 'product',
    icon: Package,
    color: 'text-success',
    bg: 'bg-success/10',
    title: 'Product Analysis Completed',
    description: 'iPhone 15 Pro Max - Counterfeit Risk: High',
    user: 'AI System',
    time: '12 min ago'
  },
  {
    id: 3,
    type: 'review',
    icon: MessageSquare,
    color: 'text-warning',
    bg: 'bg-warning/10',
    title: 'Review Cluster Detected',
    description: '47 suspicious reviews on product ID 12345',
    user: 'AI System',
    time: '25 min ago'
  },
  {
    id: 4,
    type: 'decision',
    icon: Shield,
    color: 'text-destructive',
    bg: 'bg-destructive/10',
    title: 'AI Decision: Escalate',
    description: 'Case INV-2024-001 recommended for escalation',
    user: 'AI System',
    time: '1 hour ago'
  },
  {
    id: 5,
    type: 'user',
    icon: User,
    color: 'text-primary',
    bg: 'bg-primary/10',
    title: 'Investigator Assigned',
    description: 'John Doe assigned to INV-2024-005',
    user: 'System',
    time: '2 hours ago'
  },
];

const statusIcons = {
  complete: CheckCircle,
  pending: Clock,
  alert: AlertTriangle,
};

export function RecentActivity() {
  return (
    <div className="sentinel-card border border-border/50 rounded-xl bg-card/50 backdrop-blur-sm overflow-hidden">
      <div className="p-4 border-b border-border/50">
        <div className="flex items-center gap-2">
          <Clock className="h-5 w-5 text-primary" />
          <h2 className="font-semibold">Recent Activity</h2>
        </div>
      </div>

      <div className="p-3 space-y-1 max-h-[300px] overflow-y-auto">
        {activities.map((activity, index) => {
          const Icon = activity.icon;
          
          return (
            <motion.div
              key={activity.id}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.05 }}
              className="flex items-start gap-3 p-3 rounded-lg hover:bg-muted/30 transition-colors"
            >
              <div className={cn("p-2 rounded-lg", activity.bg)}>
                <Icon className={cn("h-4 w-4", activity.color)} />
              </div>
              <div className="flex-1 min-w-0">
                <h3 className="text-sm font-medium mb-0.5">{activity.title}</h3>
                <p className="text-xs text-muted-foreground mb-1 line-clamp-1">
                  {activity.description}
                </p>
                <div className="flex items-center gap-2 text-xs text-muted-foreground">
                  <span>{activity.user}</span>
                  <span>•</span>
                  <span>{activity.time}</span>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>

      <div className="p-3 border-t border-border/50">
        <button className="w-full text-sm text-primary hover:underline">
          View All Activity
        </button>
      </div>
    </div>
  );
}