'use client';

import React from 'react';
import { cn } from '@/lib/utils';
import { cva, type VariantProps } from 'class-variance-authority';
import { Shield, Search, BarChart2, Briefcase, Eye } from 'lucide-react';

const roleBadgeVariants = cva(
  "inline-flex items-center gap-1.5 rounded-full font-medium transition-colors",
  {
    variants: {
      role: {
        admin: "bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-300",
        investigator: "bg-purple-100 text-purple-800 dark:bg-purple-900/30 dark:text-purple-300",
        analyst: "bg-teal-100 text-teal-800 dark:bg-teal-900/30 dark:text-teal-300",
        executive: "bg-amber-100 text-amber-800 dark:bg-amber-900/30 dark:text-amber-300",
        viewer: "bg-gray-100 text-gray-800 dark:bg-gray-800 dark:text-gray-300",
      },
      size: {
        sm: "text-[10px] px-2 py-0.5",
        md: "text-xs px-2.5 py-1",
      },
    },
    defaultVariants: {
      role: "viewer",
      size: "md",
    },
  }
);

export interface RoleBadgeProps extends VariantProps<typeof roleBadgeVariants> {
  className?: string;
  role: 'admin' | 'investigator' | 'analyst' | 'executive' | 'viewer';
  showIcon?: boolean;
}

const RoleIcons = {
  admin: Shield,
  investigator: Search,
  analyst: BarChart2,
  executive: Briefcase,
  viewer: Eye,
};

export function RoleBadge({ 
  role, 
  size, 
  showIcon = true,
  className 
}: RoleBadgeProps) {
  const Icon = RoleIcons[role];

  return (
    <span className={cn(roleBadgeVariants({ role, size }), className)}>
      {showIcon && Icon && (
        <Icon className={cn("shrink-0", size === 'sm' ? "w-3 h-3" : "w-3.5 h-3.5")} />
      )}
      <span className="capitalize">{role}</span>
    </span>
  );
}
