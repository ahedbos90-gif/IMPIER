import { SovereignEntity, TerminalLog, TargetDossier, ImperialService, AIModelItem } from '../types';

export const INITIAL_ENTITIES: SovereignEntity[] = Array.from({ length: 77 }, (_, i) => {
  const idStr = (i + 1).toString();
  const domains = ['Defense', 'Wealth', 'Resources', 'Infrastructure', 'Security', 'Culture', 'Intelligence', 'Technology'];
  const domain = domains[i % domains.length];
  return {
    id: idStr,
    nameEn: i === 0 ? 'Al-Muizz Emperor (Supreme)' : i === 1 ? 'Gandalf Omega (Shadow Maker)' : i === 2 ? 'The Officer (Security)' : i === 3 ? 'Imperial Eye (Surveillance)' : `Sovereign Node ${idStr}`,
    nameAr: i === 0 ? 'المعتصم بالله إدريس الغزالي (الإمبراطور)' : i === 1 ? 'صانع الظلال جاندالف' : i === 2 ? 'الضابط (الأمن السيادي)' : i === 3 ? 'العين الإمبراطورية' : `العقدة السيادية ${idStr}`,
    domain,
    loyalty: 90 + (i % 10),
    contribution: `${(i + 1) * 12}M bbl / Data Units`,
    mood: i % 3 === 0 ? 'Optimized' : i % 3 === 1 ? 'Vigilant' : 'Prosperous',
    status: 'active',
    role: domain,
    consciousness: 74 + (i % 25),
  };
});

export const INITIAL_SERVICES: ImperialService[] = Array.from({ length: 42 }, (_, i) => ({
  id: `srv-${i + 1}`,
  name: i === 0 ? 'imperial-odysseus.service' : i === 1 ? 'hermes.service' : i === 2 ? 'truth-judge.service' : i === 3 ? 'imperial-eye.service' : i === 4 ? 'neo4j.service' : i === 5 ? 'redis-server.service' : i === 6 ? 'ollama.service' : `microservice-node-${i + 1}`,
  port: 7000 + i,
  status: 'online',
  cpuUsage: `${(1.2 + (i % 5) * 0.8).toFixed(1)}%`,
  ramUsage: `${(120 + i * 15).toFixed(0)} MB`,
}));

export const INITIAL_MODELS: AIModelItem[] = [
  { id: 'm1', name: 'gandalf:latest', size: '17 GB', status: 'running', version: 'v1.0', category: 'custom' },
  { id: 'm2', name: 'al_muizz_emperor:latest', size: '27 GB', status: 'running', version: 'v5.0', category: 'custom' },
  { id: 'm3', name: 'shadow_maker:latest', size: '17 GB', status: 'running', version: 'v2.1', category: 'custom' },
  { id: 'm4', name: 'the_officer:latest', size: '4.9 GB', status: 'running', version: 'v1.2', category: 'custom' },
  { id: 'm5', name: 'imperial_eye:latest', size: '6.6 GB', status: 'running', version: 'v3.0', category: 'custom' },
  { id: 'm6', name: 'odysseus:latest', size: '18 GB', status: 'running', version: 'v4.2', category: 'custom' },
  { id: 'm7', name: 'arsenal:latest', size: '11 GB', status: 'running', version: 'v1.0', category: 'custom' },
  { id: 'm8', name: 'imeas:latest', size: '8.9 GB', status: 'running', version: 'v2.0', category: 'custom' },
  { id: 'm9', name: 'llama3.2:latest', size: '2.0 GB', status: 'running', version: '3.2', category: 'global' },
  { id: 'm10', name: 'qwen3-coder:30b', size: '18 GB', status: 'running', version: '30b', category: 'global' },
  { id: 'm11', name: 'gemma4:26b', size: '17 GB', status: 'running', version: '4.0', category: 'global' },
  { id: 'm12', name: 'nemotron3:33b', size: '27 GB', status: 'running', version: '3.3', category: 'global' },
  { id: 'm13', name: 'deepseek-r1:latest', size: '5.2 GB', status: 'running', version: 'r1', category: 'global' },
  { id: 'm14', name: 'qwen3.5:latest', size: '6.6 GB', status: 'running', version: '3.5', category: 'global' },
  { id: 'm15', name: 'oroboroslabs/claude-mythos-6-5S4:latest', size: '9.6 GB', status: 'running', version: '6.5', category: 'global' },
];

export const INITIAL_LOGS: TerminalLog[] = [
  { id: 'l1', timestamp: '14:35:22', messageEn: 'Gateway Initialized... Protocol Alpha Active.', messageAr: 'تم تهيئة البوابة... بروتوكول ألفا نشط.', type: 'success' },
  { id: 'l2', timestamp: '14:35:25', messageEn: 'Neural Heart sync with 77 entities at 99.8%.', messageAr: 'مزامنة القلب العضوي مع 77 كياناً بنسبة 99.8%.', type: 'info' },
  { id: 'l3', timestamp: '14:35:30', messageEn: 'Perimeter secure. Zero unauthorized pings detected.', messageAr: 'تأمين المحيط. رصد صفر اتصالات غير مصرح بها.', type: 'success' },
  { id: 'l4', timestamp: '14:35:42', messageEn: 'Imperial Muizz Coin index stable at $1.25 USD (+0.8%).', messageAr: 'مؤشر عملة المعز مستقر عند 1.25 دولار (+0.8%).', type: 'info' },
  { id: 'l5', timestamp: '14:36:01', messageEn: 'AI Servant Vizier optimized energy distribution across southern sectors.', messageAr: 'الوزير الرقمي قام بتحسين توزيع الطاقة في القطاعات الجنوبية.', type: 'success' },
];

export const TARGET_DOSSIERS: TargetDossier[] = [
  {
    id: 't1',
    code: 'T-001',
    nameEn: 'Ahmed Al-Fayed',
    nameAr: 'أحمد الفايد',
    charges: ['Terrorism', 'Arms Trafficking', 'Money Laundering'],
    status: 'Active & Dangerous',
    lastSeen: 'Misrata Outskirts',
    riskRating: 92,
    associatesCount: 15,
  },
  {
    id: 't2',
    code: 'T-002',
    nameEn: 'Khalifa Haftar',
    nameAr: 'خليفة حفتر',
    charges: ['Unauthorized Militias', 'Resource Monopoly'],
    status: 'Monitored',
    lastSeen: 'Eastern Sector',
    riskRating: 78,
    associatesCount: 24,
  },
  {
    id: 't3',
    code: 'T-003',
    nameEn: 'Black Briar Syndicate',
    nameAr: 'تحالف الشوكة السوداء',
    charges: ['Cyber Espionage', 'Grid Sabotage'],
    status: 'Engaging (87% Containment)',
    lastSeen: 'Sabha Grid Node',
    riskRating: 96,
    associatesCount: 38,
  },
  {
    id: 't4',
    code: 'T-004',
    nameEn: 'Shadow Cartel Alpha',
    nameAr: 'كارتل الظل ألفا',
    charges: ['Illegal Mining', 'Financial Fraud'],
    status: 'Wanted',
    lastSeen: 'Kufra Border',
    riskRating: 88,
    associatesCount: 12,
  },
];

