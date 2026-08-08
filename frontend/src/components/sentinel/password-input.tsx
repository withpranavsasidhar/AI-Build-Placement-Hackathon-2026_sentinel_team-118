'use client';

import * as React from 'react';
import { Eye, EyeOff } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

export interface PasswordInputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  hint?: string;
}

export const PasswordInput = React.forwardRef<HTMLInputElement, PasswordInputProps>(
  ({ className, label, error, hint, id, ...props }, ref) => {
    const [showPassword, setShowPassword] = React.useState(false);
    const inputId = id || React.useId();

    return (
      <div className={cn('space-y-2', className)}>
        {label && <Label htmlFor={inputId}>{label}</Label>}
        <div className="relative">
          <Input
            type={showPassword ? 'text' : 'password'}
            id={inputId}
            className={cn(
              "pr-10",
              error && 'border-destructive focus-visible:ring-destructive'
            )}
            ref={ref}
            {...props}
          />
          <button
            type="button"
            className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground focus:outline-none"
            onClick={() => setShowPassword(!showPassword)}
            aria-label={showPassword ? 'Hide password' : 'Show password'}
          >
            {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
          </button>
        </div>
        {error && <p className="text-sm font-medium text-destructive">{error}</p>}
        {!error && hint && <p className="text-sm text-muted-foreground">{hint}</p>}
      </div>
    );
  }
);
PasswordInput.displayName = 'PasswordInput';
