'use client';

import * as React from 'react';
import { cva, type VariantProps } from 'class-variance-authority';
import { AlertCircle, AlertOctagon, AlertTriangle, CheckCircle, Info, X } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';

const alertVariants = cva(
  'relative w-full rounded-lg border p-4 [&>svg~*]:pl-7 [&>svg+div]:translate-y-[-3px] [&>svg]:absolute [&>svg]:left-4 [&>svg]:top-4 [&>svg]:text-foreground shadow-sm flex items-start',
  {
    variants: {
      variant: {
        default: 'bg-background text-foreground border-border border-l-4 border-l-muted-foreground',
        info: 'bg-blue-50/50 text-blue-900 border-blue-200 border-l-4 border-l-blue-500 dark:bg-blue-950/20 dark:text-blue-200 dark:border-blue-900',
        success: 'bg-green-50/50 text-green-900 border-green-200 border-l-4 border-l-green-500 dark:bg-green-950/20 dark:text-green-200 dark:border-green-900',
        warning: 'bg-amber-50/50 text-amber-900 border-amber-200 border-l-4 border-l-amber-500 dark:bg-amber-950/20 dark:text-amber-200 dark:border-amber-900',
        danger: 'bg-red-50/50 text-red-900 border-red-200 border-l-4 border-l-red-500 dark:bg-red-950/20 dark:text-red-200 dark:border-red-900',
      },
    },
    defaultVariants: {
      variant: 'default',
    },
  }
);

export interface AlertProps extends React.HTMLAttributes<HTMLDivElement>, VariantProps<typeof alertVariants> {
  title?: string;
  dismissible?: boolean;
  onDismiss?: () => void;
  icon?: React.ReactNode;
  action?: React.ReactNode;
}

export const Alert = React.forwardRef<HTMLDivElement, AlertProps>(
  ({ className, variant, title, children, dismissible, onDismiss, icon, action, ...props }, ref) => {
    
    let IconComponent = Info;
    let iconClass = 'h-5 w-5';
    
    switch (variant) {
      case 'success':
        IconComponent = CheckCircle;
        iconClass = cn(iconClass, 'text-green-600 dark:text-green-400');
        break;
      case 'warning':
        IconComponent = AlertTriangle;
        iconClass = cn(iconClass, 'text-amber-600 dark:text-amber-400');
        break;
      case 'danger':
        IconComponent = AlertOctagon;
        iconClass = cn(iconClass, 'text-red-600 dark:text-red-400');
        break;
      case 'info':
        IconComponent = Info;
        iconClass = cn(iconClass, 'text-blue-600 dark:text-blue-400');
        break;
      default:
        IconComponent = AlertCircle;
        iconClass = cn(iconClass, 'text-muted-foreground');
        break;
    }

    return (
      <div
        ref={ref}
        role="alert"
        className={cn(alertVariants({ variant }), className)}
        {...props}
      >
        <div className="flex-shrink-0">
          {icon || <IconComponent className={iconClass} />}
        </div>
        <div className="flex-1 min-w-0 pr-4 pl-3">
          {title && <h5 className="mb-1 font-medium leading-none tracking-tight">{title}</h5>}
          <div className="text-sm [&_p]:leading-relaxed opacity-90">
            {children}
          </div>
        </div>
        
        {action && (
          <div className="flex-shrink-0 ml-auto mr-4 flex items-center self-center">
            {action}
          </div>
        )}

        {dismissible && (
          <Button
            variant="ghost"
            size="icon"
            className="h-6 w-6 -mr-2 -mt-2 opacity-70 hover:opacity-100 flex-shrink-0"
            onClick={onDismiss}
            aria-label="Dismiss alert"
          >
            <X className="h-4 w-4" />
          </Button>
        )}
      </div>
    );
  }
);
Alert.displayName = 'Alert';
