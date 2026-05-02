export type CameraStatus = 'online' | 'offline' | 'warning';
export type AlarmSeverity = 'CRITICAL' | 'HIGH' | 'MEDIUM' | 'LOW';
export type AlarmStatus = 'active' | 'acknowledged' | 'resolved';

export interface Camera {
  id: string;
  name: string;
  location: string;
  zone: string;
  status: CameraStatus;
  isRecording: boolean;
  hasPTZ: boolean;
  fps: number;
  resolution: string;
  codec: string;
  bitrate: string;
  lastSeen: string;
  ipAddress: string;
  model: string;
  manufacturer: string;
}

export interface Alarm {
  id: string;
  severity: AlarmSeverity;
  type: string;
  cameraId: string;
  timestamp: string;
  status: AlarmStatus;
  description: string;
}

export interface Event {
  id: string;
  type: string;
  description: string;
  cameraId?: string;
  timestamp: string;
  user?: string;
}

export interface Server {
  id: string;
  name: string;
  type: string;
  cpu: number;
  ram: number;
  storage: number;
  status: 'online' | 'warning' | 'offline';
  uptime: string;
  networkUp: string;
  networkDown: string;
}

export interface StorageDrive {
  id: string;
  serverId: string;
  name: string;
  type: string;
  totalGB: number;
  usedGB: number;
  freeGB: number;
  health: 'good' | 'warning' | 'critical';
  temperature: string;
}

export interface User {
  id: string;
  name: string;
  username: string;
  role: string;
  status: 'active' | 'inactive';
  lastLogin: string;
}

export const zones = [
  'Portaria Principal',
  'Estacionamento Norte',
  'Área Produção',
  'Corredores/Escritórios',
  'Perímetro Sul',
  'Data Center/Servidores'
];

export const mockCameras: Camera[] = Array.from({ length: 48 }, (_, i) => {
  const num = i + 1;
  const zoneIndex = Math.floor(i / 8);
  const isOffline = [12, 18, 22, 34, 40, 47].includes(num);
  const isWarning = [5, 29, 31, 44].includes(num);
  
  return {
    id: `CAM-${num.toString().padStart(3, '0')}`,
    name: `Câmera ${num}`,
    location: `${zones[zoneIndex]} - Setor ${num % 8 + 1}`,
    zone: zones[zoneIndex],
    status: isOffline ? 'offline' : isWarning ? 'warning' : 'online',
    isRecording: !isOffline,
    hasPTZ: [0, 4].includes(zoneIndex), // Portaria and Perímetro have PTZ
    fps: isOffline ? 0 : 30,
    resolution: '4K (3840x2160)',
    codec: 'H.265',
    bitrate: isOffline ? '0 Kbps' : `${Math.floor(Math.random() * 4000 + 4000)} Kbps`,
    lastSeen: isOffline ? new Date(Date.now() - Math.random() * 86400000).toISOString() : new Date().toISOString(),
    ipAddress: `10.0.${10 + zoneIndex}.${num}`,
    model: [0, 4].includes(zoneIndex) ? 'PTZ-8900-X' : 'FIX-4500-D',
    manufacturer: 'NexusGuard'
  };
});

export const mockAlarms: Alarm[] = [
  { id: 'ALM-001', severity: 'CRITICAL', type: 'Intrusão Detectada', cameraId: 'CAM-035', timestamp: new Date(Date.now() - 1000 * 60 * 2).toISOString(), status: 'active', description: 'Movimento detectado no perímetro sul fora do horário comercial.' },
  { id: 'ALM-002', severity: 'CRITICAL', type: 'Temperatura Crítica do Servidor', cameraId: 'CAM-042', timestamp: new Date(Date.now() - 1000 * 60 * 15).toISOString(), status: 'active', description: 'Temperatura do SRV-VMS-01 excedeu 85°C.' },
  { id: 'ALM-003', severity: 'CRITICAL', type: 'Sabotagem Detectada', cameraId: 'CAM-005', timestamp: new Date(Date.now() - 1000 * 60 * 45).toISOString(), status: 'active', description: 'Perda repentina de sinal de vídeo na portaria principal.' },
  { id: 'ALM-004', severity: 'HIGH', type: 'Acesso Não Autorizado', cameraId: 'CAM-041', timestamp: new Date(Date.now() - 1000 * 60 * 60).toISOString(), status: 'active', description: 'Tentativa de acesso ao data center com credencial inválida.' },
  { id: 'ALM-005', severity: 'HIGH', type: 'Movimento em Área Restrita', cameraId: 'CAM-018', timestamp: new Date(Date.now() - 1000 * 60 * 120).toISOString(), status: 'active', description: 'Movimento detectado na área de produção sensível.' },
  { id: 'ALM-006', severity: 'HIGH', type: 'Falha de Câmera', cameraId: 'CAM-012', timestamp: new Date(Date.now() - 1000 * 60 * 180).toISOString(), status: 'acknowledged', description: 'Câmera offline no estacionamento norte.' },
  { id: 'ALM-007', severity: 'MEDIUM', type: 'Perda de Sinal de Vídeo', cameraId: 'CAM-022', timestamp: new Date(Date.now() - 1000 * 60 * 240).toISOString(), status: 'active', description: 'Sinal de vídeo intermitente.' },
  { id: 'ALM-008', severity: 'LOW', type: 'Falha de Câmera', cameraId: 'CAM-047', timestamp: new Date(Date.now() - 1000 * 60 * 300).toISOString(), status: 'resolved', description: 'Câmera reiniciada após falha de rede.' }
];

export const mockServers: Server[] = [
  { id: 'SRV-VMS-01', name: 'SRV-VMS-01', type: 'Primary Recording', cpu: 34, ram: 67, storage: 78, status: 'online', uptime: '45d 12h 30m', networkUp: '850 Mbps', networkDown: '120 Mbps' },
  { id: 'SRV-VMS-02', name: 'SRV-VMS-02', type: 'Secondary/Backup', cpu: 22, ram: 45, storage: 45, status: 'online', uptime: '12d 4h 15m', networkUp: '450 Mbps', networkDown: '80 Mbps' },
  { id: 'SRV-ARCH-01', name: 'SRV-ARCH-01', type: 'Archive', cpu: 8, ram: 28, storage: 91, status: 'warning', uptime: '120d 8h 5m', networkUp: '120 Mbps', networkDown: '15 Mbps' }
];

export const mockStorageDrives: StorageDrive[] = [
  { id: 'DRV-01', serverId: 'SRV-VMS-01', name: 'NVMe-01', type: 'NVMe', totalGB: 4000, usedGB: 3120, freeGB: 880, health: 'good', temperature: '38°C' },
  { id: 'DRV-02', serverId: 'SRV-VMS-01', name: 'NVMe-02', type: 'NVMe', totalGB: 4000, usedGB: 3200, freeGB: 800, health: 'good', temperature: '39°C' },
  { id: 'DRV-03', serverId: 'SRV-VMS-01', name: 'NVMe-03', type: 'NVMe', totalGB: 4000, usedGB: 3800, freeGB: 200, health: 'warning', temperature: '42°C' },
  { id: 'DRV-04', serverId: 'SRV-ARCH-01', name: 'HDD-01', type: 'HDD', totalGB: 16000, usedGB: 15200, freeGB: 800, health: 'critical', temperature: '45°C' }
];

export const mockEvents: Event[] = [
  { id: 'EVT-001', type: 'user_login', description: 'Operador Sênior iniciou sessão.', timestamp: new Date(Date.now() - 1000 * 60 * 5).toISOString(), user: 'j.silva' },
  { id: 'EVT-002', type: 'ptz_control', description: 'Controle manual PTZ ativado.', cameraId: 'CAM-001', timestamp: new Date(Date.now() - 1000 * 60 * 12).toISOString(), user: 'c.ferreira' },
  { id: 'EVT-003', type: 'motion_detected', description: 'Movimento detectado na zona.', cameraId: 'CAM-015', timestamp: new Date(Date.now() - 1000 * 60 * 25).toISOString() },
  { id: 'EVT-004', type: 'system_alert', description: 'Backup automático concluído com sucesso.', timestamp: new Date(Date.now() - 1000 * 60 * 60).toISOString() }
];

export const mockUsers: User[] = [
  { id: 'USR-01', name: 'Carlos Ferreira', username: 'cferreira', role: 'Administrador Sistema', status: 'active', lastLogin: new Date(Date.now() - 1000 * 60 * 30).toISOString() },
  { id: 'USR-02', name: 'João Silva', username: 'jsilva', role: 'Operador Sênior', status: 'active', lastLogin: new Date(Date.now() - 1000 * 60 * 120).toISOString() },
  { id: 'USR-03', name: 'Maria Santos', username: 'msantos', role: 'Operador', status: 'active', lastLogin: new Date(Date.now() - 1000 * 60 * 240).toISOString() },
  { id: 'USR-04', name: 'Pedro Costa', username: 'pcosta', role: 'Supervisor de Turno', status: 'inactive', lastLogin: new Date(Date.now() - 1000 * 60 * 60 * 48).toISOString() },
];
