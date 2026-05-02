import React, { useState } from 'react';
import { PageHeader } from '@/components/layout/PageHeader';
import { mockAlarms, mockCameras } from '@/data/mock';
import { SeverityBadge } from '@/components/shared/SeverityBadge';
import { StatusBadge } from '@/components/shared/StatusBadge';
import { CheckCircle, AlertOctagon, CornerUpRight, Camera } from 'lucide-react';
import { CameraFeedPlaceholder } from '@/components/shared/CameraFeedPlaceholder';

export default function Alarms() {
  const [activeTab, setActiveTab] = useState<'active' | 'acknowledged' | 'resolved'>('active');
  const [selectedAlarmId, setSelectedAlarmId] = useState<string | null>(mockAlarms.filter(a => a.status === 'active')[0]?.id || null);

  const filteredAlarms = mockAlarms.filter(a => a.status === activeTab);
  const selectedAlarm = mockAlarms.find(a => a.id === selectedAlarmId);
  const relatedCamera = selectedAlarm ? mockCameras.find(c => c.id === selectedAlarm.cameraId) : null;

  return (
    <div className="flex-1 flex flex-col h-full overflow-hidden bg-background">
      <PageHeader title="Gestão de Alarmes" breadcrumb={['Operações', 'Alarmes']} />
      
      <div className="flex-1 flex overflow-hidden">
        {/* Left List Pane */}
        <div className="w-[400px] border-r border-border flex flex-col bg-card">
          <div className="p-4 border-b border-border flex gap-2">
            {[
              { id: 'active', label: 'Ativos' },
              { id: 'acknowledged', label: 'Reconhecidos' },
              { id: 'resolved', label: 'Resolvidos' }
            ].map(tab => (
              <button
                key={tab.id}
                onClick={() => { setActiveTab(tab.id as any); setSelectedAlarmId(null); }}
                className={`flex-1 py-1.5 text-xs font-semibold rounded transition-colors ${activeTab === tab.id ? 'bg-primary text-primary-foreground' : 'bg-input text-muted-foreground hover:bg-muted'}`}
              >
                {tab.label}
              </button>
            ))}
          </div>
          
          <div className="flex-1 overflow-y-auto p-2 space-y-1">
            {filteredAlarms.map(alarm => (
              <div 
                key={alarm.id}
                onClick={() => setSelectedAlarmId(alarm.id)}
                className={`p-3 rounded border cursor-pointer transition-colors ${selectedAlarmId === alarm.id ? 'bg-accent border-accent-foreground/20' : 'bg-background border-border hover:bg-muted/50'}`}
              >
                <div className="flex justify-between items-start mb-2">
                  <div className="flex items-center gap-2">
                    <SeverityBadge severity={alarm.severity} />
                    <span className="text-[10px] font-mono text-muted-foreground">{alarm.id}</span>
                  </div>
                  <span className="text-xs font-mono">{new Date(alarm.timestamp).toLocaleTimeString()}</span>
                </div>
                <div className="text-sm font-medium mb-1">{alarm.type}</div>
                <div className="text-xs text-muted-foreground truncate">{alarm.cameraId} • {mockCameras.find(c=>c.id === alarm.cameraId)?.location}</div>
              </div>
            ))}
            {filteredAlarms.length === 0 && (
              <div className="p-8 text-center text-sm text-muted-foreground flex flex-col items-center">
                <CheckCircle size={32} className="mb-2 opacity-50" />
                <span>Nenhum alarme {activeTab === 'active' ? 'ativo' : activeTab === 'acknowledged' ? 'reconhecido' : 'resolvido'}</span>
              </div>
            )}
          </div>
        </div>

        {/* Right Detail Pane */}
        <div className="flex-1 flex flex-col bg-background overflow-hidden relative">
          {selectedAlarm ? (
            <div className="flex-1 overflow-y-auto p-6">
              <div className="max-w-3xl mx-auto space-y-6">
                
                <div className="flex justify-between items-start">
                  <div>
                    <div className="flex items-center gap-3 mb-2">
                      <h2 className="text-2xl font-bold tracking-tight">{selectedAlarm.type}</h2>
                      <SeverityBadge severity={selectedAlarm.severity} />
                    </div>
                    <p className="text-sm text-muted-foreground font-mono">{selectedAlarm.id} • {new Date(selectedAlarm.timestamp).toLocaleString()}</p>
                  </div>
                  
                  {selectedAlarm.status === 'active' && (
                    <div className="flex gap-2">
                      <button className="h-9 px-4 flex items-center gap-2 bg-primary text-primary-foreground text-sm font-medium rounded hover:bg-primary/90 transition-colors">
                        <CheckCircle size={16} />
                        Reconhecer
                      </button>
                      <button className="h-9 px-4 flex items-center gap-2 bg-secondary text-secondary-foreground text-sm font-medium rounded hover:bg-secondary/80 border border-border transition-colors">
                        <CornerUpRight size={16} />
                        Escalar
                      </button>
                    </div>
                  )}
                  {selectedAlarm.status === 'acknowledged' && (
                    <button className="h-9 px-4 flex items-center gap-2 bg-emerald-600 text-white text-sm font-medium rounded hover:bg-emerald-700 transition-colors">
                      <CheckCircle size={16} />
                      Marcar Resolvido
                    </button>
                  )}
                </div>

                <div className="bg-card border border-card-border p-4 rounded-md">
                  <h3 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-2">Descrição da Ocorrência</h3>
                  <p className="text-sm">{selectedAlarm.description}</p>
                </div>

                {relatedCamera && (
                  <div className="space-y-3">
                    <div className="flex justify-between items-center">
                      <h3 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Câmera Associada</h3>
                      <button className="text-xs font-medium text-primary hover:underline flex items-center gap-1">
                        <Camera size={14} />
                        Ver Gravação
                      </button>
                    </div>
                    
                    <div className="bg-card border border-card-border rounded-md p-4">
                      <div className="flex justify-between items-center mb-4">
                        <div>
                          <div className="text-sm font-medium">{relatedCamera.name} ({relatedCamera.id})</div>
                          <div className="text-xs text-muted-foreground">{relatedCamera.location}</div>
                        </div>
                        <StatusBadge status={relatedCamera.status} />
                      </div>
                      
                      <div className="h-[300px] w-full rounded border border-border overflow-hidden">
                        <CameraFeedPlaceholder camera={relatedCamera} className="w-full h-full" />
                      </div>
                    </div>
                  </div>
                )}
                
                <div className="bg-card border border-card-border rounded-md flex flex-col">
                    <div className="px-4 py-3 border-b border-border">
                      <h3 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Log de Atividades do Alarme</h3>
                    </div>
                    <div className="p-4 space-y-4">
                        <div className="flex gap-4">
                            <div className="w-24 text-xs font-mono text-muted-foreground shrink-0">{new Date(selectedAlarm.timestamp).toLocaleTimeString()}</div>
                            <div className="flex-1 text-sm">Alarme acionado automaticamente pelo sistema de VDA.</div>
                        </div>
                    </div>
                </div>

              </div>
            </div>
          ) : (
            <div className="flex-1 flex flex-col items-center justify-center text-muted-foreground">
              <AlertOctagon size={48} className="mb-4 opacity-20" />
              <p className="text-sm">Selecione um alarme para ver os detalhes</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
