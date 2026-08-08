'use client';

import * as React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { LayoutDashboard, Shield, Search, Menu } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Sheet, SheetContent, SheetTrigger, SheetTitle } from '@/components/ui/sheet';
import { navigationConfig } from '@/config/navigation';
import { SentinelIcons } from '@/lib/icons';

interface MobileNavigationProps {
  className?: string;
}

export function MobileNavigation({ className }: MobileNavigationProps) {
  const pathname = usePathname();
  const [open, setOpen] = React.useState(false);

  const mainNavItems = [
    { label: 'Dashboard', href: '/dashboard', icon: LayoutDashboard },
    { label: 'Investigations', href: '/investigations', icon: Search },
    { label: 'Trust', href: '/trust', icon: Shield },
  ];

  return (
    <>
      <div
        className={cn(
          'lg:hidden fixed bottom-0 left-0 right-0 z-50 flex h-16 items-center justify-around border-t border-border bg-background/80 backdrop-blur pb-safe',
          className
        )}
      >
        {mainNavItems.map((item) => {
          const isActive = pathname === item.href || pathname?.startsWith(`${item.href}/`);
          const Icon = item.icon;
          
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                'flex flex-col items-center justify-center w-full h-full space-y-1',
                isActive ? 'text-primary' : 'text-muted-foreground'
              )}
            >
              <Icon className={cn('h-5 w-5', isActive && 'fill-primary/20')} />
              <span className="text-[10px] font-medium">{item.label}</span>
            </Link>
          );
        })}
        
        <Sheet open={open} onOpenChange={setOpen}>
          <SheetTrigger className="flex flex-col items-center justify-center w-full h-full space-y-1 text-muted-foreground hover:text-foreground transition-colors">
            <Menu className="h-5 w-5" />
            <span className="text-[10px] font-medium">More</span>
          </SheetTrigger>
          <SheetContent side="bottom" className="h-[80vh] rounded-t-xl px-0 pt-6 pb-0 flex flex-col">
            <SheetTitle className="sr-only">Mobile Navigation Menu</SheetTitle>
            <div className="px-6 pb-4 border-b border-border flex items-center justify-between">
              <span className="text-lg font-bold">Menu</span>
            </div>
            <div className="flex-1 overflow-y-auto px-4 py-4 space-y-6">
              {navigationConfig.map((section, idx) => (
                <div key={idx}>
                  {section.title && (
                    <h4 className="mb-2 px-2 text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                      {section.title}
                    </h4>
                  )}
                  <div className="space-y-1">
                    {section.items.map((item, itemIdx) => {
                      const isActive = pathname === item.href || pathname?.startsWith(`${item.href}/`);
                      const Icon = item.icon && SentinelIcons ? (SentinelIcons as any)[item.icon] || Shield : Shield;
                      return (
                        <Link
                          key={itemIdx}
                          href={item.href}
                          onClick={() => setOpen(false)}
                          className={cn(
                            'flex items-center h-12 px-3 rounded-lg transition-colors group',
                            isActive
                              ? 'bg-primary/10 text-primary'
                              : 'text-foreground/70 hover:bg-muted hover:text-foreground'
                          )}
                        >
                          <Icon className={cn('h-5 w-5 mr-3', isActive ? 'text-primary' : 'text-muted-foreground group-hover:text-foreground')} />
                          <span className="text-sm font-medium">{item.label}</span>
                          {item.badge && (
                            <span className="ml-auto inline-flex items-center justify-center rounded-full bg-primary/10 px-2.5 py-0.5 text-xs font-medium text-primary">
                              {item.badge}
                            </span>
                          )}
                        </Link>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
          </SheetContent>
        </Sheet>
      </div>
    </>
  );
}
