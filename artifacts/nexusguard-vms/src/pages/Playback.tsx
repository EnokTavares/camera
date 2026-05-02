import React, { useState } from 'react';
import { PageHeader } from '@/components/layout/PageHeader';
import { mockCameras, zones } from '@/data/mock';
import { CameraFeedPlaceholder } from '@/components/shared/CameraFeedPlaceholder';
import { Play, Pause, SkipBack, SkipForward, FastForward, Settings, Calendar, Download } from 'lucide-react';

export default function Playback() {
  const [selectedCameraId, setSelectedCameraId] = useState<string | null>(mockCameras[0].id);
  const [isPlaying, setIsPlaying] = useState(false);
  const [speed, setSpeed] = useState(1);

  const selectedCamera = mockCameras.find(c => c.id === selectedCameraId) || null;

  return (
    <div className="flex-1 flex flex-col h-full overflow-hidden bg-background">
      <PageHeader title="Playback de Gravações" breadcrumb={['Monitoramento', 'Playback']}>
        <button className="h-8 px-3 flex items-center gap-2 bg-secondary text-secondary-foreground text-xs font-medium rounded hover:bg-secondary/80 border border-border">
          <Download size={14} />
          Exportar Clipe
        </button>
      </PageHeader>
      
      <div className="flex-1 flex overflow-hidden p-4 gap-4">
        {/* Left Sidebar - Camera Tree */}
        <div className="w-[280px] bg-card border border-card-border rounded-md flex flex-col overflow-hidden shrink-0">
          <div className="p-3 border-b border-border bg-muted/30 flex justify-between items-center">
            <h3 className="text-xs font-semibold uppercase tracking-wider">Câmeras</h3>
            <Filter size={14} className="text-muted-foreground" />
          </div>
          <div className="flex-1 overflow-y-auto p-2">
            {zones.map(zone => {
              const zoneCams = mockCameras.filter(c => c.zone === zone);
              return (
                <div key={zone} className="mb-4 last:mb-0">
                  <div className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground mb-2 px-2">{zone}</div>
                  <div className="space-y-0.5">
                    {zoneCams.map(cam => (
                      <button
                        key={cam.id}
                        onClick={() => setSelectedCameraId(cam.id)}
                        className={`w-full text-left px-2 py-1.5 rounded flex items-center gap-2 text-xs transition-colors ${selectedCameraId === cam.id ? 'bg-primary text-primary-foreground font-medium' : 'text-foreground hover:bg-muted'}`}
                      >
                        <div className={`w-1.5 h-1.5 rounded-full ${cam.status === 'online' ? 'bg-emerald-500' : 'bg-red-500'}`} />
                        <span className="truncate">{cam.name}</span>
                      </button>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right Main Area - Player & Timeline */}
        <div className="flex-1 flex flex-col gap-4 min-w-0">
          {/* Player */}
          <div className="bg-black border border-border rounded-md overflow-hidden flex-1 relative flex flex-col">
            <CameraFeedPlaceholder camera={selectedCamera} className="flex-1" />
            
            {/* Player Controls */}
            <div className="h-12 bg-card/90 backdrop-blur border-t border-border flex items-center px-4 justify-between shrink-0 absolute bottom-0 left-0 right-0 z-10">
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
                  {[0.5, 1, 2, 4, 8].map(s => (
                    <button
                      key={s}
                      onClick={() => setSpeed(s)}
                      className={`px-2 h-6 rounded text-[10px] font-bold flex items-center justify-center transition-colors ${speed === s ? 'bg-sidebar-primary text-white' : 'text-muted-foreground hover:bg-muted'}`}
                    >
                      {s}x
                    </button>
                  ))}
                </div>
                <button className="text-muted-foreground hover:text-foreground transition-colors"><Settings size={18} /></button>
              </div>
            </div>
          </div>

          {/* Timeline Bar */}
          <div className="h-32 bg-card border border-card-border rounded-md flex flex-col overflow-hidden shrink-0">
            <div className="h-8 border-b border-border bg-muted/30 flex items-center px-4 justify-between">
              <div className="flex items-center gap-2 text-xs font-medium">
                <Calendar size={14} className="text-muted-foreground" />
                {new Date().toLocaleDateString('pt-PT')}
              </div>
              <div className="flex items-center gap-4 text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
                <div className="flex items-center gap-1"><div className="w-2 h-2 bg-blue-500 rounded-sm" /> Gravação</div>
                <div className="flex items-center gap-1"><div className="w-2 h-2 bg-amber-500 rounded-sm" /> Movimento</div>
                <div className="flex items-center gap-1"><div className="w-2 h-2 bg-red-500 rounded-sm" /> Alarme</div>
              </div>
            </div>
            <div className="flex-1 relative p-4">
              {/* Mock Timeline Ruler */}
              <div className="absolute top-2 left-4 right-4 flex justify-between text-[10px] font-mono text-muted-foreground">
                <span>00:00</span><span>04:00</span><span>08:00</span><span>12:00</span><span>16:00</span><span>20:00</span><span>24:00</span>
              </div>
              
              {/* Mock Video Segments */}
              <div className="absolute top-8 left-4 right-4 h-12 bg-muted/30 rounded border border-border/50 overflow-hidden flex">
                <div className="w-1/4 h-full bg-blue-500/80 border-r border-background" />
                <div className="w-[5%] h-full bg-amber-500/90 border-r border-background" />
                <div className="w-[10%] h-full bg-blue-500/80 border-r border-background" />
                <div className="w-[2%] h-full bg-red-500/90 border-r border-background" />
                <div className="w-1/3 h-full bg-blue-500/80 border-r border-background" />
                <div className="w-[5%] h-full bg-muted border-r border-background" title="No recording" />
                <div className="flex-1 h-full bg-blue-500/80" />
              </div>

              {/* Playhead */}
              <div className="absolute top-6 bottom-4 left-[60%] w-0.5 bg-primary z-10 flex flex-col items-center">
                <div className="w-0 h-0 border-l-4 border-r-4 border-t-4 border-l-transparent border-r-transparent border-t-primary -mt-1" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// Minimal Filter icon mock
function Filter(props: any) {
  return <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinelinejoin="round" {...props}><polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3"/></svg>
}
