'use client';

import React from 'react';
import { Search, Package, Star, FileSearch, Bell, Shield } from 'lucide-react';
import { EmptyState } from './empty-state';
import { Button } from '@/components/ui/button';

export function EmptyInvestigations({ onAction }: { onAction?: () => void }) {
  return (
    <EmptyState
      icon={<FileSearch className="w-12 h-12" />}
      title="No active investigations"
      description="There are currently no investigations matching your criteria. Start a new investigation to begin analyzing risk."
      action={onAction ? <Button onClick={onAction}>New Investigation</Button> : undefined}
    />
  );
}

export function EmptyProducts({ onAction }: { onAction?: () => void }) {
  return (
    <EmptyState
      icon={<Package className="w-12 h-12" />}
      title="No products found"
      description="We couldn't find any products in this view. Try adjusting your filters or search query."
      action={onAction ? <Button onClick={onAction}>Clear Filters</Button> : undefined}
    />
  );
}

export function EmptyReviews({ onAction }: { onAction?: () => void }) {
  return (
    <EmptyState
      icon={<Star className="w-12 h-12" />}
      title="No reviews available"
      description="This entity doesn't have any reviews yet, or none match your current filters."
      action={onAction ? <Button onClick={onAction}>Write a Review</Button> : undefined}
    />
  );
}

export function EmptySearchResults({ query }: { query?: string }) {
  return (
    <EmptyState
      icon={<Search className="w-12 h-12" />}
      title="No results found"
      description={query ? `We couldn't find anything matching "${query}". Try different keywords or check for typos.` : "Enter a search term to find products, sellers, or investigations."}
    />
  );
}

export function EmptyNotifications() {
  return (
    <EmptyState
      icon={<Bell className="w-12 h-12 text-muted-foreground/50" />}
      title="You're all caught up"
      description="You don't have any new notifications at the moment."
    />
  );
}

export function EmptyEvidence({ onAction }: { onAction?: () => void }) {
  return (
    <EmptyState
      icon={<Shield className="w-12 h-12" />}
      title="No evidence collected"
      description="Upload documents, screenshots, or logs to support this investigation."
      action={onAction ? <Button onClick={onAction}>Upload Evidence</Button> : undefined}
    />
  );
}
