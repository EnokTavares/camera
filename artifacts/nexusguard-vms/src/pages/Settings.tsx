import React, { useState } from 'react';
import { PageHeader } from '@/components/layout/PageHeader';
import { Save } from 'lucide-react';

export default function Settings() {
  const [activeTab, setActiveTab] = useState('sistema');

  const tabs = [
    { id: 'sistema', label: 'Sistema VMS' },
    { id: 'rede', label: 'Rede e Conectividade' },
    { id: 'seguranca', label: 'Segurança' },
    { id: 'licenca', label: 'Licença' }
  ];

  return (
    <div className="flex-1 flex flex-col h-full overflow-hidden bg-background">
      <PageHeader title="Configurações do Sistema" breadcrumb={['Sistema', 'Configurações']}>
        <button className="h-8 px-3 flex items-center gap-2 bg-primary text-primary-foreground text-xs font-medium rounded hover:bg-primary/90 transition-colors">
          <Save size={14} />
          Guardar Alterações
        </button>
      </PageHeader>
      
      <div className="flex-1 flex overflow-hidden">
        {/* Sidebar Tabs */}
        <div className="w-56 border-r border-border bg-card p-4 flex flex-col gap-1">
          {tabs.map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`w-full text-left px-3 py-2 text-sm font-medium rounded transition-colors ${activeTab === tab.id ? 'bg-primary text-primary-foreground' : 'text-muted-foreground hover:bg-muted hover:text-foreground'}`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Content Area */}
        <div className="flex-1 overflow-y-auto p-8">
          <div className="max-w-2xl">
            {activeTab === 'sistema' && (
              <div className="space-y-8">
                <div>
                  <h2 className="text-lg font-semibold mb-4">Identificação do Sistema</h2>
                  <div className="space-y-4 bg-card border border-card-border p-4 rounded-md">
                    <div className="space-y-1.5">
                      <label className="text-xs font-medium uppercase tracking-wider text-muted-foreground">Nome da Instalação</label>
                      <input type="text" className="w-full h-9 bg-input border border-border rounded px-3 text-sm focus:outline-none focus:ring-1 focus:ring-primary" defaultValue="Sede Principal Lisboa" />
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-xs font-medium uppercase tracking-wider text-muted-foreground">Fuso Horário Principal</label>
                      <select className="w-full h-9 bg-input border border-border rounded px-3 text-sm focus:outline-none focus:ring-1 focus:ring-primary">
                        <option>UTC (Coordinated Universal Time)</option>
                        <option selected>Europe/Lisbon (WEST/WET)</option>
                      </select>
                    </div>
                  </div>
                </div>

                <div>
                  <h2 className="text-lg font-semibold mb-4">Políticas Globais</h2>
                  <div className="space-y-4 bg-card border border-card-border p-4 rounded-md">
                    <label className="flex items-center justify-between">
                      <div>
                        <div className="text-sm font-medium">Sincronização de Relógio via NTP</div>
                        <div className="text-xs text-muted-foreground">Obrigar câmeras a sincronizar o horário com o servidor.</div>
                      </div>
                      <input type="checkbox" defaultChecked className="w-4 h-4 rounded border-border text-primary bg-input" />
                    </label>
                    <div className="h-px bg-border" />
                    <label className="flex items-center justify-between">
                      <div>
                        <div className="text-sm font-medium">Modo Escuro Forçado</div>
                        <div className="text-xs text-muted-foreground">Não permitir que operadores alternem para modo claro.</div>
                      </div>
                      <input type="checkbox" className="w-4 h-4 rounded border-border text-primary bg-input" />
                    </label>
                  </div>
                </div>
              </div>
            )}
            
            {activeTab === 'licenca' && (
              <div className="space-y-8">
                <div>
                  <h2 className="text-lg font-semibold mb-4">Informação da Licença (On-Premise)</h2>
                  <div className="bg-card border border-card-border p-4 rounded-md font-mono text-sm space-y-4">
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Status</span>
                      <span className="text-emerald-500 font-bold uppercase">Ativa / Perpétua</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Tipo</span>
                      <span>Enterprise Site License</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Canais de Vídeo</span>
                      <span>Ilimitado (Uso Atual: 48)</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Expiração</span>
                      <span>Nunca (Não requer conexão à internet)</span>
                    </div>
                  </div>
                </div>
              </div>
            )}
            
            {(activeTab === 'rede' || activeTab === 'seguranca') && (
              <div className="text-muted-foreground text-sm">
                Configurações de {tabs.find(t=>t.id===activeTab)?.label} em desenvolvimento.
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
