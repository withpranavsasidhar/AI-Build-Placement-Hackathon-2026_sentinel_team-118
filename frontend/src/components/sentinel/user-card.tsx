'use client';

import React from 'react';
import { cn } from '@/lib/utils';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { RoleBadge } from './role-badge';
import type { RoleBadgeProps } from './role-badge';

interface UserCardProps {
  name: string;
  role: RoleBadgeProps['role'] | string;
  email?: string;
  avatarUrl?: string;
  initials?: string;
  status?: 'online' | 'away' | 'offline';
  compact?: boolean;
  className?: string;
}

const statusColors = {
  online: 'bg-green-500',
  away: 'bg-yellow-500',
  offline: 'bg-gray-400',
};

export function UserCard({
  name,
  role,
  email,
  avatarUrl,
  initials,
  status,
  compact = false,
  className
}: UserCardProps) {
  const displayInitials = initials || name.split(' ').map(n => n[0]).join('').substring(0, 2).toUpperCase();

  const isKnownRole = ['admin', 'investigator', 'analyst', 'executive', 'viewer'].includes(role.toLowerCase());

  if (compact) {
    return (
      <div className={cn("flex items-center gap-3", className)}>
        <div className="relative">
          <Avatar className="h-8 w-8">
            <AvatarImage src={avatarUrl} alt={name} />
            <AvatarFallback className="text-xs bg-muted">{displayInitials}</AvatarFallback>
          </Avatar>
          {status && (
            <span className={cn(
              "absolute bottom-0 right-0 w-2.5 h-2.5 rounded-full border-2 border-background",
              statusColors[status]
            )} />
          )}
        </div>
        <div className="flex flex-col">
          <span className="text-sm font-medium leading-none">{name}</span>
          <span className="text-xs text-muted-foreground mt-1 capitalize">{role}</span>
        </div>
      </div>
    );
  }

  return (
    <div className={cn("p-4 rounded-xl border bg-card text-card-foreground shadow-sm flex items-start gap-4", className)}>
      <div className="relative">
        <Avatar className="h-12 w-12 border">
          <AvatarImage src={avatarUrl} alt={name} />
          <AvatarFallback className="bg-muted text-muted-foreground">{displayInitials}</AvatarFallback>
        </Avatar>
        {status && (
          <span className={cn(
            "absolute bottom-0 right-0 w-3 h-3 rounded-full border-2 border-background",
            statusColors[status]
          )} />
        )}
      </div>
      
      <div className="flex flex-col flex-1 min-w-0">
        <h4 className="font-semibold text-base truncate">{name}</h4>
        {email && <p className="text-sm text-muted-foreground truncate mb-2">{email}</p>}
        <div className="mt-1">
          {isKnownRole ? (
            <RoleBadge role={role.toLowerCase() as RoleBadgeProps['role']} size="sm" />
          ) : (
            <span className="inline-block px-2 py-0.5 rounded-full bg-secondary text-secondary-foreground text-xs font-medium capitalize">
              {role}
            </span>
          )}
        </div>
      </div>
    </div>
  );
}
