import React, { useState } from 'react';
import { PageHeader } from '@/components/layout/PageHeader';
import { mockCameras } from '@/data/mock';
import { StatusBadge } from '@/components/shared/StatusBadge';
import { Plus, Search, MoreHorizontal } from 'lucide-react';

export default function Devices() {
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<'all' | 'online' | 'offline' | 'warning'>('all');

  const filteredCameras = mockCameras.filter(c => {
    const matchesSearch = c.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          c.ipAddress.includes(searchTerm) || 
                          c.id.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === 'all' || c.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  return (
    <div className="flex-1 flex flex-col h-full overflow-hidden bg-background">
      <PageHeader title="Dispositivos e Câmeras" breadcrumb={['Sistema', 'Dispositivos']}>
        <button className="h-8 px-3 flex items-center gap-2 bg-primary text-primary-foreground text-xs font-medium rounded hover:bg-primary/90 transition-colors">
          <Plus size={14} />
          Adicionar Dispositivo
        </button>
      </PageHeader>
      
      <div className="flex-1 p-6 flex flex-col overflow-hidden">
        <div className="bg-card border border-card-border rounded-md flex-1 flex flex-col overflow-hidden shadow-sm">
          
          {/* Toolbar */}
          <div className="p-4 border-b border-border flex justify-between items-center gap-4">
            <div className="flex bg-input border border-border rounded p-0.5">
              {[
                { id: 'all', label: 'Todos' },
                { id: 'online', label: 'Online' },
                { id: 'offline', label: 'Offline' },
                { id: 'warning', label: 'Aviso' }
              ].map(tab => (
                <button
                  key={tab.id}
                  onClick={() => setStatusFilter(tab.id as any)}
                  className={`px-3 py-1 rounded text-xs font-semibold transition-colors ${statusFilter === tab.id ? 'bg-background text-foreground shadow-sm' : 'text-muted-foreground hover:text-foreground'}`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
            
            <div className="relative w-64">
              <div className="absolute inset-y-0 left-0 pl-2.5 flex items-center pointer-events-none">
                <Search size={14} className="text-muted-foreground" />
              </div>
              <input 
                type="text" 
                placeholder="Buscar por nome, IP ou ID..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full h-8 bg-input border border-border rounded pl-8 pr-3 text-xs focus:outline-none focus:ring-1 focus:ring-primary"
              />
            </div>
          </div>

          {/* Table */}
          <div className="flex-1 overflow-auto">
            <table className="w-full text-left text-sm whitespace-nowrap">
              <thead className="bg-muted/50 sticky top-0 z-10">
                <tr>
                  <th className="px-4 py-3 font-semibold text-muted-foreground text-xs uppercase tracking-wider">Status</th>
                  <th className="px-4 py-3 font-semibold text-muted-foreground text-xs uppercase tracking-wider">ID</th>
                  <th className="px-4 py-3 font-semibold text-muted-foreground text-xs uppercase tracking-wider">Nome</th>
                  <th className="px-4 py-3 font-semibold text-muted-foreground text-xs uppercase tracking-wider">Endereço IP</th>
                  <th className="px-4 py-3 font-semibold text-muted-foreground text-xs uppercase tracking-wider">Zona</th>
                  <th className="px-4 py-3 font-semibold text-muted-foreground text-xs uppercase tracking-wider">Modelo</th>
                  <th className="px-4 py-3 font-semibold text-muted-foreground text-xs uppercase tracking-wider text-right">Ações</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {filteredCameras.map(cam => (
                  <tr key={cam.id} className="hover:bg-muted/30 transition-colors">
                    <td className="px-4 py-2.5">
                      <StatusBadge status={cam.status} />
                    </td>
                    <td className="px-4 py-2.5 font-mono text-xs text-muted-foreground">{cam.id}</td>
                    <td className="px-4 py-2.5 font-medium">{cam.name}</td>
                    <td className="px-4 py-2.5 font-mono text-xs">{cam.ipAddress}</td>
                    <td className="px-4 py-2.5 text-xs text-muted-foreground">{cam.zone}</td>
                    <td className="px-4 py-2.5 text-xs text-muted-foreground">{cam.model}</td>
                    <td className="px-4 py-2.5 text-right">
                      <button className="p-1.5 text-muted-foreground hover:text-foreground hover:bg-muted rounded transition-colors">
                        <MoreHorizontal size={16} />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          
          <div className="border-t border-border p-3 text-xs text-muted-foreground bg-muted/20">
            Mostrando {filteredCameras.length} de {mockCameras.length} dispositivos
          </div>
        </div>
      </div>
    </div>
  );
}
