import React from 'react';
import { ChevronRight } from 'lucide-react';

interface PageHeaderProps {
  title: string;
  breadcrumb?: string[];
  children?: React.ReactNode;
}

export function PageHeader({ title, breadcrumb = [], children }: PageHeaderProps) {
  return (
    <div className="h-14 shrink-0 sticky top-0 bg-background/95 backdrop-blur z-40 border-b border-border px-6 flex items-center justify-between">
      <div className="flex items-center gap-4">
        {breadcrumb.length > 0 && (
          <div className="hidden md:flex items-center gap-1 text-sm text-muted-foreground">
            {breadcrumb.map((item, index) => (
              <React.Fragment key={index}>
                <span>{item}</span>
                {index < breadcrumb.length - 1 && <ChevronRight size={14} />}
              </React.Fragment>
            ))}
            <ChevronRight size={14} />
          </div>
        )}
        <h1 className="text-xl font-semibold text-foreground tracking-tight">{title}</h1>
      </div>
      
      {children && (
        <div className="flex items-center gap-3">
          {children}
        </div>
      )}
    </div>
  );
}
