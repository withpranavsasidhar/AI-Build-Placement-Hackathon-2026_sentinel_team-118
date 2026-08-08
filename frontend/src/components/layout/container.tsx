"use client";

import { cn } from "@/lib/utils";

interface ContainerProps {
  children: React.ReactNode;
  className?: string;
  /** Max width variant */
  size?: "default" | "sm" | "lg" | "full";
}

const containerSizes = {
  sm: "max-w-4xl",
  default: "max-w-[1440px]",
  lg: "max-w-[1600px]",
  full: "max-w-full",
};

export function Container({
  children,
  className,
  size = "default",
}: ContainerProps) {
  return (
    <div
      className={cn(
        "mx-auto w-full px-4 sm:px-6 lg:px-8",
        containerSizes[size],
        className
      )}
    >
      {children}
    </div>
  );
}
