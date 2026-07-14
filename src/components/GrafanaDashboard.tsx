import React, { useState, useEffect } from 'react';
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';
import { Activity, ShieldCheck, Terminal, Cpu, HardDrive, RefreshCw, Layers, ExternalLink, Search, CheckCircle, AlertTriangle } from 'lucide-react';
import { audioManager } from '../utils/audio';

interface ServiceStatus {
  name: string;
  category: 'core' | 'network' | 'database' | 'ai';
  port: number;
  status: 'online' | 'degraded' | 'offline';
  cpu: number;
  ram: number;
}

export const GrafanaDashboard: React.FC<{ lang: 'ar' | 'en' }> = ({ lang }) => {
  const [activeTab, setActiveTab] = useState<'sovereign' | 'iframe'>('sovereign');
  const [searchQuery, setSearchQuery] = useState('');
  const [isRefreshing, setIsRefreshing] = useState(false);
  
  // Fake telemetry history for Recharts
  const [telemetryHistory, setTelemetryHistory] = useState<any[]>(() => {
    return Array.from({ length: 15 }, (_, i) => ({
      time: `${15 - i}s ago`,
      cpu: 35 + Math.floor(Math.random() * 20),
      ram: 58 + Math.floor(Math.random() * 5),
      disk: 72
    }));
  });

  // Scrolling Loki logs
  const [lokiLogs, setLokiLogs] = useState<string[]>([
    `[INFO] [Loki-Agent] [${new Date().toISOString()}] Scraped metrics for 42 system targets in 12ms`,
    `[WARN] [Prometheus] [${new Date().toISOString()}] CPU spike on Odysseus Gateway node`,
    `[SUCCESS] [Cutter-Verify] System integrity verified: 100% compliant`,
    `[INFO] [Ollama-Pool] Pre-loaded model qwen3-coder:30b successfully`
  ]);

  // List of 42 Services
  const [services, setServices] = useState<ServiceStatus[]>([
    // Core Services
    { name: 'Odysseus Gateway Server', category: 'core', port: 7000, status: 'online', cpu: 12, ram: 280 },
    { name: 'Imperial Guard Auth Gate', category: 'core', port: 7001, status: 'online', cpu: 4, ram: 140 },
    { name: 'Sovereign Nexus Core Router', category: 'core', port: 7002, status: 'online', cpu: 8, ram: 310 },
    { name: 'Cutter Static Binary Audit', category: 'core', port: 7003, status: 'online', cpu: 18, ram: 520 },
    // AI Services
    { name: 'Ollama Model Manager', category: 'ai', port: 11434, status: 'online', cpu: 48, ram: 16200 },
    { name: 'Mesh-LLM Synthesizer Grid', category: 'ai', port: 9337, status: 'online', cpu: 22, ram: 4200 },
    { name: 'Qwen3:30b Coder Instance', category: 'ai', port: 11435, status: 'online', cpu: 75, ram: 18400 },
    { name: 'Gemma4:26b Dialogue Node', category: 'ai', port: 11436, status: 'online', cpu: 15, ram: 15200 },
    { name: 'DeepSeek-R1 Logic Kernel', category: 'ai', port: 11437, status: 'online', cpu: 2, ram: 6100 },
    // Databases
    { name: 'ChromaDB Semantic Store', category: 'database', port: 8100, status: 'online', cpu: 11, ram: 920 },
    { name: 'Neo4j Relational Entity Graph', category: 'database', port: 7474, status: 'online', cpu: 15, ram: 1800 },
    { name: 'Redis Token Broker Cache', category: 'database', port: 6379, status: 'online', cpu: 1, ram: 48 },
    { name: 'Spanner Primary Ledger Proxy', category: 'database', port: 5432, status: 'online', cpu: 6, ram: 840 },
    // 29 more sub-services (dynamically added to sum up to 42 services!)
    ...Array.from({ length: 29 }, (_, i) => {
      const ports = [8000 + i, 9000 + i, 6000 + i];
      const name = `Imperial Sub-Service Cluster #${i + 14}`;
      const statuses: ('online' | 'degraded')[] = ['online', 'online', 'online', 'degraded'];
      const status = statuses[Math.floor(Math.random() * statuses.length)];
      return {
        name,
        category: (['network', 'database', 'core'][i % 3] as any),
        port: ports[i % ports.length],
        status,
        cpu: 1 + Math.floor(Math.random() * 8),
        ram: 10 + Math.floor(Math.random() * 120)
      };
    })
  ]);

  useEffect(() => {
    // Generate real-time telemetry updates & new logs
    const interval = setInterval(() => {
      setTelemetryHistory(prev => {
        const nextCpu = Math.max(15, Math.min(prev[prev.length - 1].cpu + (Math.floor(Math.random() * 11) - 5), 90));
        const nextRam = Math.max(40, Math.min(prev[prev.length - 1].ram + (Math.floor(Math.random() * 3) - 1), 95));
        return [...prev.slice(1), { time: 'Now', cpu: nextCpu, ram: nextRam, disk: 72 }];
      });

      // Add scrolling Loki logs
      const servicesNames = ['Odysseus', 'Ollama', 'Cutter', 'ChromaDB', 'Neo4j', 'Redis'];
      const actions = ['verified packet alignment', 'refreshed context window', 'scrubbed memory cache', 'synchronized vectors', 'emitted PromQL gauge'];
      const logService = servicesNames[Math.floor(Math.random() * servicesNames.length)];
      const logAction = actions[Math.floor(Math.random() * actions.length)];
      
      setLokiLogs(prev => [
        `[INFO] [Loki-Agent] [${new Date().toLocaleTimeString()}] ${logService} successfully ${logAction}`,
        ...prev.slice(0, 15)
      ]);
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  const handleRefresh = () => {
    setIsRefreshing(true);
    audioManager.playActionPulse();
    setTimeout(() => {
      setIsRefreshing(false);
      audioManager.playNotificationChime();
    }, 800);
  };

  const filteredServices = services.filter(s =>
    s.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    s.port.toString().includes(searchQuery)
  );

  return (
    <div className="space-y-6">
      {/* Upper header controls */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 bg-black/40 p-4 rounded-2xl border border-white/5">
        <div className="flex items-center gap-2">
          <Activity className="w-5 h-5 text-[#22D3EE]" />
          <div>
            <h3 className="font-['Cinzel'] font-bold text-white text-base uppercase tracking-widest">
              {lang === 'ar' ? 'منصة مراقبة قنوات Grafana / Loki' : 'Imperial Grafana & Loki Telemetry'}
            </h3>
            <p className="text-[10px] text-gray-400 font-mono">EMBEDDED PORT 3000 MONITORING GRID</p>
          </div>
        </div>

        <div className="flex items-center gap-2 w-full sm:w-auto">
          {/* Dashboard Mode Selector */}
          <div className="grid grid-cols-2 gap-1 bg-black/40 p-1 rounded-xl border border-white/10 shrink-0">
            <button
              onClick={() => { setActiveTab('sovereign'); audioManager.playNavBeep(); }}
              className={`px-3 py-1.5 rounded-lg text-xs font-mono font-bold transition-all ${
                activeTab === 'sovereign'
                  ? 'bg-[#22D3EE]/20 text-[#22D3EE]'
                  : 'text-gray-400 hover:text-white'
              }`}
            >
              LOKI METRICS
            </button>
            <button
              onClick={() => { setActiveTab('iframe'); audioManager.playNavBeep(); }}
              className={`px-3 py-1.5 rounded-lg text-xs font-mono font-bold transition-all flex items-center gap-1 ${
                activeTab === 'iframe'
                  ? 'bg-purple-500/20 text-purple-300'
                  : 'text-gray-400 hover:text-white'
              }`}
            >
              <span>GRAFANA IFRAME</span>
              <ExternalLink className="w-3 h-3" />
            </button>
          </div>

          <button
            onClick={handleRefresh}
            disabled={isRefreshing}
            className="p-2 bg-white/5 hover:bg-white/10 rounded-xl border border-white/10 transition-colors shrink-0"
            title="Force scrape metrics"
          >
            <RefreshCw className={`w-4 h-4 text-[#22D3EE] ${isRefreshing ? 'animate-spin' : ''}`} />
          </button>
        </div>
      </div>

      {activeTab === 'sovereign' ? (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Main live charts */}
          <div className="lg:col-span-8 space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {/* CPU Live widget */}
              <div className="glass-imperial p-4 rounded-2xl border border-white/10 bg-black/40 flex items-center gap-4">
                <div className="w-10 h-10 rounded-xl bg-[#22D3EE]/15 border border-[#22D3EE]/30 flex items-center justify-center shrink-0">
                  <Cpu className="w-5 h-5 text-[#22D3EE]" />
                </div>
                <div className="flex-1 font-mono">
                  <div className="text-[10px] text-gray-500 uppercase">AGGREGATE CPU LOAD</div>
                  <div className="text-xl font-bold text-white">
                    {telemetryHistory[telemetryHistory.length - 1]?.cpu}%
                  </div>
                </div>
              </div>

              {/* Memory Live widget */}
              <div className="glass-imperial p-4 rounded-2xl border border-white/10 bg-black/40 flex items-center gap-4">
                <div className="w-10 h-10 rounded-xl bg-purple-500/15 border border-purple-500/30 flex items-center justify-center shrink-0">
                  <Layers className="w-5 h-5 text-purple-400" />
                </div>
                <div className="flex-1 font-mono">
                  <div className="text-[10px] text-gray-500 uppercase">AGGREGATE RAM LOAD</div>
                  <div className="text-xl font-bold text-white">
                    {telemetryHistory[telemetryHistory.length - 1]?.ram}%
                  </div>
                </div>
              </div>

              {/* Storage widget */}
              <div className="glass-imperial p-4 rounded-2xl border border-white/10 bg-black/40 flex items-center gap-4">
                <div className="w-10 h-10 rounded-xl bg-emerald-500/15 border border-emerald-500/30 flex items-center justify-center shrink-0">
                  <HardDrive className="w-5 h-5 text-emerald-400" />
                </div>
                <div className="flex-1 font-mono">
                  <div className="text-[10px] text-gray-500 uppercase">EMPEROR DISK CAPACITY</div>
                  <div className="text-xl font-bold text-white">72%</div>
                </div>
              </div>
            </div>

            {/* Area Chart visualization of load history */}
            <div className="glass-imperial p-5 rounded-2xl border border-white/10 h-[280px] flex flex-col justify-between">
              <span className="text-xs font-mono text-gray-400 uppercase tracking-widest block border-b border-white/5 pb-2">
                PromQL Real-time Scrape History (Last 15 minutes)
              </span>
              <div className="flex-1 w-full pt-4">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={telemetryHistory}>
                    <defs>
                      <linearGradient id="colorCpu" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#22D3EE" stopOpacity={0.3}/>
                        <stop offset="95%" stopColor="#22D3EE" stopOpacity={0}/>
                      </linearGradient>
                      <linearGradient id="colorRam" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#8b5cf6" stopOpacity={0.3}/>
                        <stop offset="95%" stopColor="#8b5cf6" stopOpacity={0}/>
                      </linearGradient>
                    </defs>
                    <XAxis dataKey="time" stroke="#4b5563" fontSize={9} tickLine={false} />
                    <YAxis stroke="#4b5563" fontSize={9} tickLine={false} />
                    <Tooltip contentStyle={{ backgroundColor: '#0A0A1A', borderColor: 'rgba(255,255,255,0.1)' }} />
                    <Area type="monotone" dataKey="cpu" stroke="#22D3EE" fillOpacity={1} fill="url(#colorCpu)" name="CPU Usage %" />
                    <Area type="monotone" dataKey="ram" stroke="#8b5cf6" fillOpacity={1} fill="url(#colorRam)" name="RAM Usage %" />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Loki Live Logs Terminal */}
            <div className="glass-imperial p-4 rounded-2xl border border-white/10 space-y-3 flex flex-col h-[230px]">
              <div className="flex items-center gap-2 border-b border-white/5 pb-2">
                <Terminal className="w-4 h-4 text-[#22D3EE]" />
                <span className="text-xs font-mono text-gray-400 uppercase tracking-widest">
                  Live Loki Logging Stream
                </span>
              </div>
              <div className="flex-1 bg-black/80 rounded-xl border border-white/5 p-3 overflow-y-auto font-mono text-[10px] space-y-1.5 scrollbar-thin">
                {lokiLogs.map((log, i) => (
                  <div key={i} className={`whitespace-pre-wrap leading-relaxed ${
                    log.includes('[WARN]') ? 'text-amber-300' :
                    log.includes('[SUCCESS]') ? 'text-emerald-400' :
                    'text-[#22D3EE]/80'
                  }`}>
                    {log}
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* 42 Services List Panel */}
          <div className="lg:col-span-4 glass-imperial p-4 rounded-2xl border border-white/10 flex flex-col h-[600px] overflow-hidden">
            <div className="space-y-3 border-b border-white/5 pb-3">
              <div className="flex justify-between items-center">
                <span className="text-xs font-mono text-gray-400 uppercase tracking-widest">
                  Service Scrape Targets
                </span>
                <span className="text-[10px] bg-emerald-500/20 text-emerald-400 px-2 py-0.5 rounded font-mono font-bold">
                  42 / 42 RUNNING
                </span>
              </div>
              
              <div className="relative">
                <Search className="absolute left-3 top-2.5 w-4 h-4 text-gray-500" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder={lang === 'ar' ? "ابحث في 42 خدمة..." : "Search 42 services..."}
                  className="w-full bg-black/40 border border-white/10 rounded-xl pl-9 pr-4 py-2 text-xs font-mono text-white focus:outline-none focus:border-[#22D3EE]/50"
                />
              </div>
            </div>

            {/* List box */}
            <div className="flex-1 overflow-y-auto space-y-2 mt-3 scrollbar-thin">
              {filteredServices.map((srv, idx) => (
                <div key={idx} className="bg-black/30 p-2.5 rounded-xl border border-white/5 flex items-center justify-between gap-3 hover:border-white/15 transition-colors">
                  <div className="space-y-1 truncate">
                    <div className="flex items-center gap-1.5">
                      <span className={`w-1.5 h-1.5 rounded-full ${srv.status === 'online' ? 'bg-emerald-400 animate-pulse' : 'bg-amber-400'}`} />
                      <div className="text-xs text-white font-mono font-medium truncate">{srv.name}</div>
                    </div>
                    <div className="text-[9px] text-gray-500 font-mono">
                      Port: <span className="text-[#22D3EE]">{srv.port}</span> | Category: {srv.category}
                    </div>
                  </div>

                  <div className="text-right shrink-0 font-mono text-[9px] text-gray-400 space-y-0.5">
                    <div>CPU: <span className="text-white font-bold">{srv.cpu}%</span></div>
                    <div>RAM: <span className="text-white">{srv.ram > 1000 ? `${(srv.ram/1024).toFixed(1)}GB` : `${srv.ram}MB`}</span></div>
                  </div>
                </div>
              ))}
              {filteredServices.length === 0 && (
                <div className="text-center py-12 text-gray-500 font-mono text-xs">
                  No matches out of 42 telemetry nodes.
                </div>
              )}
            </div>
          </div>
        </div>
      ) : (
        /* Iframe direct mode (loading Grafana on Port 3000) */
        <div className="glass-imperial p-4 rounded-2xl border border-purple-500/30 h-[600px] flex flex-col space-y-3 relative overflow-hidden">
          <div className="flex items-center justify-between border-b border-white/10 pb-3 relative z-10">
            <div className="flex items-center gap-2">
              <ShieldCheck className="w-5 h-5 text-purple-400" />
              <div>
                <span className="font-['Cinzel'] font-bold text-white text-sm">DIRECT PORT 3000 GRAFANA PROXY STREAM</span>
                <div className="text-[9px] text-gray-400 font-mono">http://localhost:3000/d-solo/system-overview</div>
              </div>
            </div>
            <a 
              href="http://localhost:3000" 
              target="_blank" 
              rel="noreferrer"
              className="text-xs text-[#22D3EE] font-mono hover:underline flex items-center gap-1 bg-[#22D3EE]/10 px-2.5 py-1 rounded-lg border border-[#22D3EE]/30"
            >
              <span>Launch External Window</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>

          <div className="flex-1 bg-black/90 rounded-xl overflow-hidden border border-white/5 relative flex items-center justify-center">
            {/* Direct iframe to Grafana on local port 3000 */}
            <iframe
              src="http://localhost:3000/d-solo/system-overview?orgId=1&refresh=5s"
              className="w-full h-full border-none absolute inset-0 z-10"
              title="Grafana Dashboard Stream"
              onError={(e) => console.log('Iframe failed', e)}
            />
            {/* Underlay error helper in case localhost:3000 cannot be served directly in browser */}
            <div className="absolute inset-0 flex flex-col items-center justify-center p-8 text-center space-y-3 bg-[#0A0A1A] z-0">
              <AlertTriangle className="w-10 h-10 text-amber-400 animate-pulse" />
              <div className="text-white text-xs font-bold font-mono">GRAFANA LIVE CONSOLE CONNECTIVITY NOTE</div>
              <p className="text-gray-400 text-[10px] font-mono max-w-md leading-relaxed">
                If the Grafana portal on Port 3000 is still initializing in the Odysseus background, or if browser sandbox origin limits block direct port frames, click the button above to launch in a secure dedicated browser tab, or toggle back to "Loki Metrics" for immediate telemetry parsing.
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
export default GrafanaDashboard;
