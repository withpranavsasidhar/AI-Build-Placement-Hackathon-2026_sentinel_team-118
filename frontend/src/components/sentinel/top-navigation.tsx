'use client';

import * as React from 'react';
import { motion } from 'framer-motion';
import { Menu, Search, Bell, Moon, Sun, User } from 'lucide-react';
import { useTheme } from 'next-themes';
import { cn } from '@/lib/utils';

interface TopNavigationProps {
  sidebarCollapsed?: boolean;
  onToggleSidebar?: () => void;
  className?: string;
}

export function TopNavigation({ sidebarCollapsed = false, onToggleSidebar, className }: TopNavigationProps) {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = React.useState(false);

  React.useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <motion.header
      initial={false}
      animate={{ paddingLeft: sidebarCollapsed ? 64 : 260 }}
      transition={{ duration: 0.3, ease: 'easeInOut' }}
      className={cn(
        'fixed top-0 left-0 right-0 z-30 flex h-[56px] items-center border-b border-border bg-background/80 backdrop-blur supports-[backdrop-filter]:bg-background/60',
        className
      )}
    >
      <div className="flex w-full items-center justify-between px-4">
        {/* Left */}
        <div className="flex items-center gap-4">
          <button
            onClick={onToggleSidebar}
            className="flex h-8 w-8 items-center justify-center rounded-md hover:bg-muted text-muted-foreground lg:hidden"
            aria-label="Toggle Menu"
          >
            <Menu className="h-5 w-5" />
          </button>
        </div>

        {/* Center - Search */}
        <div className="flex-1 max-w-xl mx-4">
          <div className="relative group">
            <Search className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
            <input
              type="text"
              placeholder="Search Sentinel..."
              className="w-full bg-muted/50 border border-transparent rounded-md h-9 pl-10 pr-12 text-sm outline-none focus:border-primary focus:bg-background transition-all group-hover:bg-muted"
            />
            <div className="absolute right-2 top-2 hidden sm:flex items-center gap-1">
              <kbd className="inline-flex h-5 items-center gap-1 rounded border bg-background px-1.5 font-mono text-[10px] font-medium text-muted-foreground">
                <span className="text-xs">⌘</span>K
              </kbd>
            </div>
          </div>
        </div>

        {/* Right */}
        <div className="flex items-center gap-2">
          {mounted && (
            <button
              onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
              className="flex h-9 w-9 items-center justify-center rounded-full hover:bg-muted text-muted-foreground transition-colors"
              aria-label="Toggle theme"
            >
              <Sun className="h-4 w-4 rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0" />
              <Moon className="absolute h-4 w-4 rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100" />
            </button>
          )}
          
          <button className="relative flex h-9 w-9 items-center justify-center rounded-full hover:bg-muted text-muted-foreground transition-colors">
            <Bell className="h-4 w-4" />
            <span className="absolute top-2 right-2.5 h-1.5 w-1.5 rounded-full bg-destructive"></span>
          </button>

          <button className="flex h-8 w-8 items-center justify-center rounded-full bg-muted overflow-hidden border border-border ml-2 hover:ring-2 ring-primary ring-offset-2 ring-offset-background transition-all">
            <User className="h-4 w-4 text-muted-foreground" />
          </button>
        </div>
      </div>
    </motion.header>
  );
}
