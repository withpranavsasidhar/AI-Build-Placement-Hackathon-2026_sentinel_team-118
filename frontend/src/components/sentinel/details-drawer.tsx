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
import { X } from 'lucide-react';
import { cn } from '@/lib/utils';

export interface DetailsDrawerProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  title: string;
  subtitle?: string;
  badge?: React.ReactNode;
  children: React.ReactNode;
  actions?: React.ReactNode;
  width?: 'sm' | 'md' | 'lg';
  className?: string;
}

export function DetailsDrawer({
  open,
  onOpenChange,
  title,
  subtitle,
  badge,
  children,
  actions,
  width = 'md',
  className
}: DetailsDrawerProps) {
  
  const widthClass = {
    'sm': 'sm:max-w-[400px]',
    'md': 'sm:max-w-[500px]',
    'lg': 'sm:max-w-[640px]'
  }[width];

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent side="right" className={cn("w-full p-0 flex flex-col h-full", widthClass, className)}>
        <SheetHeader className="px-6 py-5 border-b flex-shrink-0 bg-muted/30">
          <div className="flex items-start justify-between">
            <div className="space-y-1">
              <div className="flex items-center space-x-3">
                <SheetTitle className="text-xl">{title}</SheetTitle>
                {badge && <div>{badge}</div>}
              </div>
              {subtitle && (
                <p className="text-sm text-muted-foreground">{subtitle}</p>
              )}
            </div>
            <Button variant="ghost" size="icon" className="h-8 w-8 rounded-full" onClick={() => onOpenChange(false)}>
              <X className="h-4 w-4" />
              <span className="sr-only">Close details</span>
            </Button>
          </div>
        </SheetHeader>

        <div className="flex-1 overflow-y-auto p-6">
          {children}
        </div>

        {actions && (
          <div className="p-6 border-t bg-background flex-shrink-0 flex items-center justify-end space-x-3">
            {actions}
          </div>
        )}
      </SheetContent>
    </Sheet>
  );
}
