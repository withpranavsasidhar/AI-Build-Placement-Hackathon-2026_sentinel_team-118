'use client';

import * as React from 'react';
import { motion } from 'framer-motion';
import { cn, formatDate } from '@/lib/utils';
import { TimelineEvent } from '@/types/sentinel';
import { staggerContainer, listItem } from '@/styles/animations';

export interface TimelineProps {
  events: TimelineEvent[];
  className?: string;
}

export interface TimelineItemProps {
  event: TimelineEvent;
  isLast?: boolean;
}

export function TimelineItem({ event, isLast = false }: TimelineItemProps) {
  return (
    <motion.div variants={listItem} className="relative flex gap-4 pb-8">
      {!isLast && (
        <div className="absolute left-[5px] top-[14px] bottom-0 w-[1px] bg-border" />
      )}
      <div className="relative z-10 flex h-3 w-3 shrink-0 items-center justify-center rounded-full bg-primary mt-1.5 shadow-sm" />
      <div className="flex flex-col gap-1">
        <div className="flex items-center gap-2 text-sm font-medium text-foreground">
          <span>{event.title}</span>
          <span className="text-xs text-muted-foreground">
            • {formatDate ? formatDate(event.timestamp) : new Date(event.timestamp).toLocaleString()}
          </span>
        </div>
        {event.description && (
          <p className="text-sm text-muted-foreground">{event.description}</p>
        )}
        {event.actor && (
          <p className="text-xs text-muted-foreground mt-1">
            Actor: {event.actor}
          </p>
        )}
      </div>
    </motion.div>
  );
}

export function Timeline({ events, className }: TimelineProps) {
  return (
    <motion.div
      variants={staggerContainer}
      initial="initial"
      animate="animate"
      className={cn('relative', className)}
    >
      {events.map((event, index) => (
        <TimelineItem
          key={event.id || index.toString()}
          event={event}
          isLast={index === events.length - 1}
        />
      ))}
    </motion.div>
  );
}
