import React from 'react';
import { Link, useLocation } from 'wouter';
import { useAppContext } from '@/contexts/AppContext';
import {
  LayoutDashboard,
  Camera,
  Video,
  Bell,
  AlertTriangle,
  Search,
  Download,
  Map,
  BarChart3,
  Server,
  HardDrive,
  Users,
  Settings,
  Moon,
  Sun,
  ChevronLeft,
  ChevronRight,
  Shield
} from 'lucide-react';
import { cn } from '@/lib/utils';

export function Sidebar() {
  const { isSidebarCollapsed, setIsSidebarCollapsed, theme, setTheme, currentUser, activeAlarmsCount } = useAppContext();
  const [location] = useLocation();

  const mainNav = [
    { icon: LayoutDashboard, label: 'Dashboard', path: '/dashboard' },
    { icon: Camera, label: 'Câmeras ao Vivo', path: '/cameras' },
    { icon: Video, label: 'Playback', path: '/playback' },
    { icon: Bell, label: 'Alarmes', path: '/alarms', badge: activeAlarmsCount },
    { icon: AlertTriangle, label: 'Eventos', path: '/events' },
    { icon: Search, label: 'Investigação', path: '/investigation' },
    { icon: Download, label: 'Exportação', path: '/export' },
    { icon: Map, label: 'Mapa / Planta', path: '/map' },
    { icon: BarChart3, label: 'Relatórios', path: '/reports' },
  ];

  const systemNav = [
    { icon: Camera, label: 'Dispositivos', path: '/devices' },
    { icon: Server, label: 'Servidores', path: '/servers' },
    { icon: HardDrive, label: 'Armazenamento', path: '/storage' },
    { icon: Users, label: 'Utilizadores', path: '/users' },
    { icon: Settings, label: 'Configurações', path: '/settings' },
  ];

  const toggleTheme = () => setTheme(theme === 'dark' ? 'light' : 'dark');

  return (
    <div
      className={cn(
        "flex flex-col h-full bg-sidebar border-r border-sidebar-border transition-all duration-200 z-50 shrink-0",
        isSidebarCollapsed ? "w-[60px]" : "w-[220px]"
      )}
    >
      <div className="h-14 flex items-center justify-center border-b border-sidebar-border shrink-0">
        <div className="flex items-center gap-3 w-full px-4 overflow-hidden">
          <div className="w-8 h-8 rounded bg-sidebar-primary text-sidebar-primary-foreground flex items-center justify-center shrink-0">
            <Shield size={18} />
          </div>
          {!isSidebarCollapsed && (
            <span className="font-bold text-sidebar-foreground whitespace-nowrap tracking-wide">
              NEXUSGUARD
            </span>
          )}
        </div>
      </div>

      <div className="flex-1 overflow-y-auto py-4 scrollbar-none flex flex-col gap-6">
        <div className="flex flex-col gap-1 px-2">
          {mainNav.map((item) => {
            const isActive = location === item.path;
            return (
              <Link key={item.path} href={item.path} className="block">
                <div
                  className={cn(
                    "flex items-center gap-3 px-3 h-10 rounded-md cursor-pointer transition-colors relative group",
                    isActive 
                      ? "bg-sidebar-accent text-sidebar-accent-foreground" 
                      : "text-sidebar-foreground/70 hover:bg-sidebar-accent/50 hover:text-sidebar-foreground"
                  )}
                >
                  {isActive && <div className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-6 bg-sidebar-primary rounded-r" />}
                  <item.icon size={18} className="shrink-0" />
                  {!isSidebarCollapsed && (
                    <span className="text-sm font-medium whitespace-nowrap flex-1">{item.label}</span>
                  )}
                  {!isSidebarCollapsed && item.badge > 0 && (
                    <span className="bg-destructive text-destructive-foreground text-[10px] font-bold px-1.5 py-0.5 rounded-sm">
                      {item.badge}
                    </span>
                  )}
                  {isSidebarCollapsed && item.badge > 0 && (
                    <span className="absolute top-2 right-2 w-2 h-2 bg-destructive rounded-full" />
                  )}
                </div>
              </Link>
            );
          })}
        </div>

        <div className="flex flex-col gap-1 px-2">
          {!isSidebarCollapsed && (
            <div className="px-4 text-[10px] font-bold uppercase tracking-wider text-sidebar-foreground/40 mb-1">
              Sistema
            </div>
          )}
          {isSidebarCollapsed && <div className="h-px bg-sidebar-border mx-4 my-1" />}
          
          {systemNav.map((item) => {
            const isActive = location === item.path;
            return (
              <Link key={item.path} href={item.path} className="block">
                <div
                  className={cn(
                    "flex items-center gap-3 px-3 h-10 rounded-md cursor-pointer transition-colors relative group",
                    isActive 
                      ? "bg-sidebar-accent text-sidebar-accent-foreground" 
                      : "text-sidebar-foreground/70 hover:bg-sidebar-accent/50 hover:text-sidebar-foreground"
                  )}
                >
                  {isActive && <div className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-6 bg-sidebar-primary rounded-r" />}
                  <item.icon size={18} className="shrink-0" />
                  {!isSidebarCollapsed && (
                    <span className="text-sm font-medium whitespace-nowrap">{item.label}</span>
                  )}
                </div>
              </Link>
            );
          })}
        </div>
      </div>

      <div className="mt-auto border-t border-sidebar-border p-2 flex flex-col gap-2 shrink-0">
        {!isSidebarCollapsed && currentUser && (
          <div className="px-3 py-2 flex flex-col">
            <span className="text-sm font-medium text-sidebar-foreground truncate">{currentUser.name}</span>
            <span className="text-[11px] text-sidebar-foreground/50 truncate">{currentUser.role}</span>
          </div>
        )}
        
        <div className="flex items-center gap-1 justify-between px-1">
          <button
            onClick={toggleTheme}
            className="p-2 text-sidebar-foreground/70 hover:text-sidebar-foreground hover:bg-sidebar-accent rounded-md transition-colors"
            title="Toggle theme"
          >
            {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
          </button>
          
          <button
            onClick={() => setIsSidebarCollapsed(!isSidebarCollapsed)}
            className="p-2 text-sidebar-foreground/70 hover:text-sidebar-foreground hover:bg-sidebar-accent rounded-md transition-colors"
            title="Toggle sidebar ([)"
          >
            {isSidebarCollapsed ? <ChevronRight size={18} /> : <ChevronLeft size={18} />}
          </button>
        </div>
      </div>
    </div>
  );
}
