'use client';

import * as React from 'react';
import { Search, X, Loader2 } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Input } from '@/components/ui/input';

export interface SearchInputProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'onChange'> {
  value?: string;
  onChange?: (value: string) => void;
  onSearch?: (value: string) => void;
  loading?: boolean;
  shortcutHint?: string;
}

export const SearchInput = React.forwardRef<HTMLInputElement, SearchInputProps>(
  ({ className, value, onChange, onSearch, loading, shortcutHint, ...props }, ref) => {
    const [localValue, setLocalValue] = React.useState(value || '');
    
    React.useEffect(() => {
      setLocalValue(value || '');
    }, [value]);

    React.useEffect(() => {
      const timer = setTimeout(() => {
        if (localValue !== value) {
          onChange?.(localValue);
        }
      }, 300);
      return () => clearTimeout(timer);
    }, [localValue, onChange, value]);

    const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
      if (e.key === 'Enter') {
        e.preventDefault();
        onSearch?.(localValue);
      }
      props.onKeyDown?.(e);
    };

    return (
      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" size={16} />
        <Input
          ref={ref}
          value={localValue}
          onChange={(e) => setLocalValue(e.target.value)}
          onKeyDown={handleKeyDown}
          className={cn("pl-9 pr-12 rounded-full", className)}
          {...props}
        />
        <div className="absolute right-3 top-1/2 -translate-y-1/2 flex items-center gap-1.5">
          {loading ? (
            <Loader2 className="animate-spin text-muted-foreground" size={16} />
          ) : localValue ? (
            <button
              type="button"
              onClick={() => {
                setLocalValue('');
                onChange?.('');
                onSearch?.('');
              }}
              className="text-muted-foreground hover:text-foreground focus:outline-none"
              aria-label="Clear search"
            >
              <X size={16} />
            </button>
          ) : shortcutHint ? (
            <kbd className="hidden sm:inline-flex h-5 items-center gap-1 rounded border bg-muted px-1.5 font-mono text-[10px] font-medium text-muted-foreground">
              {shortcutHint}
            </kbd>
          ) : null}
        </div>
      </div>
    );
  }
);
SearchInput.displayName = 'SearchInput';
