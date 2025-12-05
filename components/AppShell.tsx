'use client';

import { ReactNode } from 'react';
import { Navigation } from './Navigation';
import { Footer } from './Footer';

interface AppShellProps {
  children: ReactNode;
  variant?: 'default' | 'minimal' | 'dashboard';
}

export function AppShell({ children, variant = 'default' }: AppShellProps) {
  return (
    <div className="min-h-screen flex flex-col">
      <Navigation variant={variant} />
      <main className="flex-1">
        {children}
      </main>
      {variant !== 'minimal' && <Footer />}
    </div>
  );
}
