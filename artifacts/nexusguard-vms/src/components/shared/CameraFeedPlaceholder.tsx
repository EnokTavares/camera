import React from 'react';
import { Camera, AlertTriangle } from 'lucide-react';
import { Camera as CameraType } from '@/data/mock';

interface Props {
  camera: CameraType | null;
  className?: string;
  showControls?: boolean;
}

export function CameraFeedPlaceholder({ camera, className = "", showControls = false }: Props) {
  if (!camera) {
    return (
      <div className={`bg-card border border-border flex flex-col items-center justify-center text-muted-foreground ${className}`}>
        <Camera size={32} className="mb-2 opacity-20" />
        <span className="text-xs font-medium uppercase tracking-wider">Nenhuma Câmera</span>
      </div>
    );
  }

  if (camera.status === 'offline') {
    return (
      <div className={`bg-card border border-border relative flex flex-col items-center justify-center ${className}`}>
        <div className="absolute top-2 left-2 px-2 py-1 bg-black/60 rounded text-[10px] font-mono text-white">
          {camera.id}
        </div>
        <AlertTriangle size={32} className="mb-2 text-destructive opacity-50" />
        <span className="text-xs font-medium uppercase tracking-wider text-destructive">Sinal Perdido</span>
      </div>
    );
  }

  return (
    <div className={`bg-[#000] border border-border relative overflow-hidden group ${className}`}>
      {/* Fake video feed gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-slate-800 to-slate-950 opacity-40 mix-blend-overlay" />
      
      {/* Time and ID Overlay */}
      <div className="absolute top-2 left-2 flex flex-col gap-1">
        <div className="px-1.5 py-0.5 bg-black/60 rounded text-[10px] font-mono text-white shadow">
          {camera.id} - {camera.name}
        </div>
        <div className="px-1.5 py-0.5 bg-black/60 rounded text-[10px] font-mono text-white/70 shadow inline-block w-fit">
          {new Date().toISOString().substring(11, 19)} UTC
        </div>
      </div>

      {/* Status Badges */}
      <div className="absolute top-2 right-2 flex gap-1">
        {camera.isRecording && (
          <div className="flex items-center gap-1.5 px-1.5 py-0.5 rounded bg-black/60 backdrop-blur">
            <div className="w-1.5 h-1.5 rounded-full bg-destructive pulse-rec" />
            <span className="text-[9px] font-bold text-destructive tracking-wider">REC</span>
          </div>
        )}
        {camera.hasPTZ && (
          <div className="px-1.5 py-0.5 rounded bg-black/60 text-[9px] font-bold text-white/70 tracking-wider">
            PTZ
          </div>
        )}
      </div>

      {/* Grid overlay for tactical look */}
      <div className="absolute inset-0 pointer-events-none opacity-[0.03]" 
           style={{ backgroundImage: 'linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)', backgroundSize: '40px 40px' }} />
    </div>
  );
}
