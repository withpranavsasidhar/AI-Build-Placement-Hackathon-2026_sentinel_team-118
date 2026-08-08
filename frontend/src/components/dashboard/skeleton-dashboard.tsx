'use client';

import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';

export function SkeletonDashboard() {
  return (
    <div className="min-h-screen bg-background">
      {/* Sidebar Skeleton */}
      <div className="fixed left-0 top-0 bottom-0 w-64 bg-card border-r border-border/50 hidden lg:block">
        <div className="h-16 border-b border-border/50 flex items-center px-4">
          <div className="h-8 w-8 rounded-lg bg-muted animate-pulse" />
          <div className="h-6 w-24 ml-3 bg-muted animate-pulse rounded" />
        </div>
        <div className="p-4 space-y-2">
          {[...Array(8)].map((_, i) => (
            <div key={i} className="h-10 bg-muted animate-pulse rounded-lg" />
          ))}
        </div>
      </div>

      {/* Main Content */}
      <div className="lg:ml-64">
        {/* Top Navigation Skeleton */}
        <div className="h-16 border-b border-border/50 bg-card/50 backdrop-blur-sm sticky top-0 z-30">
          <div className="h-full px-6 flex items-center justify-between">
            <div className="h-9 w-64 bg-muted animate-pulse rounded-lg" />
            <div className="flex items-center gap-2">
              <div className="h-9 w-9 bg-muted animate-pulse rounded-full" />
              <div className="h-9 w-9 bg-muted animate-pulse rounded-full" />
              <div className="h-9 w-9 bg-muted animate-pulse rounded-full" />
            </div>
          </div>
        </div>

        {/* Dashboard Content Skeleton */}
        <div className="p-6 lg:p-8 space-y-6">
          {/* Header Skeleton */}
          <div className="space-y-4">
            <div className="h-10 w-64 bg-muted animate-pulse rounded" />
            <div className="h-6 w-96 bg-muted animate-pulse rounded" />
          </div>

          {/* KPI Cards Skeleton */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {[...Array(4)].map((_, i) => (
              <div key={i} className="h-32 bg-card/50 border border-border/50 rounded-xl animate-pulse" />
            ))}
          </div>

          {/* Secondary KPI Row */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {[...Array(4)].map((_, i) => (
              <div key={i} className="h-24 bg-card/50 border border-border/50 rounded-xl animate-pulse" />
            ))}
          </div>

          {/* Main Grid Skeleton */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Left Column */}
            <div className="lg:col-span-2 space-y-6">
              {/* AI Command Center */}
              <div className="h-64 bg-card/50 border border-border/50 rounded-xl animate-pulse" />
              
              {/* Active Investigations */}
              <div className="h-80 bg-card/50 border border-border/50 rounded-xl animate-pulse" />
              
              {/* Marketplace Health */}
              <div className="h-96 bg-card/50 border border-border/50 rounded-xl animate-pulse" />
            </div>

            {/* Right Column */}
            <div className="space-y-6">
              {/* Risk Alerts */}
              <div className="h-64 bg-card/50 border border-border/50 rounded-xl animate-pulse" />
              
              {/* Quick Actions */}
              <div className="h-48 bg-card/50 border border-border/50 rounded-xl animate-pulse" />
              
              {/* AI Insights */}
              <div className="h-64 bg-card/50 border border-border/50 rounded-xl animate-pulse" />
              
              {/* Recent Activity */}
              <div className="h-48 bg-card/50 border border-border/50 rounded-xl animate-pulse" />
              
              {/* Notifications */}
              <div className="h-48 bg-card/50 border border-border/50 rounded-xl animate-pulse" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export function SkeletonCard({ className }: { className?: string }) {
  return (
    <div className={cn("h-32 bg-card/50 border border-border/50 rounded-xl animate-pulse", className)} />
  );
}

export function SkeletonTable({ rows = 5 }: { rows?: number }) {
  return (
    <div className="space-y-2">
      <div className="h-10 bg-muted animate-pulse rounded" />
      {[...Array(rows)].map((_, i) => (
        <div key={i} className="h-12 bg-muted/50 animate-pulse rounded" />
      ))}
    </div>
  );
}

export function SkeletonChart() {
  return (
    <div className="h-64 bg-card/50 border border-border/50 rounded-xl animate-pulse" />
  );
}