import React from 'react';
import { PageHeader } from '@/components/layout/PageHeader';
import { mockServers } from '@/data/mock';
import { Server as ServerIcon, Activity, Power, RefreshCw } from 'lucide-react';

export default function Servers() {
  return (
    <div className="flex-1 flex flex-col h-full overflow-hidden bg-background">
      <PageHeader title="Infraestrutura de Servidores" breadcrumb={['Sistema', 'Servidores']} />
      
      <div className="flex-1 overflow-y-auto p-6">
        <div className="grid grid-cols-2 gap-6">
          {mockServers.map(server => (
            <div key={server.id} className="bg-card border border-card-border rounded-md overflow-hidden">
              <div className="p-4 border-b border-border flex justify-between items-center bg-muted/30">
                <div className="flex items-center gap-3">
                  <div className={`p-2 rounded ${server.status === 'online' ? 'bg-emerald-500/10 text-emerald-500' : 'bg-amber-500/10 text-amber-500'}`}>
                    <ServerIcon size={20} />
                  </div>
                  <div>
                    <h3 className="font-bold text-base">{server.name}</h3>
                    <p className="text-xs text-muted-foreground">{server.type}</p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <span className="px-2 py-1 rounded bg-background border border-border text-[10px] font-mono">UP: {server.uptime}</span>
                  <div className="flex gap-1">
                    <button className="p-1.5 bg-background border border-border rounded hover:bg-muted" title="Reiniciar Serviço">
                      <RefreshCw size={14} />
                    </button>
                    <button className="p-1.5 bg-background border border-border rounded hover:bg-muted text-destructive" title="Desligar">
                      <Power size={14} />
                    </button>
                  </div>
                </div>
              </div>
              
              <div className="p-6 grid grid-cols-2 gap-6">
                {/* CPU */}
                <div>
                  <div className="flex justify-between items-end mb-2">
                    <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Uso de CPU</span>
                    <span className="font-mono font-medium">{server.cpu}%</span>
                  </div>
                  <div className="h-2 bg-input rounded-full overflow-hidden">
                    <div className="h-full bg-primary" style={{ width: `${server.cpu}%` }} />
                  </div>
                </div>

                {/* RAM */}
                <div>
                  <div className="flex justify-between items-end mb-2">
                    <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Uso de RAM</span>
                    <span className="font-mono font-medium">{server.ram}%</span>
                  </div>
                  <div className="h-2 bg-input rounded-full overflow-hidden">
                    <div className="h-full bg-primary" style={{ width: `${server.ram}%` }} />
                  </div>
                </div>
                
                {/* Storage */}
                <div className="col-span-2">
                  <div className="flex justify-between items-end mb-2">
                    <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Armazenamento</span>
                    <span className="font-mono font-medium">{server.storage}%</span>
                  </div>
                  <div className="h-2 bg-input rounded-full overflow-hidden">
                    <div className={`h-full ${server.storage > 85 ? 'bg-destructive' : 'bg-primary'}`} style={{ width: `${server.storage}%` }} />
                  </div>
                </div>

                {/* Network */}
                <div className="col-span-2 flex gap-4 p-3 bg-background border border-border rounded">
                   <div className="flex items-center gap-2 text-sm flex-1">
                     <Activity size={16} className="text-emerald-500" />
                     <span className="text-muted-foreground text-xs uppercase">Rx</span>
                     <span className="font-mono ml-auto">{server.networkDown}</span>
                   </div>
                   <div className="w-px bg-border" />
                   <div className="flex items-center gap-2 text-sm flex-1">
                     <Activity size={16} className="text-blue-500" />
                     <span className="text-muted-foreground text-xs uppercase">Tx</span>
                     <span className="font-mono ml-auto">{server.networkUp}</span>
                   </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
