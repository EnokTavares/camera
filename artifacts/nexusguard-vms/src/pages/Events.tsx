import React, { useState } from 'react';
import { PageHeader } from '@/components/layout/PageHeader';
import { mockEvents, mockCameras } from '@/data/mock';
import { Filter, Download, Activity, User, Camera, ShieldAlert } from 'lucide-react';

export default function Events() {
  const [searchTerm, setSearchTerm] = useState('');

  const getEventIcon = (type: string) => {
    switch(type) {
      case 'user_login': return <User size={14} className="text-blue-400" />;
      case 'ptz_control': return <Camera size={14} className="text-purple-400" />;
      case 'motion_detected': return <Activity size={14} className="text-amber-400" />;
      case 'system_alert': return <ShieldAlert size={14} className="text-primary" />;
      default: return <Activity size={14} className="text-muted-foreground" />;
    }
  };

  const filteredEvents = mockEvents.filter(e => 
    e.description.toLowerCase().includes(searchTerm.toLowerCase()) || 
    e.type.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="flex-1 flex flex-col h-full overflow-hidden bg-background">
      <PageHeader title="Pesquisa de Eventos" breadcrumb={['Operações', 'Eventos']}>
        <button className="h-8 px-3 flex items-center gap-2 bg-secondary text-secondary-foreground text-xs font-medium rounded hover:bg-secondary/80 border border-border">
          <Download size={14} />
          Exportar CSV
        </button>
      </PageHeader>
      
      <div className="flex-1 flex flex-col overflow-hidden p-6">
        {/* Filter Bar */}
        <div className="bg-card border border-card-border rounded-t-md p-4 flex gap-4 items-end">
          <div className="space-y-1.5 flex-1 max-w-xs">
            <label className="text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">Pesquisa Livre</label>
            <input 
              type="text" 
              placeholder="Buscar em descrições..."
              value={searchTerm}
              onChange={e => setSearchTerm(e.target.value)}
              className="w-full h-9 bg-input border border-border rounded px-3 text-sm focus:outline-none focus:ring-1 focus:ring-primary"
            />
          </div>
          <div className="space-y-1.5 flex-1 max-w-[200px]">
            <label className="text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">Período</label>
            <select className="w-full h-9 bg-input border border-border rounded px-3 text-sm focus:outline-none focus:ring-1 focus:ring-primary">
              <option>Últimas 24 horas</option>
              <option>Últimos 7 dias</option>
              <option>Últimos 30 dias</option>
              <option>Personalizado...</option>
            </select>
          </div>
          <div className="space-y-1.5 flex-1 max-w-[200px]">
            <label className="text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">Tipo de Evento</label>
            <select className="w-full h-9 bg-input border border-border rounded px-3 text-sm focus:outline-none focus:ring-1 focus:ring-primary">
              <option>Todos os tipos</option>
              <option>Sistema</option>
              <option>Câmeras</option>
              <option>Acessos</option>
            </select>
          </div>
          <button className="h-9 px-4 flex items-center gap-2 bg-primary text-primary-foreground text-sm font-medium rounded hover:bg-primary/90 transition-colors">
            <Filter size={16} />
            Filtrar
          </button>
        </div>

        {/* Data Table */}
        <div className="bg-card border-x border-b border-card-border rounded-b-md flex-1 overflow-hidden flex flex-col">
          <div className="overflow-auto flex-1">
            <table className="w-full text-left text-sm whitespace-nowrap">
              <thead className="bg-muted/50 sticky top-0 z-10 shadow-sm">
                <tr>
                  <th className="px-4 py-3 font-semibold text-muted-foreground text-xs uppercase tracking-wider w-[180px]">Data / Hora (UTC)</th>
                  <th className="px-4 py-3 font-semibold text-muted-foreground text-xs uppercase tracking-wider w-[120px]">Tipo</th>
                  <th className="px-4 py-3 font-semibold text-muted-foreground text-xs uppercase tracking-wider">Descrição</th>
                  <th className="px-4 py-3 font-semibold text-muted-foreground text-xs uppercase tracking-wider w-[180px]">Origem</th>
                  <th className="px-4 py-3 font-semibold text-muted-foreground text-xs uppercase tracking-wider w-[150px]">Utilizador</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {filteredEvents.map(event => (
                  <tr key={event.id} className="hover:bg-muted/30 transition-colors group">
                    <td className="px-4 py-3 font-mono text-xs text-muted-foreground">
                      {new Date(event.timestamp).toLocaleString()}
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-2">
                        {getEventIcon(event.type)}
                        <span className="text-xs font-medium">{event.type}</span>
                      </div>
                    </td>
                    <td className="px-4 py-3 truncate max-w-[400px]" title={event.description}>
                      {event.description}
                    </td>
                    <td className="px-4 py-3 text-xs">
                      {event.cameraId ? (
                        <span className="font-mono text-primary cursor-pointer hover:underline">
                          {event.cameraId}
                        </span>
                      ) : (
                        <span className="text-muted-foreground">Sistema</span>
                      )}
                    </td>
                    <td className="px-4 py-3 text-xs">
                      {event.user || <span className="text-muted-foreground">-</span>}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="border-t border-border p-3 flex justify-between items-center text-xs text-muted-foreground bg-muted/20">
            <span>Mostrando {filteredEvents.length} eventos</span>
            <div className="flex items-center gap-2">
              <button className="px-2 py-1 rounded border border-border hover:bg-muted disabled:opacity-50">Anterior</button>
              <span className="px-2">Página 1 de 1</span>
              <button className="px-2 py-1 rounded border border-border hover:bg-muted disabled:opacity-50">Próxima</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
