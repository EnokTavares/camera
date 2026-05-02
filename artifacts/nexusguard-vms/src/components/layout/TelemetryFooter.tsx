import React, { useEffect, useState } from 'react';
import { Activity, Clock } from 'lucide-react';
import { useAppContext } from '@/contexts/AppContext';

export function TelemetryFooter() {
  const { activeAlarmsCount } = useAppContext();
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const formatUTC = (date: Date) => {
    return date.toISOString().replace('T', ' ').substring(0, 19) + ' UTC';
  };

  return (
    <div className="fixed bottom-0 left-0 right-0 h-[36px] bg-[#0a0e17] border-t border-[#1f2937] text-[#8b949e] flex items-center justify-between px-4 font-mono text-[11px] z-50">
      <div className="flex items-center gap-6">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-[#22c55e]" />
          <span>38/48 Câmeras Online</span>
        </div>
        
        <div className="w-px h-4 bg-[#1f2937]" />
        
        <div className="flex items-center gap-2">
          <div className={`w-2 h-2 rounded-full ${activeAlarmsCount > 0 ? 'bg-[#ef4444] animate-pulse' : 'bg-[#6b7280]'}`} />
          <span className={activeAlarmsCount > 0 ? 'text-[#ef4444] font-bold' : ''}>
            {activeAlarmsCount} Alarmes Ativos
          </span>
        </div>
      </div>

      <div className="flex items-center gap-6">
        <div className="flex items-center gap-4">
          <span className="flex items-center gap-1">CPU: <span className="text-[#e5e7eb]">34%</span></span>
          <span className="flex items-center gap-1">RAM: <span className="text-[#e5e7eb]">67%</span></span>
          <span className="flex items-center gap-1">STR: <span className="text-[#e5e7eb]">78%</span></span>
        </div>

        <div className="w-px h-4 bg-[#1f2937]" />

        <div className="flex items-center gap-4">
          <span className="flex items-center gap-1 text-[#22c55e]">↑ 850 Mbps</span>
          <span className="flex items-center gap-1 text-[#3b82f6]">↓ 120 Mbps</span>
        </div>

        <div className="w-px h-4 bg-[#1f2937]" />

        <div className="flex items-center gap-2 text-[#e5e7eb]">
          <Clock size={12} />
          {formatUTC(time)}
        </div>
      </div>
    </div>
  );
}
