import React from 'react';
import { PageHeader } from '@/components/layout/PageHeader';
import { mockCameras, mockAlarms, mockEvents, mockServers, zones } from '@/data/mock';
import { Camera, AlertTriangle, Activity, Server, ShieldAlert } from 'lucide-react';
import { StatusBadge } from '@/components/shared/StatusBadge';
import { SeverityBadge } from '@/components/shared/SeverityBadge';
import { CameraFeedPlaceholder } from '@/components/shared/CameraFeedPlaceholder';

export default function Dashboard() {
  const onlineCameras = mockCameras.filter(c => c.status === 'online').length;
  const activeAlarms = mockAlarms.filter(a => a.status === 'active');
  const criticalAlarms = activeAlarms.filter(a => a.severity === 'CRITICAL').length;

  return (
    <div className="flex-1 flex flex-col h-full overflow-hidden bg-background">
      <PageHeader title="Dashboard Operacional" />
      
      <div className="flex-1 overflow-y-auto p-6 space-y-6">
        {/* Key Metrics Row */}
        <div className="grid grid-cols-4 gap-4">
          <div className="bg-card border border-card-border p-4 rounded-md">
            <div className="flex justify-between items-start mb-2">
              <span className="text-xs font-medium uppercase tracking-wider text-muted-foreground">Câmeras Online</span>
              <Camera size={16} className="text-muted-foreground" />
            </div>
            <div className="flex items-baseline gap-2">
              <span className="text-2xl font-semibold">{onlineCameras}</span>
              <span className="text-sm text-muted-foreground">/ {mockCameras.length}</span>
            </div>
            <div className="mt-2 text-xs text-emerald-500 font-medium">{(onlineCameras / mockCameras.length * 100).toFixed(0)}% operacionais</div>
          </div>
          
          <div className="bg-card border border-card-border p-4 rounded-md">
            <div className="flex justify-between items-start mb-2">
              <span className="text-xs font-medium uppercase tracking-wider text-muted-foreground">Alarmes Ativos</span>
              <Bell size={16} className="text-muted-foreground" />
            </div>
            <div className="text-2xl font-semibold text-destructive">{activeAlarms.length}</div>
            <div className="mt-2 text-xs text-muted-foreground font-medium">Requerem atenção</div>
          </div>

          <div className="bg-card border border-card-border p-4 rounded-md">
            <div className="flex justify-between items-start mb-2">
              <span className="text-xs font-medium uppercase tracking-wider text-muted-foreground">Críticos</span>
              <ShieldAlert size={16} className="text-destructive" />
            </div>
            <div className="text-2xl font-semibold text-destructive">{criticalAlarms}</div>
            <div className="mt-2 text-xs text-muted-foreground font-medium">Severidade máxima</div>
          </div>

          <div className="bg-card border border-card-border p-4 rounded-md">
            <div className="flex justify-between items-start mb-2">
              <span className="text-xs font-medium uppercase tracking-wider text-muted-foreground">Eventos (24h)</span>
              <Activity size={16} className="text-muted-foreground" />
            </div>
            <div className="text-2xl font-semibold">{mockEvents.length}</div>
            <div className="mt-2 text-xs text-muted-foreground font-medium">Registrados no sistema</div>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-6">
          {/* Main Feed / Left Column */}
          <div className="col-span-2 space-y-6">
            <div className="bg-card border border-card-border rounded-md flex flex-col h-[400px]">
              <div className="px-4 py-3 border-b border-border flex justify-between items-center">
                <h2 className="text-sm font-semibold tracking-tight uppercase">Monitoramento Crítico</h2>
                <span className="text-xs text-muted-foreground">Rotatividade Automática</span>
              </div>
              <div className="flex-1 p-4 grid grid-cols-2 gap-4">
                {mockCameras.filter(c => c.status === 'online').slice(0, 4).map(cam => (
                  <CameraFeedPlaceholder key={cam.id} camera={cam} className="rounded" />
                ))}
              </div>
            </div>

            <div className="bg-card border border-card-border rounded-md flex flex-col">
              <div className="px-4 py-3 border-b border-border flex justify-between items-center">
                <h2 className="text-sm font-semibold tracking-tight uppercase">Status por Zona</h2>
              </div>
              <div className="p-4 grid grid-cols-3 gap-4">
                {zones.map(zone => {
                  const zoneCams = mockCameras.filter(c => c.zone === zone);
                  const onlineZone = zoneCams.filter(c => c.status === 'online').length;
                  return (
                    <div key={zone} className="border border-border rounded p-3 bg-background/50">
                      <div className="text-xs font-medium text-foreground mb-2 truncate" title={zone}>{zone}</div>
                      <div className="flex justify-between items-end">
                        <div className="text-lg font-semibold">{onlineZone}<span className="text-xs text-muted-foreground">/{zoneCams.length}</span></div>
                        <StatusBadge status={onlineZone === zoneCams.length ? 'online' : 'warning'} />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right Column */}
          <div className="space-y-6">
            <div className="bg-card border border-card-border rounded-md flex flex-col">
              <div className="px-4 py-3 border-b border-border flex justify-between items-center">
                <h2 className="text-sm font-semibold tracking-tight uppercase">Alarmes Recentes</h2>
              </div>
              <div className="divide-y divide-border">
                {activeAlarms.slice(0, 5).map(alarm => (
                  <div key={alarm.id} className="p-3 hover:bg-muted/50 transition-colors">
                    <div className="flex justify-between items-start mb-1">
                      <SeverityBadge severity={alarm.severity} />
                      <span className="text-[10px] font-mono text-muted-foreground">
                        {new Date(alarm.timestamp).toLocaleTimeString()}
                      </span>
                    </div>
                    <div className="text-sm font-medium mt-2">{alarm.type}</div>
                    <div className="text-xs text-muted-foreground mt-1">{alarm.cameraId} • {mockCameras.find(c=>c.id === alarm.cameraId)?.location}</div>
                  </div>
                ))}
                {activeAlarms.length === 0 && (
                  <div className="p-6 text-center text-sm text-muted-foreground">Nenhum alarme ativo.</div>
                )}
              </div>
            </div>

            <div className="bg-card border border-card-border rounded-md flex flex-col">
              <div className="px-4 py-3 border-b border-border flex justify-between items-center">
                <h2 className="text-sm font-semibold tracking-tight uppercase">Saúde dos Servidores</h2>
              </div>
              <div className="p-4 space-y-4">
                {mockServers.map(server => (
                  <div key={server.id} className="space-y-2">
                    <div className="flex justify-between items-center">
                      <span className="text-xs font-medium">{server.name}</span>
                      <span className="text-[10px] font-mono text-muted-foreground">{server.status}</span>
                    </div>
                    <div className="flex gap-2">
                      <div className="flex-1">
                        <div className="flex justify-between text-[10px] mb-1">
                          <span className="text-muted-foreground">CPU</span>
                          <span className="font-mono">{server.cpu}%</span>
                        </div>
                        <div className="h-1 bg-border rounded-full overflow-hidden">
                          <div className="h-full bg-primary" style={{ width: `${server.cpu}%` }} />
                        </div>
                      </div>
                      <div className="flex-1">
                        <div className="flex justify-between text-[10px] mb-1">
                          <span className="text-muted-foreground">RAM</span>
                          <span className="font-mono">{server.ram}%</span>
                        </div>
                        <div className="h-1 bg-border rounded-full overflow-hidden">
                          <div className="h-full bg-primary" style={{ width: `${server.ram}%` }} />
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// Minimal Bell icon mock for the dashboard (since it's not imported)
function Bell(props: any) {
  return <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinelinejoin="round" {...props}><path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"/></svg>
}
