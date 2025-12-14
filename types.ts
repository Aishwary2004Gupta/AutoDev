export enum View {
  DASHBOARD = 'DASHBOARD',
  AGENT = 'AGENT',
  WORKFLOWS = 'WORKFLOWS',
  TRAINING = 'TRAINING',
  SOURCE = 'SOURCE',
  DEPLOYMENTS = 'DEPLOYMENTS',
  ARCHITECTURE = 'ARCHITECTURE'
}

export interface FileNode {
  name: string;
  type: 'file' | 'folder';
  content?: string;
  children?: FileNode[];
  language?: string;
}

export interface LogEntry {
  id: string;
  timestamp: Date;
  source: 'SYSTEM' | 'CLINE' | 'KESTRA' | 'OUMI' | 'VERCEL';
  message: string;
  type: 'info' | 'success' | 'warning' | 'error';
}

export interface Deployment {
  id: string;
  name: string;
  status: 'READY' | 'BUILDING' | 'ERROR' | 'QUEUED';
  url: string;
  branch: string;
  commit: string;
  time: string;
}

export interface RLMetric {
  epoch: number;
  reward: number;
  loss: number;
}