'use client';

import React from 'react';
import { cn } from '@/lib/utils';
import type { NotificationItem } from '@/types/sentinel';

export interface NotificationItemProps extends React.HTMLAttributes<HTMLDivElement> {
  notification: NotificationItem;
  onRead?: (id: string) => void;
}

const getTypeStyles = (type: string) => {
  switch (type.toUpperCase()) {
    case 'ALERT': return { dot: 'bg-destructive', border: 'border-l-destructive' };
    case 'WARNING': return { dot: 'bg-warning', border: 'border-l-warning' };
    case 'SUCCESS': return { dot: 'bg-success', border: 'border-l-success' };
    case 'INFO':
    default: return { dot: 'bg-info', border: 'border-l-info' };
  }
};

const formatTime = (date: string | Date) => {
  try {
    const d = new Date(date);
    return d.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) + ' - ' + d.toLocaleDateString();
  } catch (e) {
    return '';
  }
};

export const NotificationItemComponent = React.forwardRef<HTMLDivElement, NotificationItemProps>(
  ({ notification, onRead, className, ...props }, ref) => {
    const { dot, border } = getTypeStyles(notification.type);
    
    return (
      <div
        ref={ref}
        onClick={() => !notification.read && onRead?.(notification.id)}
        className={cn(
          "group relative flex gap-4 p-4 rounded-lg border-l-4 transition-all duration-200",
          notification.read 
            ? "bg-transparent border-l-transparent hover:bg-muted/30" 
            : cn("bg-muted/10 cursor-pointer hover:bg-muted/20", border),
          className
        )}
        {...props}
      >
        <div className="flex-shrink-0 mt-1">
          <div className={cn("w-2 h-2 rounded-full", dot, notification.read && "opacity-40")} />
        </div>
        
        <div className="flex flex-col flex-1 gap-1 min-w-0">
          <div className="flex justify-between items-start gap-2">
            <h4 className={cn("text-sm font-medium truncate", !notification.read && "text-foreground")}>
              {notification.title}
            </h4>
            <span className="text-xs text-muted-foreground whitespace-nowrap shrink-0">
              {formatTime(notification.timestamp)}
            </span>
          </div>
          
          <p className={cn("text-sm line-clamp-2", notification.read ? "text-muted-foreground" : "text-foreground/80")}>
            {notification.description}
          </p>
        </div>
      </div>
    );
  }
);
NotificationItemComponent.displayName = 'NotificationItemComponent';
