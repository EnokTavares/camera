import React from 'react';
import { CameraStatus } from '@/data/mock';

interface StatusBadgeProps {
  status: CameraStatus | 'recording';
}

export function StatusBadge({ status }: StatusBadgeProps) {
  if (status === 'recording') {
    return (
      <div className="flex items-center gap-1.5 px-2 py-0.5 rounded bg-background/80 border border-border backdrop-blur">
        <div className="w-2 h-2 rounded-full bg-destructive pulse-rec" />
        <span className="text-[10px] font-bold text-destructive tracking-wider">REC</span>
      </div>
    );
  }

  const config = {
    online: { color: 'bg-[hsl(var(--status-online))]', text: 'ONLINE' },
    offline: { color: 'bg-[hsl(var(--status-offline))]', text: 'OFFLINE' },
    warning: { color: 'bg-[hsl(var(--status-warning))]', text: 'AVISO' }
  }[status];

  return (
    <div className="flex items-center gap-1.5">
      <div className={`w-2 h-2 rounded-full ${config.color}`} />
      <span className="text-xs font-medium text-foreground">{config.text}</span>
    </div>
  );
}
