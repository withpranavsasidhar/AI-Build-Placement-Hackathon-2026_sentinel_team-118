'use client';

import React from 'react';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { 
  DropdownMenu, 
  DropdownMenuContent, 
  DropdownMenuItem, 
  DropdownMenuTrigger 
} from '@/components/ui/dropdown-menu';
import { ChevronDown, Loader2 } from 'lucide-react';

interface SplitButtonProps {
  label: string;
  onClick: () => void;
  options: { label: string; onClick: () => void; icon?: React.ReactNode }[];
  variant?: 'default' | 'destructive' | 'outline' | 'secondary' | 'ghost' | 'link';
  size?: 'sm' | 'default' | 'lg' | 'icon';
  loading?: boolean;
  disabled?: boolean;
  className?: string;
}

export function SplitButton({
  label,
  onClick,
  options,
  variant = 'default',
  size = 'default',
  loading = false,
  disabled = false,
  className
}: SplitButtonProps) {
  const isDisabled = disabled || loading;

  return (
    <div className={cn("inline-flex items-center rounded-md shadow-sm", className)}>
      <Button
        variant={variant}
        size={size}
        onClick={onClick}
        disabled={isDisabled}
        className="rounded-r-none border-r-0 focus-visible:z-10"
      >
        {loading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
        {label}
      </Button>
      
      <DropdownMenu>
        <DropdownMenuTrigger
          disabled={isDisabled}
          className="inline-flex items-center justify-center rounded-r-md px-2 border-l border-l-background/20 focus-visible:z-10 bg-primary text-primary-foreground hover:bg-primary/90 h-10"
        >
          <ChevronDown className="h-4 w-4" />
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end">
          {options.map((option, index) => (
            <DropdownMenuItem 
              key={index} 
              onClick={option.onClick}
              className="cursor-pointer"
            >
              {option.icon && <span className="mr-2">{option.icon}</span>}
              {option.label}
            </DropdownMenuItem>
          ))}
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  );
}
