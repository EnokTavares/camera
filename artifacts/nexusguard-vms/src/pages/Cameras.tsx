import React, { useState } from 'react';
import { PageHeader } from '@/components/layout/PageHeader';
import { mockCameras, zones } from '@/data/mock';
import { CameraFeedPlaceholder } from '@/components/shared/CameraFeedPlaceholder';
import { LayoutGrid, Filter, Maximize2 } from 'lucide-react';

export default function Cameras() {
  const [gridSize, setGridSize] = useState(3); // 3x3 default
  const [selectedZone, setSelectedZone] = useState<string | 'all'>('all');

  const filteredCameras = mockCameras.filter(c => selectedZone === 'all' || c.zone === selectedZone);
  const visibleCameras = filteredCameras.slice(0, gridSize * gridSize);

  const getGridClass = () => {
    switch(gridSize) {
      case 1: return 'grid-cols-1';
      case 2: return 'grid-cols-2';
      case 3: return 'grid-cols-3';
      case 4: return 'grid-cols-4';
      case 6: return 'grid-cols-6';
      default: return 'grid-cols-3';
    }
  };

  return (
    <div className="flex-1 flex flex-col h-full overflow-hidden bg-background">
      <PageHeader title="Câmeras ao Vivo" breadcrumb={['Monitoramento', 'Câmeras ao Vivo']}>
        <div className="flex items-center gap-2 mr-4">
          <select 
            className="h-8 bg-input border border-border rounded text-xs font-medium px-2 focus:outline-none focus:ring-1 focus:ring-primary"
            value={selectedZone}
            onChange={(e) => setSelectedZone(e.target.value)}
          >
            <option value="all">Todas as Zonas</option>
            {zones.map(z => <option key={z} value={z}>{z}</option>)}
          </select>
          
          <div className="flex bg-input border border-border rounded p-0.5">
            {[1, 2, 3, 4, 6].map(size => (
              <button
                key={size}
                onClick={() => setGridSize(size)}
                className={`w-8 h-7 rounded text-xs font-bold flex items-center justify-center transition-colors ${gridSize === size ? 'bg-sidebar-primary text-white' : 'text-muted-foreground hover:bg-muted'}`}
              >
                {size}x{size}
              </button>
            ))}
          </div>
          <button className="h-8 px-3 flex items-center gap-2 bg-secondary text-secondary-foreground text-xs font-medium rounded hover:bg-secondary/80 border border-border">
            <Maximize2 size={14} />
            Ecrã Inteiro
          </button>
        </div>
      </PageHeader>
      
      <div className="flex-1 p-2 bg-black overflow-hidden flex flex-col">
        <div className={`grid ${getGridClass()} gap-1 h-full w-full`}>
          {Array.from({ length: gridSize * gridSize }).map((_, i) => {
            const cam = visibleCameras[i];
            return (
              <div key={i} className="relative w-full h-full min-h-[150px] bg-card border border-border flex items-center justify-center">
                {cam ? (
                  <CameraFeedPlaceholder camera={cam} className="absolute inset-0" />
                ) : (
                  <div className="text-muted-foreground/30 flex flex-col items-center">
                    <Camera size={24} className="mb-2" />
                    <span className="text-[10px] font-bold uppercase tracking-widest">Sinal Vazio</span>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
