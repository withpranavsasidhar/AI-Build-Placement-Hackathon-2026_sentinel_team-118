'use client';

import React from 'react';
import { cn } from '@/lib/utils';
import { Badge } from '@/components/ui/badge';
import { EmptySearchResults } from './empty-state-presets';
import { Skeleton } from '@/components/ui/skeleton';
import Link from 'next/link';
import { ChevronRight } from 'lucide-react';

interface SearchResult {
  id: string;
  title: string;
  description?: string;
  type: string;
  url: string;
  highlight?: string;
}

interface SearchResultsProps {
  results: SearchResult[];
  query: string;
  isLoading?: boolean;
  totalCount?: number;
  className?: string;
}

export function SearchResults({
  results,
  query,
  isLoading,
  totalCount,
  className
}: SearchResultsProps) {
  if (isLoading) {
    return (
      <div className={cn("space-y-4", className)}>
        <Skeleton className="h-5 w-32 mb-6" />
        {Array.from({ length: 5 }).map((_, i) => (
          <div key={i} className="p-4 border rounded-lg space-y-3">
            <div className="flex gap-2 items-center">
              <Skeleton className="h-5 w-16 rounded-full" />
              <Skeleton className="h-5 w-48" />
            </div>
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-2/3" />
          </div>
        ))}
      </div>
    );
  }

  if (results.length === 0) {
    return (
      <div className={cn("py-8", className)}>
        <EmptySearchResults query={query} />
      </div>
    );
  }

  return (
    <div className={cn("space-y-4", className)}>
      <div className="text-sm text-muted-foreground mb-4">
        Showing {results.length} {totalCount && totalCount > results.length ? `of ${totalCount}` : ''} results for &quot;<span className="font-medium text-foreground">{query}</span>&quot;
      </div>

      <div className="space-y-3">
        {results.map((result) => (
          <Link 
            key={result.id} 
            href={result.url}
            className="block group p-4 border rounded-lg bg-card hover:border-primary/50 transition-colors"
          >
            <div className="flex items-start justify-between gap-4">
              <div className="space-y-2 flex-1">
                <div className="flex items-center gap-2">
                  <Badge variant="secondary" className="capitalize text-xs font-normal">
                    {result.type}
                  </Badge>
                  <h3 className="font-medium text-base group-hover:text-primary transition-colors">
                    {result.title}
                  </h3>
                </div>
                
                {result.description && (
                  <p className="text-sm text-muted-foreground line-clamp-2">
                    {result.description}
                  </p>
                )}
                
                {result.highlight && (
                  <p 
                    className="text-xs bg-muted p-2 rounded-md italic"
                    dangerouslySetInnerHTML={{ __html: result.highlight }}
                  />
                )}
              </div>
              <ChevronRight className="w-5 h-5 text-muted-foreground group-hover:text-primary mt-1" />
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
