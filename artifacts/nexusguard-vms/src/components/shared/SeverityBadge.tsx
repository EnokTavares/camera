import React from 'react';
import { AlarmSeverity } from '@/data/mock';

export function SeverityBadge({ severity }: { severity: AlarmSeverity }) {
  const config = {
    CRITICAL: 'bg-destructive/10 text-destructive border-destructive/20',
    HIGH: 'bg-orange-500/10 text-orange-500 border-orange-500/20',
    MEDIUM: 'bg-amber-500/10 text-amber-500 border-amber-500/20',
    LOW: 'bg-blue-500/10 text-blue-500 border-blue-500/20'
  }[severity];

  const labels = {
    CRITICAL: 'CRÍTICO',
    HIGH: 'ALTO',
    MEDIUM: 'MÉDIO',
    LOW: 'BAIXO'
  };

  return (
    <span className={`px-2 py-0.5 rounded-full border text-[10px] font-bold tracking-wider ${config}`}>
      {labels[severity]}
    </span>
  );
}
