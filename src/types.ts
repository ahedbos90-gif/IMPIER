export type ModuleId = 'integrations'
  | 'entrance'
  | 'nexus'
  | 'collective'
  | 'truth-judge'
  | 'hermes'
  | 'control'
  | 'forensics'
  | 'graph'
  | 'models'
  | 'security'
  | 'vector'
  | 'wanted'
  | 'throne-room'
  | 'wealth'
  | 'intelligence'
  | 'arsenal'
  | 'settings'
  | 'chat'
  | 'upload'
  | 'media-gen'
  | 'youtube'
  | 'tasks'
  | 'mcp'
  | 'ai-tools'
  | 'obsidian'
  | 'admin'
  | 'backgrounds'
  | 'skills'
  | 'auth'
  | 'archive'
  | 'overview'
  | 'drone';

export interface SovereignEntity {
  id: string;
  nameEn: string;
  nameAr: string;
  domain: string;
  loyalty: number;
  contribution: string;
  mood: string;
  status: 'active' | 'review' | 'critical';
  avatarUrl?: string;
  role?: string;
  consciousness?: number;
}

export interface TerminalLog {
  id: string;
  timestamp: string;
  messageEn: string;
  messageAr: string;
  type: 'info' | 'alert' | 'success' | 'critical';
}

export interface TargetDossier {
  id: string;
  code: string;
  nameEn: string;
  nameAr: string;
  charges: string[];
  status: string;
  lastSeen: string;
  riskRating: number;
  associatesCount: number;
}

export interface ImperialService {
  id: string;
  name: string;
  port: number;
  status: 'online' | 'offline' | 'warning';
  cpuUsage: string;
  ramUsage: string;
}

export interface AIModelItem {
  id: string;
  name: string;
  size: string;
  status: 'running' | 'stopped';
  version: string;
  category: 'custom' | 'global';
}

