'use client';

import * as React from 'react';
import { cva, type VariantProps } from 'class-variance-authority';
import { AlertTriangle, CheckCircle, Info, X, AlertOctagon } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { motion, AnimatePresence } from 'framer-motion';

const alertBannerVariants = cva(
  'w-full px-4 py-3 flex items-center justify-between text-sm shadow-sm',
  {
    variants: {
      variant: {
        info: 'bg-blue-600 text-white',
        success: 'bg-green-600 text-white',
        warning: 'bg-amber-500 text-white',
        danger: 'bg-red-600 text-white',
      },
    },
    defaultVariants: {
      variant: 'info',
    },
  }
);

export interface AlertBannerProps extends VariantProps<typeof alertBannerVariants> {
  className?: string;
  message: string;
  action?: { label: string; onClick: () => void };
  dismissible?: boolean;
  onDismiss?: () => void;
  sticky?: boolean;
}

export function AlertBanner({
  className,
  variant,
  message,
  action,
  dismissible = true,
  onDismiss,
  sticky = false,
}: AlertBannerProps) {
  const [isVisible, setIsVisible] = React.useState(true);

  const handleDismiss = () => {
    setIsVisible(false);
    if (onDismiss) onDismiss();
  };

  let Icon = Info;
  switch (variant) {
    case 'success':
      Icon = CheckCircle;
      break;
    case 'warning':
      Icon = AlertTriangle;
      break;
    case 'danger':
      Icon = AlertOctagon;
      break;
  }

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          transition={{ duration: 0.2 }}
          className={cn(
            alertBannerVariants({ variant }),
            sticky ? 'sticky top-0 z-50' : 'relative',
            className
          )}
        >
          <div className="flex items-center space-x-3 w-full max-w-7xl mx-auto">
            <Icon className="h-5 w-5 flex-shrink-0" />
            <span className="flex-1 font-medium">{message}</span>
            
            <div className="flex items-center space-x-2 flex-shrink-0">
              {action && (
                <Button
                  variant="outline"
                  size="sm"
                  className="bg-transparent border-white/30 text-white hover:bg-white/20 hover:text-white h-8"
                  onClick={action.onClick}
                >
                  {action.label}
                </Button>
              )}
              {dismissible && (
                <Button
                  variant="ghost"
                  size="icon"
                  className="h-8 w-8 text-white hover:bg-white/20 hover:text-white rounded-full"
                  onClick={handleDismiss}
                  aria-label="Dismiss banner"
                >
                  <X className="h-4 w-4" />
                </Button>
              )}
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
