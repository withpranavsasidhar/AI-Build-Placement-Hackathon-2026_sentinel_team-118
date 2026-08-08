'use client';

import React from 'react';
import { cn } from '@/lib/utils';
import { Badge } from '@/components/ui/badge';
import { X } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface SearchFilter {
  id: string;
  label: string;
  value: string;
  removable?: boolean;
}

interface SearchFiltersProps {
  filters: SearchFilter[];
  onRemove?: (id: string) => void;
  onClearAll?: () => void;
  className?: string;
}

export function SearchFilters({
  filters,
  onRemove,
  onClearAll,
  className
}: SearchFiltersProps) {
  if (filters.length === 0) return null;

  return (
    <div className={cn("flex items-center gap-2 overflow-x-auto pb-2 scrollbar-hide", className)}>
      <span className="text-xs text-muted-foreground whitespace-nowrap">Active filters:</span>
      
      {filters.map((filter) => (
        <Badge 
          key={filter.id} 
          variant="secondary" 
          className="whitespace-nowrap font-normal flex items-center gap-1.5 py-1 px-2.5"
        >
          <span className="text-muted-foreground">{filter.label}:</span>
          <span>{filter.value}</span>
          {filter.removable !== false && onRemove && (
            <button 
              onClick={() => onRemove(filter.id)}
              className="ml-1 hover:bg-muted-foreground/20 rounded-full p-0.5 transition-colors focus:outline-none"
              aria-label={`Remove filter ${filter.label}`}
            >
              <X className="w-3 h-3" />
            </button>
          )}
        </Badge>
      ))}

      {onClearAll && filters.some(f => f.removable !== false) && (
        <Button 
          variant="ghost" 
          size="sm" 
          onClick={onClearAll}
          className="h-6 px-2 text-xs whitespace-nowrap"
        >
          Clear all
        </Button>
      )}
    </div>
  );
}
