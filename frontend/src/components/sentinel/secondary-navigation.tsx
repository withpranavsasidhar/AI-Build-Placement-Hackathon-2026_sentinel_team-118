'use client';

import * as React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';

export interface SecondaryNavItem {
  label: string;
  href: string;
  icon?: React.ReactNode;
  count?: number;
}

interface SecondaryNavigationProps {
  items: SecondaryNavItem[];
  className?: string;
}

export function SecondaryNavigation({ items, className }: SecondaryNavigationProps) {
  const pathname = usePathname();

  return (
    <div className={cn('w-full border-b border-border bg-background', className)}>
      <div className="flex h-12 items-center px-4 overflow-x-auto scrollbar-none">
        <nav className="flex space-x-6 min-w-max h-full">
          {items.map((item, idx) => {
            const isActive = pathname === item.href || (pathname?.startsWith(`${item.href}/`) && item.href !== '/');
            
            return (
              <Link
                key={idx}
                href={item.href}
                className={cn(
                  'relative flex items-center h-full text-sm font-medium transition-colors hover:text-foreground',
                  isActive ? 'text-foreground' : 'text-muted-foreground'
                )}
              >
                <div className="flex items-center gap-2">
                  {item.icon && <span className={cn('h-4 w-4', isActive ? 'text-primary' : 'text-muted-foreground')}>{item.icon}</span>}
                  <span>{item.label}</span>
                  {item.count !== undefined && (
                    <span className="inline-flex items-center justify-center rounded-full bg-muted px-2 py-0.5 text-xs font-medium text-muted-foreground">
                      {item.count}
                    </span>
                  )}
                </div>
                {isActive && (
                  <motion.div
                    layoutId="activeSecondaryTab"
                    className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary"
                    initial={false}
                    transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                  />
                )}
              </Link>
            );
          })}
        </nav>
      </div>
    </div>
  );
}
