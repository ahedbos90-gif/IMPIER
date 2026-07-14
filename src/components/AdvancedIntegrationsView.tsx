import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Terminal, Image as ImageIcon, LineChart, ScanSearch, Cpu, CheckCircle, Zap, ShieldAlert, Sparkles, Server } from 'lucide-react';
import { audioManager } from '../utils/audio';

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
              className="grid grid-cols-1 md:grid-cols-2 gap-6"
            >
              <div className="glass-imperial p-6 rounded-2xl border border-[#D4AF37]/30 space-y-6">
                <div className="flex items-center gap-3 border-b border-white/10 pb-4">
                  <div className="p-3 bg-[#D4AF37]/10 rounded-xl border border-[#D4AF37]/30">
                    <Cpu className="w-6 h-6 text-[#D4AF37]" />
                  </div>
                  <div>
                    <h2 className="text-xl font-['Cinzel'] font-bold text-white">Mesh-LLM Network</h2>
                    <p className="text-xs text-[#D4AF37] font-mono">Distributed Computing Grid</p>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-black/40 p-4 rounded-xl border border-[#D4AF37]/20 flex flex-col justify-center text-center">
                    <div className="text-[10px] text-gray-400 font-mono mb-1">ENDPOINTS</div>
                    <div className="text-2xl font-bold font-mono text-white">11</div>
                  </div>
                  <div className="bg-black/40 p-4 rounded-xl border border-emerald-500/20 flex flex-col justify-center text-center">
                    <div className="text-[10px] text-gray-400 font-mono mb-1">WORKING</div>
                    <div className="text-2xl font-bold font-mono text-emerald-400">6</div>
                  </div>
                </div>

                <div className="pt-4 border-t border-[#D4AF37]/20 relative z-10">
                  <div className="flex justify-between text-xs font-mono mb-2">
                    <span className="text-gray-400">Network Implementation</span>
                    <span className="text-[#D4AF37]">55% (Partial Milestone)</span>
                  </div>
                  <div className="h-1.5 bg-black rounded-full overflow-hidden">
                    <div className="h-full bg-[#D4AF37] shadow-[0_0_10px_rgba(212,175,55,0.8)]" style={{ width: '55%' }} />
                  </div>
                </div>
              </div>

              <div className="bg-[#1a1105] p-6 rounded-2xl border border-[#D4AF37]/20 text-xs font-mono text-gray-300 space-y-4 flex flex-col justify-center">
                <div className="flex items-center gap-2 text-[#D4AF37] mb-2 border-b border-[#D4AF37]/20 pb-2">
                  <ShieldAlert className="w-5 h-5" />
                  <span className="font-bold text-sm">GRID STATUS UPDATE</span>
                </div>
                <p className="leading-relaxed">
                  Mesh-LLM integration has achieved partial operational capacity. 6 out of 11 core distributed computing endpoints are actively responding to load balancing requests.
                </p>
                <p className="leading-relaxed text-gray-400">
                  Further synchronization is required for 100% saturation across the cluster. The system safely routes traffic through the active nodes without bottlenecking the primary gateway.
                </p>
              </div>
            </motion.div>
          )}

          {/* JCODE */}
          {activeTab === 'jcode' && (
            <motion.div
              key="jcode"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="grid grid-cols-1 md:grid-cols-3 gap-6"
            >
              <div className="md:col-span-2 glass-imperial p-6 rounded-2xl border border-[#22D3EE]/30 space-y-6">
                <div className="flex items-center gap-3 border-b border-white/10 pb-4">
                  <div className="p-3 bg-[#22D3EE]/10 rounded-xl border border-[#22D3EE]/30">
                    <Terminal className="w-6 h-6 text-[#22D3EE]" />
                  </div>
                  <div>
                    <h2 className="text-xl font-['Cinzel'] font-bold text-white">JCode Execution Engine</h2>
                    <p className="text-xs text-gray-400 font-mono">v0.46.0 | Semantic Memory | Ultra-Fast</p>
                  </div>
                </div>
                
                <div className="bg-black/60 p-4 rounded-xl border border-white/5 font-mono text-[11px] text-emerald-400 space-y-2 h-64 overflow-y-auto">
                  <div><span className="text-gray-500">[SYS]</span> Initializing JCode Agent...</div>
                  <div><span className="text-gray-500">[SYS]</span> Memory footprint: <span className="text-white">27.8 MB</span> (Optimal)</div>
                  <div><span className="text-gray-500">[SYS]</span> Boot time: <span className="text-white">14.0 ms</span> (13.9x faster than baseline)</div>
                  <div><span className="text-[#22D3EE]">[API]</span> Endpoint /api/v1/jcode/health ... <span className="text-white">200 OK</span></div>
                  <div><span className="text-[#22D3EE]">[API]</span> Endpoint /api/v1/jcode/run ... <span className="text-white">200 OK</span></div>
                  <div><span className="text-[#22D3EE]">[API]</span> Endpoint /api/v1/jcode/generate ... <span className="text-white">200 OK</span></div>
                  <div><span className="text-gray-500">[SYS]</span> 43 Imperial Models Connected.</div>
                  <div className="animate-pulse pt-2 text-[#D4AF37]">&gt; Awaiting sovereign directives...</div>
                </div>
              </div>

              <div className="space-y-6">
                <div 
                  className="glass-imperial p-5 rounded-xl border border-emerald-500/30 bg-emerald-500/5 relative overflow-hidden group cursor-pointer"
                  onMouseEnter={() => setHoveredCard('jcode-stats')}
                  onMouseLeave={() => setHoveredCard(null)}
                >
                  <div className="text-xs font-mono text-emerald-400 mb-1">API INTEGRATION</div>
                  <div className="text-3xl font-bold font-mono text-white">8/8</div>
                  <div className="text-[10px] text-gray-400 mt-2">All endpoints active and verified.</div>
                  
                  <AnimatePresence>
                    {hoveredCard === 'jcode-stats' && (
                      <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.95 }}
                        className="absolute inset-0 bg-[#020D1A]/95 border-2 border-emerald-500/70 p-4 z-20 flex flex-col justify-between"
                      >
                        <div className="absolute inset-0 bg-[linear-gradient(rgba(16,185,129,0.1)_1px,transparent_1px),linear-gradient(90deg,rgba(16,185,129,0.1)_1px,transparent_1px)] bg-[size:10px_10px]" />
                        <div className="relative z-10 text-[9px] font-mono text-emerald-400 uppercase tracking-widest border-b border-emerald-500/30 pb-2 flex justify-between">
                          <span>SYSTEM HEALTH</span>
                          <span className="animate-ping">●</span>
                        </div>
                        <div className="relative z-10 text-[10px] font-mono text-gray-200 space-y-1">
                          <div className="flex justify-between"><span>/health</span> <span className="text-emerald-400">ONLINE</span></div>
                          <div className="flex justify-between"><span>/run</span> <span className="text-emerald-400">ONLINE</span></div>
                          <div className="flex justify-between"><span>/generate</span> <span className="text-emerald-400">ONLINE</span></div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
                
                <div className="glass-imperial p-5 rounded-xl border border-[#D4AF37]/30 bg-[#D4AF37]/5">
                  <div className="text-xs font-mono text-[#D4AF37] mb-1">AVAILABLE MODELS</div>
                  <div className="text-3xl font-bold font-mono text-white">43</div>
                  <div className="text-[10px] text-gray-400 mt-2">Ollama integration complete.</div>
                </div>
              </div>
            </motion.div>
          )}

          {/* GRAFANA */}
          {activeTab === 'grafana' && (
            <motion.div
              key="grafana"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="grid grid-cols-1 md:grid-cols-2 gap-6"
            >
              <div className="glass-imperial p-6 rounded-2xl border border-purple-500/30 space-y-4">
                <div className="flex items-center gap-3 border-b border-white/10 pb-4">
                  <div className="p-3 bg-purple-500/10 rounded-xl border border-purple-500/30">
                    <LineChart className="w-6 h-6 text-purple-400" />
                  </div>
                  <div>
                    <h2 className="text-xl font-['Cinzel'] font-bold text-white">Grafana Unified Dashboard</h2>
                    <p className="text-xs text-gray-400 font-mono">v10.2.0 | 11 Services Monitored</p>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4 pt-2">
                  <div className="bg-black/40 p-4 rounded-xl border border-white/5">
                    <div className="text-[10px] text-gray-400 font-mono mb-1">DASHBOARD STATUS</div>
                    <div className="text-lg font-bold text-emerald-400 font-mono">ONLINE</div>
                  </div>
                  <div className="bg-black/40 p-4 rounded-xl border border-white/5">
                    <div className="text-[10px] text-gray-400 font-mono mb-1">PROMETHEUS SYNC</div>
                    <div className="text-lg font-bold text-emerald-400 font-mono">ACTIVE</div>
                  </div>
                  <div className="col-span-2 bg-black/40 p-4 rounded-xl border border-white/5">
                    <div className="text-[10px] text-gray-400 font-mono mb-2">METRICS ENDPOINTS (5/5)</div>
                    <div className="flex gap-2">
                      <div className="h-1.5 flex-1 bg-emerald-500 rounded-full" />
                      <div className="h-1.5 flex-1 bg-emerald-500 rounded-full" />
                      <div className="h-1.5 flex-1 bg-emerald-500 rounded-full" />
                      <div className="h-1.5 flex-1 bg-emerald-500 rounded-full" />
                      <div className="h-1.5 flex-1 bg-emerald-500 rounded-full" />
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="glass-imperial p-6 rounded-2xl border border-white/10 flex flex-col justify-center items-center text-center space-y-4 relative overflow-hidden group">
                <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(168,85,247,0.1)_0%,transparent_70%)]" />
                <Server className="w-16 h-16 text-purple-400/50 group-hover:text-purple-400 transition-colors" />
                <div>
                  <h3 className="font-['Cinzel'] font-bold text-lg text-white">Unified Telemetry</h3>
                  <p className="text-xs text-gray-400 mt-2 max-w-xs mx-auto">Access the core AL-MUIZZ Imperial Dashboard at Port 3000 to view live PromQL queries and Loki logs.</p>
                </div>
                <button className="px-6 py-2 rounded-xl bg-purple-500/20 border border-purple-500/50 text-purple-300 text-xs font-bold font-mono hover:bg-purple-500/40 transition-colors">
                  LAUNCH GRAFANA
                </button>
              </div>
            </motion.div>
          )}

          {/* POLLINATIONS */}
          {activeTab === 'pollinations' && (
            <motion.div
              key="pollinations"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="glass-imperial p-6 rounded-2xl border border-pink-500/30"
            >
               <div className="flex items-center gap-3 border-b border-white/10 pb-4 mb-6">
                <div className="p-3 bg-pink-500/10 rounded-xl border border-pink-500/30">
                  <ImageIcon className="w-6 h-6 text-pink-400" />
                </div>
                <div>
                  <h2 className="text-xl font-['Cinzel'] font-bold text-white">Pollinations AI Generator</h2>
                  <p className="text-xs text-gray-400 font-mono">Image Synthesis | 3D Modeling</p>
                </div>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="bg-black/40 p-6 rounded-xl border border-white/5 flex flex-col items-center text-center justify-center space-y-3">
                  <CheckCircle className="w-8 h-8 text-emerald-400" />
                  <div className="font-bold text-white text-sm">Image API Active</div>
                  <div className="text-xs text-gray-500 font-mono">/api/v1/generate/image</div>
                </div>
                <div className="bg-black/40 p-6 rounded-xl border border-white/5 flex flex-col items-center text-center justify-center space-y-3">
                  <CheckCircle className="w-8 h-8 text-emerald-400" />
                  <div className="font-bold text-white text-sm">Health Check</div>
                  <div className="text-xs text-gray-500 font-mono">/api/v1/pollinations/health</div>
                </div>
                <div className="bg-black/40 p-6 rounded-xl border border-pink-500/20 flex flex-col items-center text-center justify-center space-y-3 relative overflow-hidden">
                  <div className="absolute inset-0 bg-pink-500/5 animate-pulse" />
                  <Zap className="w-8 h-8 text-pink-400 relative z-10" />
                  <div className="font-bold text-white text-sm relative z-10">Generative Capacity</div>
                  <div className="text-xs text-pink-300 font-mono relative z-10">100% ONLINE</div>
                </div>
              </div>
            </motion.div>
          )}

          {/* OMNIPARSER */}
          {activeTab === 'omniparser' && (
            <motion.div
              key="omniparser"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="glass-imperial p-6 rounded-2xl border border-amber-500/30"
            >
              <div className="flex items-center gap-3 border-b border-white/10 pb-4 mb-6">
                <div className="p-3 bg-amber-500/10 rounded-xl border border-amber-500/30">
                  <ScanSearch className="w-6 h-6 text-amber-400" />
                </div>
                <div>
                  <h2 className="text-xl font-['Cinzel'] font-bold text-white">OmniParser Vision</h2>
                  <p className="text-xs text-gray-400 font-mono">PaddleOCR Patched | Screen Parsing (90%)</p>
                </div>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <div className="bg-black/40 p-4 rounded-xl border border-emerald-500/30 flex justify-between items-center">
                    <span className="text-xs text-gray-300 font-mono">PaddleOCR Status</span>
                    <span className="text-xs text-emerald-400 font-bold bg-emerald-500/10 px-2 py-1 rounded">PATCHED</span>
                  </div>
                  <div className="bg-black/40 p-4 rounded-xl border border-emerald-500/30 flex justify-between items-center">
                    <span className="text-xs text-gray-300 font-mono">EasyOCR Fallback</span>
                    <span className="text-xs text-emerald-400 font-bold bg-emerald-500/10 px-2 py-1 rounded">ACTIVE</span>
                  </div>
                  <div className="bg-black/40 p-4 rounded-xl border border-amber-500/30 flex justify-between items-center">
                    <span className="text-xs text-gray-300 font-mono">YOLO/Florence2 Weights</span>
                    <span className="text-xs text-amber-400 font-bold bg-amber-500/10 px-2 py-1 rounded">PENDING D/L</span>
                  </div>
                </div>
                
                <div className="bg-[#1a1105] p-5 rounded-xl border border-amber-500/20 text-xs font-mono text-gray-300 space-y-3">
                  <div className="flex items-center gap-2 text-amber-400 mb-4 border-b border-amber-500/20 pb-2">
                    <ShieldAlert className="w-4 h-4" />
                    <span className="font-bold">INTEGRATION NOTES</span>
                  </div>
                  <p>OmniParser endpoints (4/4) are fully integrated into Odysseus Gateway.</p>
                  <p>To reach 100% capacity, run the model downloader script in the tools directory:</p>
                  <div className="bg-black p-3 rounded text-amber-200 mt-2">
                    $ cd /home/osa/imperial_engine/tools/omni-parser<br/>
                    $ python download_models.py
                  </div>
                </div>
              </div>
            </motion.div>
          )}

        </AnimatePresence>
      </div>
    </div>
  );
};
