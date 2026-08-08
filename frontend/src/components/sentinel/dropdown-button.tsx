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
import { ChevronDown } from 'lucide-react';

interface DropdownButtonProps {
  label: string;
  icon?: React.ReactNode;
  options: { label: string; onClick: () => void; icon?: React.ReactNode; destructive?: boolean }[];
  variant?: 'default' | 'outline' | 'ghost' | 'secondary';
  size?: 'sm' | 'default' | 'lg';
  className?: string;
  disabled?: boolean;
}

export function DropdownButton({
  label,
  icon,
  options,
  variant = 'default',
  size = 'default',
  className,
  disabled
}: DropdownButtonProps) {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        className={cn("inline-flex items-center justify-center rounded-md text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 border border-input bg-background hover:bg-accent hover:text-accent-foreground h-10 px-4 py-2 gap-2", className)}
        disabled={disabled}
      >
        {icon}
        {label}
        <ChevronDown className="h-4 w-4 opacity-50" />
      </DropdownMenuTrigger>
      
      <DropdownMenuContent align="end" className="min-w-[160px]">
        {options.map((option, index) => (
          <DropdownMenuItem 
            key={index}
            onClick={option.onClick}
            className={cn(
              "cursor-pointer",
              option.destructive && "text-destructive focus:text-destructive focus:bg-destructive/10"
            )}
          >
            {option.icon && <span className="mr-2 flex items-center justify-center h-4 w-4">{option.icon}</span>}
            <span>{option.label}</span>
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
