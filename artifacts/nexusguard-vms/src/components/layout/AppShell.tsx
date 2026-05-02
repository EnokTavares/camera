import React, { useEffect } from 'react';
import { useLocation } from 'wouter';
import { useAppContext } from '@/contexts/AppContext';
import { Sidebar } from './Sidebar';
import { TelemetryFooter } from './TelemetryFooter';
import { PageHeader } from './PageHeader';

export function AppShell({ children }: { children: React.ReactNode }) {
  const { isAuthenticated, isSidebarCollapsed, setIsSidebarCollapsed } = useAppContext();
  const [location, setLocation] = useLocation();

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;

      if (e.key === '[') {
        setIsSidebarCollapsed(!isSidebarCollapsed);
      }

      if (e.key === 'g') {
        const handler = (e2: KeyboardEvent) => {
          switch (e2.key) {
            case 'd': setLocation('/dashboard'); break;
            case 'c': setLocation('/cameras'); break;
            case 'a': setLocation('/alarms'); break;
            case 'e': setLocation('/events'); break;
          }
          window.removeEventListener('keydown', handler);
        };
        window.addEventListener('keydown', handler);
        setTimeout(() => window.removeEventListener('keydown', handler), 1000);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isSidebarCollapsed, setIsSidebarCollapsed, setLocation]);

  if (!isAuthenticated) {
    return <>{children}</>;
  }

  return (
    <div className="flex h-screen w-full overflow-hidden bg-background text-foreground">
      <Sidebar />
      <div className="flex flex-col flex-1 min-w-0 overflow-hidden pb-[36px]">
        {children}
      </div>
      <TelemetryFooter />
    </div>
  );
}
