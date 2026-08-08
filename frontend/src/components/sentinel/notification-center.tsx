'use client';

import React from 'react';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { ScrollArea } from '@/components/ui/scroll-area';
import { NotificationItemComponent } from './notification-item';
import { EmptyNotifications } from './empty-state-presets';
import type { NotificationItem } from '@/types/sentinel';

interface NotificationCenterProps {
  notifications: NotificationItem[];
  onReadAll?: () => void;
  onRead?: (id: string) => void;
  onViewAll?: () => void;
  className?: string;
}

export function NotificationCenter({
  notifications,
  onReadAll,
  onRead,
  onViewAll,
  className
}: NotificationCenterProps) {
  const unreadCount = notifications.filter(n => !n.read).length;

  return (
    <div className={cn("w-full max-w-sm flex flex-col bg-popover text-popover-foreground rounded-md border shadow-md", className)}>
      <div className="flex items-center justify-between p-4 border-b">
        <h4 className="font-semibold text-sm">Notifications</h4>
        {unreadCount > 0 && onReadAll && (
          <Button variant="ghost" size="sm" className="h-8 text-xs px-2" onClick={onReadAll}>
            Mark all read
          </Button>
        )}
      </div>

      <ScrollArea className="h-[300px] overflow-y-auto">
        {notifications.length === 0 ? (
          <div className="p-6">
            <EmptyNotifications />
          </div>
        ) : (
          <div className="flex flex-col">
            {notifications.map((notification) => (
              <NotificationItemComponent
                key={notification.id}
                notification={notification}
                onRead={() => onRead?.(notification.id)}
              />
            ))}
          </div>
        )}
      </ScrollArea>

      {onViewAll && (
        <div className="p-2 border-t text-center">
          <Button variant="ghost" size="sm" className="w-full text-xs" onClick={onViewAll}>
            View all notifications
          </Button>
        </div>
      )}
    </div>
  );
}
