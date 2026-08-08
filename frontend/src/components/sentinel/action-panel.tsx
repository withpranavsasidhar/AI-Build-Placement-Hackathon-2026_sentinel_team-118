'use client';

import React from 'react';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { Loader2 } from 'lucide-react';

export interface ActionItem {
  label: string;
  icon: React.ReactNode;
  onClick: () => void;
  variant?: 'default' | 'primary' | 'danger' | 'success';
  disabled?: boolean;
  loading?: boolean;
}

export interface ActionPanelProps {
  title?: string;
  actions: ActionItem[];
  layout?: 'horizontal' | 'vertical' | 'grid';
  className?: string;
}

export const ActionPanel = ({
  title,
  actions,
  layout = 'horizontal',
  className
}: ActionPanelProps) => {
  
  const getButtonVariant = (v: ActionItem['variant']) => {
    switch (v) {
      case 'primary': return 'default';
      case 'danger': return 'destructive';
      case 'success': return 'secondary'; // using secondary for success/green if needed, customize below
      default: return 'outline';
    }
  };

  const getCustomColorClasses = (v: ActionItem['variant']) => {
    if (v === 'success') return 'bg-emerald-500 hover:bg-emerald-600 text-white border-emerald-500';
    return '';
  };

  const layoutClasses = {
    horizontal: 'flex flex-row flex-wrap gap-3',
    vertical: 'flex flex-col gap-2',
    grid: 'grid grid-cols-2 gap-3 sm:grid-cols-3'
  };

  return (
    <div className={cn("sentinel-card p-4 flex flex-col gap-4", className)}>
      {title && (
        <h4 className="text-sm font-semibold tracking-tight text-foreground/90 uppercase">{title}</h4>
      )}
      <div className={layoutClasses[layout]}>
        {actions.map((action, idx) => (
          <Button
            key={idx}
            variant={getButtonVariant(action.variant)}
            onClick={action.onClick}
            disabled={action.disabled || action.loading}
            className={cn("flex-1 min-w-[120px] gap-2 font-medium", getCustomColorClasses(action.variant))}
          >
            {action.loading ? <Loader2 className="w-4 h-4 animate-spin" /> : action.icon}
            {action.label}
          </Button>
        ))}
      </div>
    </div>
  );
};

export default ActionPanel;
