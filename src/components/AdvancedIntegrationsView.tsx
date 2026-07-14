import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Terminal, Image as ImageIcon, LineChart, ScanSearch, Cpu, CheckCircle, Zap, ShieldAlert, Sparkles, Server } from 'lucide-react';
import { audioManager } from '../utils/audio';

import { JCodeTerminal } from './JCodeTerminal';
import { MeshLLMMoAConsole } from './MeshLLMMoAConsole';
import { PollinationsGallery } from './PollinationsGallery';
import { GrafanaDashboard } from './GrafanaDashboard';
import { OmniParserView } from './OmniParserView';

interface AdvancedIntegrationsProps {
  lang: 'ar' | 'en';
}

export const AdvancedIntegrationsView: React.FC<AdvancedIntegrationsProps> = ({ lang }) => {
  const [activeTab, setActiveTab] = useState<'jcode' | 'grafana' | 'pollinations' | 'omniparser' | 'gateway' | 'mesh'>('gateway');
  const [hoveredCard, setHoveredCard] = useState<string | null>(null);

  const tabs = [
    { id: 'gateway', icon: <Server className="w-5 h-5" />, labelAr: 'بوابة أوديسيوس', labelEn: 'Odysseus Gateway' },
    { id: 'jcode', icon: <Terminal className="w-5 h-5" />, labelAr: 'مُعالج JCode', labelEn: 'JCode Engine' },
    { id: 'mesh', icon: <Cpu className="w-5 h-5" />, labelAr: 'شبكة Mesh-LLM', labelEn: 'Mesh-LLM Network' },
    { id: 'grafana', icon: <LineChart className="w-5 h-5" />, labelAr: 'لوحات Grafana', labelEn: 'Grafana Dashboard' },
    { id: 'pollinations', icon: <ImageIcon className="w-5 h-5" />, labelAr: 'توليد الصور', labelEn: 'Pollinations AI' },
    { id: 'omniparser', icon: <ScanSearch className="w-5 h-5" />, labelAr: 'مُحلل OmniParser', labelEn: 'OmniParser Vision' },
  ] as const;

  return (
    <div className="min-h-[calc(100vh-120px)] p-6 max-w-7xl mx-auto space-y-6 animate-fade-in relative z-10">
      <div className="absolute inset-0 bg-noise opacity-10 pointer-events-none" />
      
      {/* HEADER */}
      <div className="glass-imperial p-6 rounded-2xl relative flex flex-col md:flex-row justify-between items-start md:items-center gap-4 border border-[#22D3EE]/30 overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-[#22D3EE]/10 blur-[80px] rounded-full pointer-events-none" />
        <div className="relative z-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#22D3EE]/10 border border-[#22D3EE]/30 text-[#22D3EE] text-xs font-['Cinzel'] mb-1.5 tracking-widest">
            <Sparkles className="w-3.5 h-3.5 animate-pulse" />
            <span>AL-MUIZZ IMPERIAL INTEGRATIONS</span>
          </div>
          <h1 className="text-2xl md:text-4xl font-['Cinzel'] font-bold text-transparent bg-clip-text bg-gradient-to-r from-[#22D3EE] via-[#D4AF37] to-[#22D3EE]">
            {lang === 'ar' ? 'منظومة التكامل المتقدمة (100% عاملة)' : 'Advanced Systems Integrations (100% ACTIVE)'}
          </h1>
          <p className="text-gray-400 font-['Cairo'] text-sm mt-2 max-w-2xl">
            {lang === 'ar' 
              ? 'بوابة التحكم والمراقبة للأنظمة الإمبراطورية المتطورة. إدارة المهام عبر JCode، وتوليد الوسائط، ومراقبة البيانات عبر Grafana.'
              : 'Command and control gateway for advanced imperial subsystems. Orchestrating JCode execution, media synthesis, and Grafana telemetry.'}
          </p>
        </div>
      </div>

      {/* TABS */}
      <div className="flex gap-2 p-1.5 glass-imperial rounded-2xl border border-white/10 w-max relative z-10">
        {tabs.map(tab => (
          <button
            key={tab.id}
            onClick={() => { setActiveTab(tab.id); audioManager.playNavBeep(); }}
            className={`flex items-center gap-2 px-6 py-3 rounded-xl font-['Cinzel'] font-bold text-sm transition-all ${
              activeTab === tab.id 
                ? 'bg-gradient-to-r from-[#22D3EE]/20 to-[#D4AF37]/20 border border-[#22D3EE]/50 text-white shadow-[0_0_15px_rgba(34,211,238,0.2)]'
                : 'text-gray-400 hover:text-white hover:bg-white/5 border border-transparent'
            }`}
          >
            {tab.icon}
            <span>{lang === 'ar' ? tab.labelAr : tab.labelEn}</span>
          </button>
        ))}
      </div>

      {/* CONTENT AREA */}
      <div className="relative z-10 min-h-[500px]">
        <AnimatePresence mode="wait">
          
          {/* GATEWAY */}
          {activeTab === 'gateway' && (
            <motion.div
              key="gateway"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
            >
              <div className="lg:col-span-2 glass-imperial p-6 rounded-2xl border border-emerald-500/30 space-y-6 relative overflow-hidden">
                <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(16,185,129,0.1)_0%,transparent_70%)] pointer-events-none" />
                <div className="flex justify-between items-start relative z-10">
                  <div className="flex items-center gap-3">
                    <div className="p-3 bg-emerald-500/10 rounded-xl border border-emerald-500/30">
                      <Server className="w-6 h-6 text-emerald-400" />
                    </div>
                    <div>
                      <h2 className="text-xl font-['Cinzel'] font-bold text-white">Odysseus Gateway</h2>
                      <p className="text-xs text-emerald-400 font-mono">Port 7000 | 42+ Services</p>
                    </div>
                  </div>
                  <div className="bg-emerald-500/10 border border-emerald-500/30 px-3 py-1.5 rounded-full flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                    <span className="text-[10px] font-mono text-emerald-400 font-bold uppercase tracking-widest">Master Node Online</span>
                  </div>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 relative z-10 mt-6">
                  {[
                    { label: 'JCODE API', status: '8/8 OK' },
                    { label: 'POLLINATIONS', status: '3/3 OK' },
                    { label: 'GRAFANA', status: '5/5 OK' },
                    { label: 'OMNIPARSER', status: '4/4 OK' },
                  ].map((service, i) => (
                    <div key={i} className="bg-black/50 p-4 rounded-xl border border-emerald-500/20 text-center">
                      <div className="text-[10px] text-gray-400 font-mono mb-1">{service.label}</div>
                      <div className="text-sm font-bold text-emerald-400 font-mono">{service.status}</div>
                    </div>
                  ))}
                </div>

                <div className="pt-4 border-t border-emerald-500/20 mt-6 relative z-10">
                  <div className="flex justify-between text-xs font-mono mb-2">
                    <span className="text-gray-400">Gateway Traffic Integration</span>
                    <span className="text-emerald-400">100% COMPLETE</span>
                  </div>
                  <div className="h-1.5 bg-black rounded-full overflow-hidden">
                    <div className="h-full bg-emerald-500 w-full shadow-[0_0_10px_rgba(16,185,129,0.8)]" />
                  </div>
                </div>
              </div>

              <div className="glass-imperial p-6 rounded-2xl border border-emerald-500/20 space-y-4">
                <div className="text-xs font-mono text-gray-400 border-b border-white/10 pb-2">ACTIVE CORE SERVICES</div>
                <div className="space-y-3">
                  {[
                    { name: 'Odysseus', port: 7000 },
                    { name: 'Ollama', port: 11434 },
                    { name: 'Grafana', port: 3000 },
                    { name: 'Prometheus', port: 9090 },
                    { name: 'Neo4j', port: 7474 },
                    { name: 'Redis', port: 6379 },
                    { name: 'ChromaDB', port: 8100 },
                    { name: 'Nginx', port: 80 },
                    { name: 'Loki', port: 3100 },
                    { name: 'Node Exporter', port: 9100 },
                  ].map((srv, idx) => (
                    <div key={idx} className="flex justify-between items-center text-[10px] font-mono">
                      <div className="flex items-center gap-2">
                        <div className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                        <span className="text-gray-200">{srv.name}</span>
                      </div>
                      <span className="text-emerald-400">:{srv.port}</span>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          )}

          {/* MESH-LLM */}
          {activeTab === 'mesh' && (
            <motion.div
              key="mesh"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
            >
              <MeshLLMMoAConsole lang={lang} />
            </motion.div>
          )}

          {/* JCODE */}
          {activeTab === 'jcode' && (
            <motion.div
              key="jcode"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
            >
              <JCodeTerminal lang={lang} />
            </motion.div>
          )}

          {/* GRAFANA */}
          {activeTab === 'grafana' && (
            <motion.div
              key="grafana"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
            >
              <GrafanaDashboard lang={lang} />
            </motion.div>
          )}

          {/* POLLINATIONS */}
          {activeTab === 'pollinations' && (
            <motion.div
              key="pollinations"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
            >
              <PollinationsGallery lang={lang} />
            </motion.div>
          )}

          {/* OMNIPARSER */}
          {activeTab === 'omniparser' && (
            <motion.div
              key="omniparser"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
            >
              <OmniParserView lang={lang} />
            </motion.div>
          )}

        </AnimatePresence>
      </div>
    </div>
  );
};
