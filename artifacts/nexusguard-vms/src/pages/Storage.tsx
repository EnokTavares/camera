import React from 'react';
import { PageHeader } from '@/components/layout/PageHeader';
import { mockStorageDrives } from '@/data/mock';
import { HardDrive, Settings } from 'lucide-react';

export default function Storage() {
  const totalStorage = mockStorageDrives.reduce((acc, curr) => acc + curr.totalGB, 0);
  const usedStorage = mockStorageDrives.reduce((acc, curr) => acc + curr.usedGB, 0);
  const percentUsed = (usedStorage / totalStorage) * 100;

  return (
    <div className="flex-1 flex flex-col h-full overflow-hidden bg-background">
      <PageHeader title="Armazenamento e Retenção" breadcrumb={['Sistema', 'Armazenamento']}>
        <button className="h-8 px-3 flex items-center gap-2 bg-secondary text-secondary-foreground text-xs font-medium rounded hover:bg-secondary/80 border border-border">
          <Settings size={14} />
          Políticas de Retenção
        </button>
      </PageHeader>
      
      <div className="flex-1 overflow-y-auto p-6 space-y-6">
        
        {/* Global Stats */}
        <div className="bg-card border border-card-border p-6 rounded-md flex gap-8 items-center">
          <div className="w-16 h-16 rounded-full border-4 border-border flex items-center justify-center relative">
             <div className="absolute inset-0 rounded-full border-4 border-primary" style={{ clipPath: `polygon(0 0, 100% 0, 100% ${percentUsed}%, 0 ${percentUsed}%)`}} />
             <span className="font-bold text-sm">{percentUsed.toFixed(0)}%</span>
          </div>
          <div className="flex-1">
            <h2 className="text-lg font-semibold mb-1">Capacidade Global</h2>
            <div className="flex gap-6 text-sm">
              <div className="space-y-1"><span className="text-muted-foreground uppercase text-[10px] font-bold tracking-wider">Total</span><div className="font-mono">{(totalStorage/1000).toFixed(1)} TB</div></div>
              <div className="space-y-1"><span className="text-muted-foreground uppercase text-[10px] font-bold tracking-wider">Utilizado</span><div className="font-mono text-primary">{(usedStorage/1000).toFixed(1)} TB</div></div>
              <div className="space-y-1"><span className="text-muted-foreground uppercase text-[10px] font-bold tracking-wider">Livre</span><div className="font-mono text-emerald-500">{((totalStorage-usedStorage)/1000).toFixed(1)} TB</div></div>
            </div>
          </div>
        </div>

        {/* Drives Table */}
        <div className="bg-card border border-card-border rounded-md overflow-hidden flex flex-col">
          <div className="p-4 border-b border-border">
            <h3 className="text-sm font-semibold tracking-tight uppercase">Discos e Volumes</h3>
          </div>
          <table className="w-full text-left text-sm whitespace-nowrap">
            <thead className="bg-muted/50">
              <tr>
                <th className="px-4 py-3 font-semibold text-muted-foreground text-xs uppercase tracking-wider">Servidor</th>
                <th className="px-4 py-3 font-semibold text-muted-foreground text-xs uppercase tracking-wider">Disco / Volume</th>
                <th className="px-4 py-3 font-semibold text-muted-foreground text-xs uppercase tracking-wider">Tipo</th>
                <th className="px-4 py-3 font-semibold text-muted-foreground text-xs uppercase tracking-wider">Uso</th>
                <th className="px-4 py-3 font-semibold text-muted-foreground text-xs uppercase tracking-wider">Saúde</th>
                <th className="px-4 py-3 font-semibold text-muted-foreground text-xs uppercase tracking-wider">Temp</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {mockStorageDrives.map(drive => {
                const percent = (drive.usedGB / drive.totalGB) * 100;
                return (
                  <tr key={drive.id} className="hover:bg-muted/30 transition-colors">
                    <td className="px-4 py-3 font-mono text-xs">{drive.serverId}</td>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-2">
                        <HardDrive size={14} className="text-muted-foreground" />
                        <span className="font-medium">{drive.name}</span>
                      </div>
                    </td>
                    <td className="px-4 py-3 text-xs">{drive.type}</td>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-3 w-48">
                        <span className="font-mono text-[10px] w-8 text-right">{percent.toFixed(0)}%</span>
                        <div className="flex-1 h-1.5 bg-input rounded-full overflow-hidden">
                          <div className={`h-full ${percent > 90 ? 'bg-destructive' : 'bg-primary'}`} style={{ width: `${percent}%` }} />
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-3">
                      {drive.health === 'good' && <span className="px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-500 text-[10px] font-bold uppercase">OK</span>}
                      {drive.health === 'warning' && <span className="px-2 py-0.5 rounded bg-amber-500/10 text-amber-500 text-[10px] font-bold uppercase">Aviso</span>}
                      {drive.health === 'critical' && <span className="px-2 py-0.5 rounded bg-destructive/10 text-destructive text-[10px] font-bold uppercase">Crítico</span>}
                    </td>
                    <td className="px-4 py-3 font-mono text-xs">{drive.temperature}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
