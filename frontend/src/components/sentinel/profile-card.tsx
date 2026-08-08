'use client';

import React from 'react';
import { cn } from '@/lib/utils';
import { Mail, User } from 'lucide-react';

export interface ProfileCardProps {
  name: string;
  role: string;
  email?: string;
  avatarUrl?: string;
  initials?: string;
  stats?: { label: string; value: string | number }[];
  status?: 'online' | 'away' | 'offline';
  className?: string;
}

export function ProfileCard({
  name,
  role,
  email,
  avatarUrl,
  initials,
  stats,
  status,
  className,
}: ProfileCardProps) {
  return (
    <div className={cn("sentinel-card p-5 flex flex-col items-center text-center", className)}>
      <div className="relative mb-4">
        <div className="w-16 h-16 rounded-full bg-surface-elevated border-2 border-surface flex items-center justify-center overflow-hidden shadow-sm">
          {avatarUrl ? (
            <img src={avatarUrl} alt={name} className="w-full h-full object-cover" />
          ) : initials ? (
            <span className="text-lg font-semibold text-foreground/80">{initials}</span>
          ) : (
            <User className="w-8 h-8 text-muted-foreground" />
          )}
        </div>
        {status && (
          <div className={cn(
            "absolute bottom-0 right-0 w-3.5 h-3.5 rounded-full border-2 border-background",
            status === 'online' ? "bg-success" :
            status === 'away' ? "bg-warning" :
            "bg-muted"
          )} />
        )}
      </div>

      <h3 className="text-lg font-medium text-foreground">{name}</h3>
      <p className="text-sm text-primary/80 font-medium mb-1">{role}</p>
      
      {email && (
        <div className="flex items-center gap-1.5 text-xs text-muted-foreground mt-1 mb-4">
          <Mail className="w-3.5 h-3.5" />
          <span>{email}</span>
        </div>
      )}

      {stats && stats.length > 0 && (
        <div className="flex w-full justify-center gap-4 pt-4 border-t border-border/50 mt-2">
          {stats.map((stat, idx) => (
            <div key={idx} className="flex flex-col items-center px-2">
              <span className="text-lg font-semibold text-foreground">{stat.value}</span>
              <span className="text-[10px] uppercase tracking-wider text-muted-foreground">{stat.label}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
