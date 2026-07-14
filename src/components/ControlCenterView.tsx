import React, { useState } from 'react';
import { Cpu, Server, Activity, CheckCircle, RefreshCw, Zap } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { INITIAL_SERVICES } from '../data/imperialData';
import { CommandProtocol } from './CommandProtocol';
import { SystemDiagnostics } from './SystemDiagnostics';
import { ImperialResourceForecast } from './ImperialResourceForecast';
import { GrafanaDashboard } from './GrafanaDashboard';

interface ControlCenterProps {
  lang: 'ar' | 'en';
}

export const ControlCenterView: React.FC<ControlCenterProps> = ({ lang }) => {
  const [services, setServices] = useState(INITIAL_SERVICES);
  const [actionMsg, setActionMsg] = useState<string | null>(null);
  const [hoveredService, setHoveredService] = useState<string | null>(null);

  const handleRestartService = (name: string) => {
    setActionMsg(lang === 'ar' ? `جاري إعادة تشغيل الخدمة: ${name}` : `Restarting service: ${name}`);
    setTimeout(() => setActionMsg(null), 3000);
  };

  const handleRestartAll = () => {
    setActionMsg(lang === 'ar' ? 'تم إعادة تشغيل كافة الخدمات الـ 42 بنجاح' : 'Successfully restarted all 42 imperial microservices.');
    setTimeout(() => setActionMsg(null), 3000);
  };

  return (
    <div className="min-h-[calc(100vh-120px)] p-6 bg-gradient-to-b from-[#050A18] via-[#0A1428] to-[#050A18] text-gray-100 space-y-6 max-w-7xl mx-auto">
      {/* Header */}
      <div className="glass-imperial p-6 rounded-2xl border border-[#22D3EE]/30 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#22D3EE]/10 border border-[#22D3EE]/30 text-[#22D3EE] text-xs font-['Cinzel'] mb-1">
            <Server className="w-3.5 h-3.5" />
            <span>IMPERIAL CONTROL CENTER — 42 SERVICES</span>
          </div>
          <h1 className="text-2xl md:text-3xl font-['Cinzel'] font-bold text-[#22D3EE]">
            {lang === 'ar' ? 'جناح التحكم المركزي والخدمات الـ 42' : 'Central Control & 42 Microservices'}
          </h1>
        </div>

        <button
          onClick={handleRestartAll}
          className="px-5 py-2.5 rounded-xl bg-[#22D3EE] text-[#050A18] font-bold text-xs hover:bg-[#38BDF8] transition-all flex items-center gap-2 shadow-[0_0_15px_rgba(34,211,238,0.3)]"
        >
          <RefreshCw className="w-4 h-4" />
          <span>{lang === 'ar' ? 'إعادة تشغيل الكل' : 'Restart All Services'}</span>
        </button>
      </div>

      {actionMsg && (
        <div className="glass-imperial p-4 rounded-xl border border-emerald-500/50 bg-emerald-500/10 text-emerald-300 text-xs font-['Cairo'] flex items-center gap-3">
          <CheckCircle className="w-5 h-5 text-emerald-400 flex-shrink-0" />
          <span>{actionMsg}</span>
        </div>
      )}
      
      <CommandProtocol lang={lang} />
      
      {/* Real-time Hardware System Diagnostics Submodule */}
      <SystemDiagnostics lang={lang} />

      {/* Imperial Resource Forecast Submodule */}
      <ImperialResourceForecast lang={lang} />

      {/* Grafana Live Performance Dashboards Module */}
      <div className="glass-imperial p-6 rounded-2xl border border-purple-500/30 space-y-4">
        <h3 className="font-['Cinzel'] font-bold text-purple-400 text-base flex items-center gap-2">
          <Activity className="w-5 h-5 text-purple-400" />
          {lang === 'ar' ? 'لوحة مراقبة الأداء المباشر (Grafana)' : 'Grafana Live Performance Dashboards'}
        </h3>
        <GrafanaDashboard lang={lang} />
      </div>

      {/* Services Grid */}
      <div className="glass-imperial p-6 rounded-2xl border border-[#D4AF37]/30 space-y-4">
        <h3 className="font-['Cinzel'] font-bold text-[#D4AF37] text-base">
          {lang === 'ar' ? 'حالة خدمات الإمبراطورية (42 خدمة)' : 'Imperial Services Grid'}
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 max-h-[500px] overflow-y-auto pr-2 custom-scrollbar">
          {services.map((srv) => (
            <div 
              key={srv.id} 
              className="p-4 rounded-xl bg-black/50 border border-gray-800 flex justify-between items-center relative overflow-hidden group"
              onMouseEnter={() => setHoveredService(srv.id)}
              onMouseLeave={() => setHoveredService(null)}
            >
              <div className="relative z-10">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                  <span className="font-mono font-bold text-xs text-gray-200">{srv.name}</span>
                </div>
                <div className="text-[11px] text-[#22D3EE] font-mono mt-1">Port: {srv.port} | CPU: {srv.cpuUsage}</div>
              </div>
              <button
                onClick={() => handleRestartService(srv.name)}
                className="px-3 py-1 rounded bg-[#14245C]/50 border border-[#22D3EE]/30 text-[#22D3EE] text-[10px] font-mono hover:bg-[#14245C] relative z-10"
              >
                Restart
              </button>

              {/* Holographic blueprint-style diagnostic overlay */}
              <AnimatePresence>
                {hoveredService === srv.id && (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{ duration: 0.18 }}
                    className="absolute inset-0 bg-[#020D1A]/95 border-2 border-cyan-500/70 p-3 flex flex-col justify-between z-20 overflow-hidden font-mono text-[10px] text-cyan-400"
                  >
                    {/* Blueprint Grid Background */}
                    <div className="absolute inset-0 bg-[linear-gradient(rgba(34,211,238,0.08)_1px,transparent_1px),linear-gradient(90deg,rgba(34,211,238,0.08)_1px,transparent_1px)] bg-[size:10px_10px] pointer-events-none" />
                    
                    {/* Scanline Effect */}
                    <div className="absolute inset-x-0 h-[2px] bg-cyan-400/25 animate-[scanline_2s_linear_infinite] pointer-events-none" />

                    {/* Cybernetic corners */}
                    <div className="absolute top-0 left-0 w-2 h-2 border-t-2 border-l-2 border-cyan-400" />
                    <div className="absolute top-0 right-0 w-2 h-2 border-t-2 border-r-2 border-cyan-400" />
                    <div className="absolute bottom-0 left-0 w-2 h-2 border-b-2 border-l-2 border-cyan-400" />
                    <div className="absolute bottom-0 right-0 w-2 h-2 border-b-2 border-r-2 border-cyan-400" />

                    <div className="relative z-10 font-bold uppercase tracking-widest text-[8px] text-[#22D3EE] border-b border-cyan-500/30 pb-1 flex justify-between items-center">
                      <span className="truncate max-w-[75%]">{srv.name} DIAGNOSTIC</span>
                      <span className="text-emerald-500 animate-pulse flex-shrink-0 text-[7px]">● ONLINE</span>
                    </div>

                    <div className="grid grid-cols-2 gap-1.5 relative z-10 flex-1 my-1">
                      <div className="bg-black/75 p-1.5 border border-cyan-500/20 rounded flex flex-col justify-center">
                        <span className="text-[6px] text-cyan-500/60 uppercase tracking-wider truncate leading-tight">CPU USAGE</span>
                        <span className="text-[9px] font-bold text-[#22D3EE] truncate leading-tight">{srv.cpuUsage}</span>
                      </div>
                      <div className="bg-black/75 p-1.5 border border-cyan-500/20 rounded flex flex-col justify-center">
                        <span className="text-[6px] text-cyan-500/60 uppercase tracking-wider truncate leading-tight">PORT</span>
                        <span className="text-[9px] font-bold text-[#22D3EE] truncate leading-tight">{srv.port}</span>
                      </div>
                    </div>

                    <div className="relative z-10 text-[6px] text-cyan-500/50 flex justify-between border-t border-cyan-500/20 pt-1 leading-none">
                      <span>BLUEPRINT V7.7</span>
                      <span>SECURE MESH</span>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
