'use client';

import { motion } from 'framer-motion';
import { Bell, AlertTriangle, CheckCircle, Info, X, Brain, Globe } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';

const notifications = [
  {
    id: 1,
    type: 'critical',
    icon: AlertTriangle,
    color: 'text-destructive',
    bg: 'bg-destructive/10',
    title: 'Critical: Counterfeit Surge',
    description: '34 new counterfeit listings detected in electronics',
    time: '2 min ago',
    unread: true
  },
  {
    id: 2,
    type: 'ai',
    icon: Brain,
    color: 'text-primary',
    bg: 'bg-primary/10',
    title: 'AI Model Updated',
    description: 'Fraud detection model v2.4 deployed successfully',
    time: '15 min ago',
    unread: true
  },
  {
    id: 3,
    type: 'success',
    icon: CheckCircle,
    color: 'text-success',
    bg: 'bg-success/10',
    title: 'Investigation Resolved',
    description: 'INV-2024-004 marked as resolved',
    time: '1 hour ago',
    unread: false
  },
  {
    id: 4,
    type: 'info',
    icon: Globe,
    color: 'text-primary',
    bg: 'bg-primary/10',
    title: 'Marketplace Sync Complete',
    description: 'Flipkart data synchronization completed',
    time: '2 hours ago',
    unread: false
  },
  {
    id: 5,
    type: 'info',
    icon: Info,
    color: 'text-muted-foreground',
    bg: 'bg-muted',
    title: 'System Maintenance',
    description: 'Scheduled maintenance in 6 hours',
    time: '3 hours ago',
    unread: false
  },
];

export function NotificationsPanel() {
  const unreadCount = notifications.filter(n => n.unread).length;

  return (
    <div className="sentinel-card border border-border/50 rounded-xl bg-card/50 backdrop-blur-sm overflow-hidden">
      <div className="p-4 border-b border-border/50">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Bell className="h-5 w-5 text-primary" />
            <h2 className="font-semibold">Notifications</h2>
            {unreadCount > 0 && (
              <Badge className="bg-destructive text-destructive-foreground">
                {unreadCount}
              </Badge>
            )}
          </div>
          <Button variant="ghost" size="icon" className="h-6 w-6">
            <X className="h-3 w-3" />
          </Button>
        </div>
      </div>

      <div className="p-2 space-y-1 max-h-[300px] overflow-y-auto">
        {notifications.map((notification, index) => {
          const Icon = notification.icon;
          
          return (
            <motion.div
              key={notification.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
              className={cn(
                "p-3 rounded-lg border hover:bg-muted/30 transition-colors cursor-pointer relative",
                notification.unread && "bg-primary/5 border-primary/20",
                !notification.unread && "bg-muted/30 border-border/30"
              )}
            >
              {notification.unread && (
                <div className="absolute top-2 right-2 h-2 w-2 rounded-full bg-primary" />
              )}
              <div className="flex items-start gap-3">
                <div className={cn("p-2 rounded-lg", notification.bg)}>
                  <Icon className={cn("h-4 w-4", notification.color)} />
                </div>
                <div className="flex-1 min-w-0 pr-4">
                  <h3 className="text-sm font-medium mb-0.5">{notification.title}</h3>
                  <p className="text-xs text-muted-foreground mb-1 line-clamp-2">
                    {notification.description}
                  </p>
                  <span className="text-xs text-muted-foreground">{notification.time}</span>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>

      <div className="p-3 border-t border-border/50">
        <Button variant="outline" size="sm" className="w-full">
          Mark All as Read
        </Button>
      </div>
    </div>
  );
}