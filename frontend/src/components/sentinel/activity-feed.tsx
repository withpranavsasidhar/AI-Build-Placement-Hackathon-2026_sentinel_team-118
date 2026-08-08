'use client';

import React from 'react';
import { cn } from '@/lib/utils';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';

interface ActivityItem {
  id: string;
  actor: string;
  actorAvatar?: string;
  action: string;
  target?: string;
  timestamp: string;
  type?: 'info' | 'warning' | 'success' | 'danger';
}

interface ActivityFeedProps {
  activities: ActivityItem[];
  maxItems?: number;
  showTimestamps?: boolean;
  className?: string;
}

const typeColors = {
  info: 'bg-blue-500',
  warning: 'bg-amber-500',
  success: 'bg-green-500',
  danger: 'bg-red-500',
};

export function ActivityFeed({
  activities,
  maxItems = 10,
  showTimestamps = true,
  className
}: ActivityFeedProps) {
  const displayItems = activities.slice(0, maxItems);
  const hasMore = activities.length > maxItems;

  return (
    <div className={cn("rounded-xl border bg-card text-card-foreground shadow-sm p-4 sm:p-6", className)}>
      <div className="space-y-6">
        {displayItems.map((item, index) => (
          <div key={item.id} className="relative flex items-start gap-4">
            {/* Timeline line */}
            {index < displayItems.length - 1 && (
              <div className="absolute left-4 top-10 bottom-[-24px] w-px bg-border -ml-px" />
            )}
            
            <div className="relative">
              <Avatar className="h-8 w-8 border bg-background">
                <AvatarImage src={item.actorAvatar} alt={item.actor} />
                <AvatarFallback>{item.actor.charAt(0).toUpperCase()}</AvatarFallback>
              </Avatar>
              {item.type && (
                <span className={cn(
                  "absolute -bottom-1 -right-1 h-3 w-3 rounded-full border-2 border-background",
                  typeColors[item.type]
                )} />
              )}
            </div>

            <div className="flex-1 space-y-1">
              <p className="text-sm">
                <span className="font-medium">{item.actor}</span>{' '}
                <span className="text-muted-foreground">{item.action}</span>
                {item.target && (
                  <>
                    {' '}
                    <span className="font-medium">{item.target}</span>
                  </>
                )}
              </p>
              {showTimestamps && (
                <p className="text-xs text-muted-foreground">
                  {item.timestamp}
                </p>
              )}
            </div>
          </div>
        ))}

        {hasMore && (
          <div className="pt-4 flex justify-center">
            <Button variant="ghost" size="sm">Show more</Button>
          </div>
        )}
      </div>
    </div>
  );
}
