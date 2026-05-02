import React, { useState } from 'react';
import { PageHeader } from '@/components/layout/PageHeader';
import { Download, FileText, Calendar } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const mockData = [
  { name: '00:00', alarmes: 2, eventos: 12 },
  { name: '04:00', alarmes: 0, eventos: 8 },
  { name: '08:00', alarmes: 5, eventos: 45 },
  { name: '12:00', alarmes: 8, eventos: 60 },
  { name: '16:00', alarmes: 3, eventos: 50 },
  { name: '20:00', alarmes: 4, eventos: 25 },
];

export default function Reports() {
  const [activeTab, setActiveTab] = useState('atividade');

  const tabs = [
    { id: 'atividade', label: 'Atividade Geral' },
    { id: 'alarmes', label: 'Estatísticas de Alarmes' },
    { id: 'sistema', label: 'Saúde do Sistema' },
    { id: 'auditoria', label: 'Auditoria de Utilizadores' }
  ];

  return (
    <div className="flex-1 flex flex-col h-full overflow-hidden bg-background">
      <PageHeader title="Relatórios e Análises" breadcrumb={['Sistema', 'Relatórios']}>
        <button className="h-8 px-3 flex items-center gap-2 bg-primary text-primary-foreground text-xs font-medium rounded hover:bg-primary/90 transition-colors">
          <Download size={14} />
          Exportar PDF
        </button>
      </PageHeader>
      
      <div className="flex-1 p-6 flex flex-col overflow-hidden">
        
        <div className="flex gap-4 mb-6">
          {tabs.map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${activeTab === tab.id ? 'bg-primary text-primary-foreground' : 'bg-card border border-border text-foreground hover:bg-muted'}`}
            >
              {tab.label}
            </button>
          ))}
          
          <div className="ml-auto flex items-center gap-2 bg-input border border-border rounded-md px-3 py-1.5 text-sm">
            <Calendar size={16} className="text-muted-foreground" />
            <span>Últimos 7 dias</span>
          </div>
        </div>

        <div className="bg-card border border-card-border rounded-md flex-1 p-6 overflow-y-auto">
          {activeTab === 'atividade' && (
            <div className="space-y-8">
              
              <div className="grid grid-cols-4 gap-4">
                <div className="p-4 border border-border rounded bg-background">
                  <div className="text-xs text-muted-foreground uppercase tracking-wider mb-1">Total Eventos</div>
                  <div className="text-2xl font-bold">1,245</div>
                  <div className="text-xs text-emerald-500 mt-1">↑ 12% vs período anterior</div>
                </div>
                <div className="p-4 border border-border rounded bg-background">
                  <div className="text-xs text-muted-foreground uppercase tracking-wider mb-1">Alarmes Disparados</div>
                  <div className="text-2xl font-bold">42</div>
                  <div className="text-xs text-emerald-500 mt-1">↓ 5% vs período anterior</div>
                </div>
                <div className="p-4 border border-border rounded bg-background">
                  <div className="text-xs text-muted-foreground uppercase tracking-wider mb-1">Tempo Médio Resolução</div>
                  <div className="text-2xl font-bold">4m 12s</div>
                </div>
                <div className="p-4 border border-border rounded bg-background">
                  <div className="text-xs text-muted-foreground uppercase tracking-wider mb-1">Login/Sessões</div>
                  <div className="text-2xl font-bold">156</div>
                </div>
              </div>

              <div>
                <h3 className="text-lg font-semibold mb-4">Volume de Ocorrências (24h)</h3>
                <div className="h-[300px] w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={mockData}>
                      <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" vertical={false} />
                      <XAxis dataKey="name" stroke="hsl(var(--muted-foreground))" fontSize={12} tickLine={false} axisLine={false} />
                      <YAxis stroke="hsl(var(--muted-foreground))" fontSize={12} tickLine={false} axisLine={false} />
                      <Tooltip 
                        contentStyle={{ backgroundColor: 'hsl(var(--card))', borderColor: 'hsl(var(--border))', color: 'hsl(var(--foreground))' }}
                        itemStyle={{ color: 'hsl(var(--foreground))' }}
                      />
                      <Bar dataKey="eventos" name="Eventos" fill="hsl(var(--primary))" radius={[4, 4, 0, 0]} />
                      <Bar dataKey="alarmes" name="Alarmes" fill="hsl(var(--destructive))" radius={[4, 4, 0, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </div>
          )}

          {activeTab !== 'atividade' && (
            <div className="flex flex-col items-center justify-center h-full text-muted-foreground">
              <FileText size={48} className="mb-4 opacity-20" />
              <p>Relatório de {tabs.find(t=>t.id===activeTab)?.label} em desenvolvimento.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
