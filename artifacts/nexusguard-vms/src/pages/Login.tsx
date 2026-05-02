import React, { useState } from 'react';
import { useLocation } from 'wouter';
import { useAppContext } from '@/contexts/AppContext';
import { Shield, KeyRound, User } from 'lucide-react';

export default function Login() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [, setLocation] = useLocation();
  const { setIsAuthenticated, setCurrentUser } = useAppContext();

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    
    // Simulate authentication
    setTimeout(() => {
      setIsAuthenticated(true);
      setCurrentUser({
        name: 'Carlos Ferreira',
        role: 'Administrador Sistema',
        username: 'cferreira'
      });
      setLocation('/dashboard');
    }, 800);
  };

  return (
    <div className="min-h-screen w-full flex items-center justify-center bg-background relative overflow-hidden">
      {/* Decorator background */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-primary/10 via-background to-background" />
        <div className="absolute inset-0 opacity-[0.02]" 
           style={{ backgroundImage: 'linear-gradient(hsl(var(--primary)) 1px, transparent 1px), linear-gradient(90deg, hsl(var(--primary)) 1px, transparent 1px)', backgroundSize: '50px 50px' }} />
      </div>

      <div className="w-full max-w-md p-8 bg-card border border-card-border rounded-lg shadow-2xl relative z-10 flex flex-col items-center">
        <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mb-4 border border-primary/20">
          <Shield size={32} className="text-primary" />
        </div>
        
        <h1 className="text-2xl font-bold text-foreground tracking-tight mb-1">NexusGuard VMS</h1>
        <p className="text-sm text-muted-foreground font-mono mb-8">Security Operations Center</p>

        <form onSubmit={handleLogin} className="w-full space-y-4">
          <div className="space-y-1">
            <label className="text-xs font-medium uppercase tracking-wider text-muted-foreground">Utilizador</label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <User size={16} className="text-muted-foreground" />
              </div>
              <input 
                type="text" 
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="w-full h-10 bg-input border border-border rounded pl-10 pr-4 text-sm text-foreground focus:outline-none focus:ring-1 focus:ring-primary font-mono transition-shadow"
                placeholder="cferreira"
                required
              />
            </div>
          </div>

          <div className="space-y-1">
            <label className="text-xs font-medium uppercase tracking-wider text-muted-foreground">Palavra-passe</label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <KeyRound size={16} className="text-muted-foreground" />
              </div>
              <input 
                type="password" 
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full h-10 bg-input border border-border rounded pl-10 pr-4 text-sm text-foreground focus:outline-none focus:ring-1 focus:ring-primary font-mono transition-shadow"
                placeholder="••••••••"
                required
              />
            </div>
          </div>

          <div className="flex items-center gap-2 pt-2">
            <input type="checkbox" id="remember" className="rounded border-border bg-input text-primary focus:ring-primary" />
            <label htmlFor="remember" className="text-xs text-muted-foreground cursor-pointer">Lembrar neste terminal</label>
          </div>

          <button 
            type="submit" 
            disabled={isLoading || !username || !password}
            className="w-full h-10 bg-primary hover:bg-primary/90 text-primary-foreground rounded font-medium text-sm transition-colors mt-4 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center"
          >
            {isLoading ? <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" /> : 'Entrar no Sistema'}
          </button>
        </form>

        <div className="mt-8 text-center text-[10px] text-muted-foreground font-mono">
          <p>Acesso Restrito - Monitorizado 24/7</p>
          <p>v2.4.1 (On-Premise)</p>
        </div>
      </div>
    </div>
  );
}
