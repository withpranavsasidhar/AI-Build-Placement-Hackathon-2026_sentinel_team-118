"use client";

import { cn } from "@/lib/utils";

interface SectionProps {
  children: React.ReactNode;
  className?: string;
  /** Section title */
  title?: string;
  /** Section description */
  description?: string;
  /** Right-aligned actions slot */
  actions?: React.ReactNode;
  /** Remove default padding */
  noPadding?: boolean;
}

export function Section({
  children,
  className,
  title,
  description,
  actions,
  noPadding = false,
}: SectionProps) {
  return (
    <section
      className={cn(
        !noPadding && "py-6",
        className
      )}
    >
      {(title || description || actions) && (
        <div className="mb-6 flex items-start justify-between gap-4">
          <div className="space-y-1">
            {title && (
              <h2 className="text-xl font-semibold tracking-tight">{title}</h2>
            )}
            {description && (
              <p className="text-sm text-muted-foreground">{description}</p>
            )}
          </div>
          {actions && (
            <div className="flex items-center gap-2 shrink-0">{actions}</div>
          )}
        </div>
      )}
      {children}
    </section>
  );
}
