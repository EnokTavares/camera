import React, { useState } from 'react';
import { PageHeader } from '@/components/layout/PageHeader';
import { mockCameras } from '@/data/mock';
import { CameraFeedPlaceholder } from '@/components/shared/CameraFeedPlaceholder';
import { Bookmark, MessageSquare, Download, Calendar, Play, Pause, SkipBack, SkipForward, Maximize2 } from 'lucide-react';

export default function Investigation() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [speed, setSpeed] = useState(1);
  const [slots, setSlots] = useState<string[]>([
    mockCameras[0].id,
    mockCameras[1].id,
    mockCameras[2].id,
    mockCameras[3].id
  ]);

  return (
    <div className="flex-1 flex flex-col h-full overflow-hidden bg-background">
      <PageHeader title="Investigação Sincronizada" breadcrumb={['Operações', 'Investigação']}>
        <button className="h-8 px-3 flex items-center gap-2 bg-secondary text-secondary-foreground text-xs font-medium rounded hover:bg-secondary/80 border border-border">
          <Bookmark size={14} />
          Salvar Workspace
        </button>
        <button className="h-8 px-3 flex items-center gap-2 bg-primary text-primary-foreground text-xs font-medium rounded hover:bg-primary/90 transition-colors">
          <Download size={14} />
          Exportar Evidência
        </button>
      </PageHeader>
      
      <div className="flex-1 flex flex-col overflow-hidden p-2 gap-2 bg-black">
        {/* 2x2 Grid */}
        <div className="grid grid-cols-2 grid-rows-2 gap-1 flex-1 min-h-0">
          {slots.map((camId, index) => {
            const cam = mockCameras.find(c => c.id === camId) || null;
            return (
              <div key={index} className="bg-card border border-border flex flex-col relative group">
                <div className="absolute top-2 right-2 z-10 opacity-0 group-hover:opacity-100 transition-opacity flex gap-1">
                  <select 
                    className="h-6 text-[10px] bg-black/80 border border-border rounded text-white px-1 outline-none"
                    value={camId}
                    onChange={(e) => {
                      const newSlots = [...slots];
                      newSlots[index] = e.target.value;
                      setSlots(newSlots);
                    }}
                  >
                    {mockCameras.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
                  </select>
                  <button className="h-6 w-6 flex items-center justify-center bg-black/80 border border-border rounded text-white hover:bg-muted/50">
                    <Maximize2 size={12} />
                  </button>
                </div>
                <CameraFeedPlaceholder camera={cam} className="flex-1" />
              </div>
            );
          })}
        </div>

        {/* Shared Timeline & Controls */}
        <div className="h-32 bg-card border border-card-border rounded-md flex flex-col overflow-hidden shrink-0">
          <div className="h-10 border-b border-border bg-muted/30 flex items-center px-4 justify-between">
            <div className="flex items-center gap-4">
              <button className="text-muted-foreground hover:text-foreground transition-colors"><SkipBack size={18} /></button>
              <button 
                className="w-8 h-8 flex items-center justify-center bg-primary text-primary-foreground rounded-full hover:bg-primary/90 transition-colors"
                onClick={() => setIsPlaying(!isPlaying)}
              >
                {isPlaying ? <Pause size={16} /> : <Play size={16} className="ml-0.5" />}
              </button>
              <button className="text-muted-foreground hover:text-foreground transition-colors"><SkipForward size={18} /></button>
              <div className="h-4 w-px bg-border mx-2" />
              <span className="font-mono text-sm font-medium">14:23:45</span>
            </div>
            
            <div className="flex items-center gap-4">
              <div className="flex bg-input border border-border rounded p-0.5">
                {[0.25, 0.5, 1, 2, 4].map(s => (
                  <button
                    key={s}
                    onClick={() => setSpeed(s)}
                    className={`px-2 h-6 rounded text-[10px] font-bold flex items-center justify-center transition-colors ${speed === s ? 'bg-sidebar-primary text-white' : 'text-muted-foreground hover:bg-muted'}`}
                  >
                    {s}x
                  </button>
                ))}
              </div>
              <div className="flex gap-2">
                <button className="h-8 w-8 flex items-center justify-center bg-secondary text-secondary-foreground rounded border border-border hover:bg-muted" title="Adicionar Marcador">
                  <Bookmark size={14} />
                </button>
                <button className="h-8 w-8 flex items-center justify-center bg-secondary text-secondary-foreground rounded border border-border hover:bg-muted" title="Adicionar Nota">
                  <MessageSquare size={14} />
                </button>
              </div>
            </div>
          </div>
          <div className="flex-1 relative p-4">
            <div className="absolute top-2 left-4 right-4 flex justify-between text-[10px] font-mono text-muted-foreground">
              <span>14:00</span><span>14:15</span><span>14:30</span><span>14:45</span><span>15:00</span>
            </div>
            
            <div className="absolute top-8 left-4 right-4 h-12 bg-muted/30 rounded border border-border/50 overflow-hidden flex flex-col gap-px">
               {slots.map((s, i) => (
                 <div key={i} className="flex-1 w-full bg-blue-500/40 relative">
                   <div className="absolute left-[30%] w-[10%] h-full bg-amber-500/80" />
                   <div className="absolute left-[45%] w-[2%] h-full bg-red-500/80" />
                 </div>
               ))}
            </div>

            <div className="absolute top-6 bottom-4 left-[40%] w-0.5 bg-primary z-10 flex flex-col items-center">
              <div className="w-0 h-0 border-l-4 border-r-4 border-t-4 border-l-transparent border-r-transparent border-t-primary -mt-1" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
