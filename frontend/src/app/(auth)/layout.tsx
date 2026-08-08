import React from 'react';

export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen flex w-full overflow-hidden bg-background">
      {children}
    </div>
  );
}
