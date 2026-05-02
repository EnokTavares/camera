import React from 'react';
import { PageHeader } from '@/components/layout/PageHeader';
import { mockUsers } from '@/data/mock';
import { UserPlus, MoreHorizontal, Shield } from 'lucide-react';

export default function Users() {
  return (
    <div className="flex-1 flex flex-col h-full overflow-hidden bg-background">
      <PageHeader title="Gestão de Utilizadores" breadcrumb={['Sistema', 'Utilizadores']}>
        <button className="h-8 px-3 flex items-center gap-2 bg-primary text-primary-foreground text-xs font-medium rounded hover:bg-primary/90 transition-colors">
          <UserPlus size={14} />
          Novo Utilizador
        </button>
      </PageHeader>
      
      <div className="flex-1 p-6 flex flex-col overflow-hidden">
        <div className="bg-card border border-card-border rounded-md flex-1 flex flex-col overflow-hidden shadow-sm">
          
          <div className="flex-1 overflow-auto">
            <table className="w-full text-left text-sm whitespace-nowrap">
              <thead className="bg-muted/50 sticky top-0 z-10">
                <tr>
                  <th className="px-4 py-3 font-semibold text-muted-foreground text-xs uppercase tracking-wider">Nome</th>
                  <th className="px-4 py-3 font-semibold text-muted-foreground text-xs uppercase tracking-wider">Utilizador</th>
                  <th className="px-4 py-3 font-semibold text-muted-foreground text-xs uppercase tracking-wider">Perfil de Acesso</th>
                  <th className="px-4 py-3 font-semibold text-muted-foreground text-xs uppercase tracking-wider">Status</th>
                  <th className="px-4 py-3 font-semibold text-muted-foreground text-xs uppercase tracking-wider">Último Acesso</th>
                  <th className="px-4 py-3 font-semibold text-muted-foreground text-xs uppercase tracking-wider text-right">Ações</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {mockUsers.map(user => (
                  <tr key={user.id} className="hover:bg-muted/30 transition-colors">
                    <td className="px-4 py-3 font-medium">{user.name}</td>
                    <td className="px-4 py-3 font-mono text-xs text-muted-foreground">{user.username}</td>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-1.5">
                        <Shield size={14} className={user.role === 'Administrador Sistema' ? 'text-primary' : 'text-muted-foreground'} />
                        <span className="text-xs">{user.role}</span>
                      </div>
                    </td>
                    <td className="px-4 py-3">
                      {user.status === 'active' ? (
                         <span className="px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-500 text-[10px] font-bold uppercase tracking-wider">Ativo</span>
                      ) : (
                         <span className="px-2 py-0.5 rounded bg-muted text-muted-foreground text-[10px] font-bold uppercase tracking-wider">Inativo</span>
                      )}
                    </td>
                    <td className="px-4 py-3 font-mono text-xs text-muted-foreground">
                      {new Date(user.lastLogin).toLocaleString()}
                    </td>
                    <td className="px-4 py-3 text-right">
                      <button className="p-1.5 text-muted-foreground hover:text-foreground hover:bg-muted rounded transition-colors">
                        <MoreHorizontal size={16} />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
