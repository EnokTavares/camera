import React, { useState } from 'react';
import { PageHeader } from '@/components/layout/PageHeader';
import { Download, FileVideo, HardDrive, ShieldCheck } from 'lucide-react';

export default function Export() {
  const [step, setStep] = useState(1);

  return (
    <div className="flex-1 flex flex-col h-full overflow-hidden bg-background">
      <PageHeader title="Exportação de Evidências" breadcrumb={['Operações', 'Exportação']} />
      
      <div className="flex-1 overflow-y-auto p-6 flex justify-center">
        <div className="w-full max-w-4xl flex gap-8">
          
          {/* Progress Sidebar */}
          <div className="w-64 shrink-0">
            <div className="bg-card border border-card-border rounded-md p-4 sticky top-0">
              <h3 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-4">Progresso</h3>
              <div className="space-y-4">
                {[
                  { num: 1, label: 'Seleção de Origens' },
                  { num: 2, label: 'Intervalo de Tempo' },
                  { num: 3, label: 'Metadados do Caso' },
                  { num: 4, label: 'Formato e Qualidade' },
                  { num: 5, label: 'Confirmação' }
                ].map((s) => (
                  <div key={s.num} className="flex items-center gap-3">
                    <div className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold ${step === s.num ? 'bg-primary text-primary-foreground' : step > s.num ? 'bg-emerald-500/20 text-emerald-500 border border-emerald-500/50' : 'bg-muted text-muted-foreground'}`}>
                      {step > s.num ? '✓' : s.num}
                    </div>
                    <span className={`text-sm ${step === s.num ? 'font-semibold text-foreground' : 'text-muted-foreground'}`}>{s.label}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Form Area */}
          <div className="flex-1 bg-card border border-card-border rounded-md flex flex-col">
            <div className="p-6 flex-1 border-b border-border">
              {step === 1 && (
                <div className="space-y-6">
                  <div>
                    <h2 className="text-lg font-semibold mb-1">Selecionar Câmeras</h2>
                    <p className="text-sm text-muted-foreground">Escolha os dispositivos de vídeo para exportar.</p>
                  </div>
                  
                  <div className="p-4 border border-border rounded bg-background/50">
                    <div className="text-sm text-muted-foreground flex flex-col items-center py-8">
                      <FileVideo size={32} className="mb-2 opacity-20" />
                      <span>Selecione as câmeras da lista ou do mapa</span>
                      <button className="mt-4 px-4 py-2 bg-secondary rounded text-xs font-medium hover:bg-secondary/80">Abrir Seletor</button>
                    </div>
                  </div>
                </div>
              )}

              {step === 3 && (
                <div className="space-y-6">
                  <div>
                    <h2 className="text-lg font-semibold mb-1">Metadados do Caso</h2>
                    <p className="text-sm text-muted-foreground">Informações obrigatórias para auditoria de exportação.</p>
                  </div>
                  
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label className="text-xs font-medium uppercase tracking-wider text-muted-foreground">Número do Caso / BO</label>
                      <input type="text" className="w-full h-10 bg-input border border-border rounded px-3 text-sm focus:outline-none focus:ring-1 focus:ring-primary" placeholder="EX: BO-2023-0899" />
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-xs font-medium uppercase tracking-wider text-muted-foreground">Solicitante</label>
                      <input type="text" className="w-full h-10 bg-input border border-border rounded px-3 text-sm focus:outline-none focus:ring-1 focus:ring-primary" placeholder="Nome ou Entidade" />
                    </div>
                    <div className="space-y-1.5 col-span-2">
                      <label className="text-xs font-medium uppercase tracking-wider text-muted-foreground">Descrição</label>
                      <textarea className="w-full h-24 bg-input border border-border rounded p-3 text-sm focus:outline-none focus:ring-1 focus:ring-primary resize-none" placeholder="Motivo da exportação e detalhes relevantes..." />
                    </div>
                    <div className="space-y-1.5 col-span-2">
                      <label className="text-xs font-medium uppercase tracking-wider text-muted-foreground">Autorização Superior (Opcional)</label>
                      <input type="password" className="w-full h-10 bg-input border border-border rounded px-3 text-sm focus:outline-none focus:ring-1 focus:ring-primary" placeholder="Senha do Supervisor" />
                    </div>
                  </div>
                </div>
              )}

              {step === 5 && (
                <div className="space-y-6">
                  <div>
                    <h2 className="text-lg font-semibold mb-1">Resumo e Confirmação</h2>
                    <p className="text-sm text-muted-foreground">Revise os detalhes antes de iniciar a extração.</p>
                  </div>
                  
                  <div className="bg-background rounded border border-border p-4 space-y-4">
                    <div className="grid grid-cols-2 gap-y-4 text-sm">
                      <div>
                        <span className="text-muted-foreground block text-xs uppercase tracking-wider mb-1">Câmeras (2)</span>
                        <span className="font-medium">CAM-015, CAM-016</span>
                      </div>
                      <div>
                        <span className="text-muted-foreground block text-xs uppercase tracking-wider mb-1">Período</span>
                        <span className="font-mono text-xs">2023-10-24 14:00 - 15:30</span>
                      </div>
                      <div>
                        <span className="text-muted-foreground block text-xs uppercase tracking-wider mb-1">Formato</span>
                        <span className="font-medium">MP4 (H.264) + Metadados XML</span>
                      </div>
                      <div>
                        <span className="text-muted-foreground block text-xs uppercase tracking-wider mb-1">Caso</span>
                        <span className="font-medium">BO-2023-0899</span>
                      </div>
                    </div>

                    <div className="border-t border-border pt-4 flex items-center justify-between">
                      <div className="flex items-center gap-2 text-muted-foreground text-sm">
                        <HardDrive size={16} />
                        <span>Tamanho Estimado:</span>
                        <span className="font-mono text-foreground font-semibold">~1.2 GB</span>
                      </div>
                      <div className="flex items-center gap-2 text-emerald-500 text-sm">
                        <ShieldCheck size={16} />
                        <span>Assinatura Digital Ativada</span>
                      </div>
                    </div>
                  </div>
                </div>
              )}
              
              {/* Fallback for steps not fully implemented in mock */}
              {(step === 2 || step === 4) && (
                <div className="p-8 text-center text-muted-foreground">
                  Interface do passo {step}
                </div>
              )}
            </div>

            <div className="p-4 bg-muted/20 flex justify-between items-center rounded-b-md">
              <button 
                onClick={() => setStep(Math.max(1, step - 1))}
                disabled={step === 1}
                className="px-4 py-2 text-sm font-medium rounded hover:bg-muted disabled:opacity-50 transition-colors"
              >
                Voltar
              </button>
              
              {step < 5 ? (
                <button 
                  onClick={() => setStep(Math.min(5, step + 1))}
                  className="px-6 py-2 bg-primary text-primary-foreground text-sm font-medium rounded hover:bg-primary/90 transition-colors"
                >
                  Continuar
                </button>
              ) : (
                <button 
                  className="px-6 py-2 bg-primary text-primary-foreground text-sm font-medium rounded hover:bg-primary/90 transition-colors flex items-center gap-2"
                >
                  <Download size={16} />
                  Gerar Pacote
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
