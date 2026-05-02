import React from 'react';
import { PageHeader } from '@/components/layout/PageHeader';
import { mockCameras, zones } from '@/data/mock';
import { Camera, Maximize2, Layers } from 'lucide-react';
import { StatusBadge } from '@/components/shared/StatusBadge';

export default function MapPage() {
  return (
    <div className="flex-1 flex flex-col h-full overflow-hidden bg-background">
      <PageHeader title="Mapa / Planta" breadcrumb={['Operações', 'Mapa']}>
        <button className="h-8 px-3 flex items-center gap-2 bg-secondary text-secondary-foreground text-xs font-medium rounded hover:bg-secondary/80 border border-border">
          <Layers size={14} />
          Piso 1 - Térreo
        </button>
      </PageHeader>
      
      <div className="flex-1 flex overflow-hidden">
        <div className="flex-1 relative bg-[#0a0e17] overflow-hidden flex items-center justify-center p-8">
          {/* Grid background */}
          <div className="absolute inset-0 opacity-[0.05] pointer-events-none" style={{ backgroundImage: 'linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)', backgroundSize: '40px 40px' }} />
          
          {/* Controls */}
          <div className="absolute bottom-4 right-4 flex flex-col gap-2">
             <button className="w-8 h-8 bg-card border border-border rounded flex items-center justify-center hover:bg-muted text-foreground">+</button>
             <button className="w-8 h-8 bg-card border border-border rounded flex items-center justify-center hover:bg-muted text-foreground">-</button>
             <button className="w-8 h-8 bg-card border border-border rounded flex items-center justify-center hover:bg-muted text-foreground mt-2"><Maximize2 size={14} /></button>
          </div>

          {/* SVG Map Container */}
          <div className="relative w-full max-w-4xl aspect-[4/3] bg-card/20 border border-border rounded-lg shadow-2xl backdrop-blur-sm">
            <svg viewBox="0 0 800 600" className="w-full h-full opacity-80">
              {/* Building outline */}
              <path d="M 50 50 L 750 50 L 750 550 L 50 550 Z" fill="none" stroke="currentColor" strokeWidth="4" className="text-border" />
              
              {/* Internal walls */}
              <path d="M 250 50 L 250 350 L 50 350" fill="none" stroke="currentColor" strokeWidth="2" className="text-muted-foreground" />
              <path d="M 550 50 L 550 250 L 750 250" fill="none" stroke="currentColor" strokeWidth="2" className="text-muted-foreground" />
              <path d="M 250 350 L 750 350" fill="none" stroke="currentColor" strokeWidth="2" className="text-muted-foreground" />
              <path d="M 400 350 L 400 550" fill="none" stroke="currentColor" strokeWidth="2" className="text-muted-foreground" />
              
              {/* Zones Text */}
              <text x="150" y="200" fill="currentColor" className="text-xs font-mono opacity-50" textAnchor="middle">ÁREA DE PRODUÇÃO</text>
              <text x="400" y="150" fill="currentColor" className="text-xs font-mono opacity-50" textAnchor="middle">CORREDORES / ESCRITÓRIOS</text>
              <text x="650" y="150" fill="currentColor" className="text-xs font-mono opacity-50" textAnchor="middle">DATA CENTER</text>
              <text x="225" y="450" fill="currentColor" className="text-xs font-mono opacity-50" textAnchor="middle">PORTARIA PRINCIPAL</text>
              <text x="575" y="450" fill="currentColor" className="text-xs font-mono opacity-50" textAnchor="middle">ESTACIONAMENTO NORTE</text>
            </svg>

            {/* Camera Icons absolute positioned over SVG */}
            {/* Portaria */}
            <div className="absolute top-[80%] left-[20%] text-emerald-500 cursor-pointer group">
              <Camera size={20} className="filter drop-shadow-md" />
              <div className="absolute top-full left-1/2 -translate-x-1/2 mt-2 px-2 py-1 bg-black/90 text-white text-[10px] rounded opacity-0 group-hover:opacity-100 whitespace-nowrap z-10 font-mono">CAM-001 (Online)</div>
            </div>
            
            {/* Produção */}
            <div className="absolute top-[30%] left-[15%] text-emerald-500 cursor-pointer group">
              <Camera size={20} className="filter drop-shadow-md" />
              <div className="absolute top-full left-1/2 -translate-x-1/2 mt-2 px-2 py-1 bg-black/90 text-white text-[10px] rounded opacity-0 group-hover:opacity-100 whitespace-nowrap z-10 font-mono">CAM-017 (Online)</div>
            </div>

            {/* Data Center - Warning */}
            <div className="absolute top-[20%] left-[80%] text-amber-500 cursor-pointer group">
              <Camera size={20} className="filter drop-shadow-md animate-pulse" />
              <div className="absolute top-full left-1/2 -translate-x-1/2 mt-2 px-2 py-1 bg-black/90 text-white text-[10px] rounded opacity-0 group-hover:opacity-100 whitespace-nowrap z-10 font-mono">CAM-044 (Aviso)</div>
            </div>
          </div>
        </div>

        <div className="w-[300px] border-l border-border bg-card flex flex-col">
          <div className="p-4 border-b border-border">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Filtros e Legenda</h3>
          </div>
          <div className="p-4 space-y-4 flex-1 overflow-y-auto">
            <div>
              <h4 className="text-[10px] font-bold uppercase text-muted-foreground mb-2">Status</h4>
              <div className="space-y-2">
                <label className="flex items-center gap-2 text-sm cursor-pointer">
                  <input type="checkbox" defaultChecked className="rounded border-border text-primary bg-input" />
                  <div className="w-2 h-2 rounded-full bg-emerald-500" /> Online
                </label>
                <label className="flex items-center gap-2 text-sm cursor-pointer">
                  <input type="checkbox" defaultChecked className="rounded border-border text-primary bg-input" />
                  <div className="w-2 h-2 rounded-full bg-red-500" /> Offline
                </label>
                <label className="flex items-center gap-2 text-sm cursor-pointer">
                  <input type="checkbox" defaultChecked className="rounded border-border text-primary bg-input" />
                  <div className="w-2 h-2 rounded-full bg-amber-500" /> Aviso
                </label>
              </div>
            </div>
            
            <div className="h-px bg-border my-4" />
            
            <div>
              <h4 className="text-[10px] font-bold uppercase text-muted-foreground mb-2">Zonas</h4>
              <div className="space-y-2">
                {zones.map((zone) => (
                   <label key={zone} className="flex items-center gap-2 text-sm cursor-pointer truncate">
                     <input type="checkbox" defaultChecked className="rounded border-border text-primary bg-input" />
                     {zone}
                   </label>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
