'use client';

import * as React from 'react';
import { 
  Sheet, 
  SheetContent, 
  SheetHeader, 
  SheetTitle,
  SheetClose
} from '@/components/ui/sheet';
import { Button } from '@/components/ui/button';
import { X, Filter } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Separator } from '@/components/ui/separator';

export interface FilterSection {
  title: string;
  content: React.ReactNode;
}

export interface FilterDrawerProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  title?: string;
  sections: FilterSection[];
  onApply?: () => void;
  onReset?: () => void;
  className?: string;
}

export function FilterDrawer({
  open,
  onOpenChange,
  title = "Filters",
  sections,
  onApply,
  onReset,
  className
}: FilterDrawerProps) {
  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent side="right" className={cn("w-full sm:max-w-md p-0 flex flex-col h-full", className)}>
        <SheetHeader className="px-6 py-4 border-b flex-shrink-0">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <Filter className="h-5 w-5 text-muted-foreground" />
              <SheetTitle>{title}</SheetTitle>
            </div>
            <Button variant="ghost" size="icon" className="h-8 w-8 rounded-full" onClick={() => onOpenChange(false)}>
              <X className="h-4 w-4" />
              <span className="sr-only">Close filters</span>
            </Button>
          </div>
        </SheetHeader>

        <div className="flex-1 overflow-y-auto px-6 py-4 space-y-6">
          {sections.map((section, index) => (
            <div key={index} className="space-y-4">
              {index > 0 && <Separator className="mb-6" />}
              <h3 className="font-medium text-sm">{section.title}</h3>
              <div className="space-y-3">
                {section.content}
              </div>
            </div>
          ))}
        </div>

        <div className="p-6 border-t bg-background flex-shrink-0 flex items-center justify-between space-x-4">
          <Button variant="outline" onClick={onReset} className="w-full">
            Reset All
          </Button>
          <Button onClick={onApply} className="w-full">
            Apply Filters
          </Button>
        </div>
      </SheetContent>
    </Sheet>
  );
}
