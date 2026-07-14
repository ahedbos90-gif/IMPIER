import React, { useState, useEffect } from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line } from 'recharts';
import { Cpu, Server, Activity, ArrowUpRight, Zap, RefreshCw } from 'lucide-react';
import { audioManager } from '../utils/audio';
import { motion, AnimatePresence } from 'motion/react';

interface SystemDiagnosticsProps {
  lang: 'ar' | 'en';
}

interface DiagnosticPoint {
  time: string;
  cpu: number;
  ram: number;
  network: number;
}

export const SystemDiagnostics: React.FC<SystemDiagnosticsProps> = ({ lang }) => {
  const [activeMetric, setActiveMetric] = useState<'all' | 'cpu' | 'ram' | 'network'>('all');
  const [hoveredMetric, setHoveredMetric] = useState<string | null>(null);
  const [data, setData] = useState<DiagnosticPoint[]>([]);
  const [currentMetrics, setCurrentMetrics] = useState({
    cpu: 45,
    ram: 68,
    network: 320
  });

  // Generate historical data initially
  useEffect(() => {
    const initialData: DiagnosticPoint[] = [];
    const now = new Date();
    for (let i = 10; i >= 0; i--) {
      const pastTime = new Date(now.getTime() - i * 5000);
      const timeStr = pastTime.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' });
      initialData.push({
        time: timeStr,
        cpu: Math.floor(Math.random() * 25) + 30,
        ram: Math.floor(Math.random() * 10) + 60,
        network: Math.floor(Math.random() * 150) + 200,
      });
    }
    setData(initialData);
  }, []);

  // Update data in real-time every 3 seconds to simulate living metrics
  useEffect(() => {
    const interval = setInterval(() => {
      const newTime = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' });
      
      const nextCpu = Math.max(10, Math.min(99, Math.floor(currentMetrics.cpu + (Math.random() * 16 - 8))));
      const nextRam = Math.max(10, Math.min(99, Math.floor(currentMetrics.ram + (Math.random() * 6 - 3))));
      const nextNet = Math.max(100, Math.min(999, Math.floor(currentMetrics.network + (Math.random() * 80 - 40))));

      setCurrentMetrics({ cpu: nextCpu, ram: nextRam, network: nextNet });

      setData(prev => {
        const copy = [...prev];
        if (copy.length >= 12) {
          copy.shift();
        }
        copy.push({
          time: newTime,
          cpu: nextCpu,
          ram: nextRam,
          network: nextNet
        });
        return copy;
      });
    }, 3000);

    return () => clearInterval(interval);
  }, [currentMetrics]);

  return (
    <div className="glass-imperial p-6 rounded-2xl border border-[#22D3EE]/30 space-y-6 relative overflow-hidden">
      <div className="absolute inset-0 bg-noise opacity-5 pointer-events-none" />
      
      {/* Header and Filter Bar */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 relative z-10">
        <div>
          <h3 className="font-['Cinzel'] font-bold text-[#22D3EE] text-base flex items-center gap-2">
            <Activity className="w-4 h-4 text-[#22D3EE] animate-pulse" />
            <span>{lang === 'ar' ? 'تشخيص النظام الحي والشبكة' : 'Real-time System Diagnostics'}</span>
          </h3>
          <p className="text-[10px] text-gray-400 font-['Cairo'] mt-0.5">
            {lang === 'ar' ? 'مراقبة حية لاستهلاك المعالج والذاكرة والشبكة الكمية لمخدمات الإمبراطورية' : 'Live hardware telemetry across imperial virtual machine clusters'}
          </p>
        </div>

        {/* Selection buttons */}
        <div className="flex bg-black/50 p-1 rounded-xl border border-white/5 text-[10px] font-mono">
          {(['all', 'cpu', 'ram', 'network'] as const).map((m) => (
            <button
              key={m}
              onClick={() => { setActiveMetric(m); audioManager.playNavBeep(); }}
              className={`px-2.5 py-1.5 rounded-lg transition-all uppercase ${
                activeMetric === m ? 'bg-[#22D3EE] text-black font-bold' : 'text-gray-400 hover:text-white'
              }`}
            >
              {m}
            </button>
          ))}
        </div>
      </div>

      {/* Numerical display indicators */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 relative z-10">
        {[
          { id: 'cpu', name: 'VIRTUAL CPU LOAD', value: currentMetrics.cpu + '%', icon: <Cpu className="w-5 h-5 text-[#22D3EE] animate-pulse" />, color: '#22D3EE', colorClass: 'text-[#22D3EE]', bgClass: 'bg-[#22D3EE]/10', borderClass: 'border-[#22D3EE]/10' },
          { id: 'ram', name: 'EMPIRE COGNITIVE MEMORY', value: currentMetrics.ram + '%', icon: <Server className="w-5 h-5 text-purple-400" />, color: '#a855f7', colorClass: 'text-purple-400', bgClass: 'bg-purple-500/10', borderClass: 'border-purple-500/10' },
          { id: 'network', name: 'QUANTUM LINK BANDWIDTH', value: currentMetrics.network + ' Mbps', icon: <ArrowUpRight className="w-5 h-5 text-[#D4AF37]" />, color: '#D4AF37', colorClass: 'text-[#D4AF37]', bgClass: 'bg-[#D4AF37]/10', borderClass: 'border-[#D4AF37]/10' }
        ].map(metric => (
          <div 
            key={metric.id}
            className={`bg-black/40 p-4 rounded-xl border ${metric.borderClass} flex justify-between items-center relative overflow-hidden group cursor-pointer`}
            onMouseEnter={() => setHoveredMetric(metric.id)}
            onMouseLeave={() => setHoveredMetric(null)}
          >
            <div className="relative z-10">
              <span className="text-[9px] text-gray-400 font-mono">{metric.name}</span>
              <div className={`text-xl font-bold font-mono ${metric.colorClass}`}>{metric.value}</div>
            </div>
            <div className={`p-2 rounded ${metric.bgClass} relative z-10`}>
              {metric.icon}
            </div>

            {/* Holographic blueprint-style diagnostic overlay */}
            <AnimatePresence>
              {hoveredMetric === metric.id && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.18 }}
                  className="absolute inset-0 bg-[#020D1A]/95 border-2 p-3 flex flex-col justify-between z-20 overflow-hidden font-mono text-[10px]"
                  style={{ borderColor: `${metric.color}b3`, color: metric.color }}
                >
                  <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.05)_1px,transparent_1px)] bg-[size:10px_10px] pointer-events-none" />
                  <div className="absolute inset-x-0 h-[2px] animate-[scanline_2s_linear_infinite] pointer-events-none" style={{ backgroundColor: `${metric.color}40` }} />
                  
                  <div className="absolute top-0 left-0 w-2 h-2 border-t-2 border-l-2" style={{ borderColor: metric.color }} />
                  <div className="absolute top-0 right-0 w-2 h-2 border-t-2 border-r-2" style={{ borderColor: metric.color }} />
                  <div className="absolute bottom-0 left-0 w-2 h-2 border-b-2 border-l-2" style={{ borderColor: metric.color }} />
                  <div className="absolute bottom-0 right-0 w-2 h-2 border-b-2 border-r-2" style={{ borderColor: metric.color }} />

                  <div className="relative z-10 font-bold uppercase tracking-widest text-[8px] border-b pb-1 flex justify-between items-center" style={{ borderColor: `${metric.color}4d` }}>
                    <span className="truncate max-w-[75%]">{metric.id.toUpperCase()} DIAGNOSTIC</span>
                    <span className="text-emerald-500 animate-pulse flex-shrink-0 text-[7px]">● ONLINE</span>
                  </div>

                  <div className="grid grid-cols-2 gap-1.5 relative z-10 flex-1 my-1">
                    <div className="bg-black/75 p-1.5 border rounded flex flex-col justify-center" style={{ borderColor: `${metric.color}33` }}>
                      <span className="text-[6px] uppercase tracking-wider truncate leading-tight" style={{ color: `${metric.color}99` }}>CUR VAL</span>
                      <span className="text-[9px] font-bold text-gray-100 truncate leading-tight">{metric.value}</span>
                    </div>
                    <div className="bg-black/75 p-1.5 border rounded flex flex-col justify-center" style={{ borderColor: `${metric.color}33` }}>
                      <span className="text-[6px] uppercase tracking-wider truncate leading-tight" style={{ color: `${metric.color}99` }}>STATUS</span>
                      <span className="text-[9px] font-bold text-gray-100 truncate leading-tight">NOMINAL</span>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        ))}
      </div>

      {/* Telemetry charts */}
      <div className="h-64 w-full relative z-10">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
            <defs>
              <linearGradient id="diagCpuGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#22D3EE" stopOpacity={0.25}/>
                <stop offset="95%" stopColor="#22D3EE" stopOpacity={0}/>
              </linearGradient>
              <linearGradient id="diagRamGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#c084fc" stopOpacity={0.25}/>
                <stop offset="95%" stopColor="#c084fc" stopOpacity={0}/>
              </linearGradient>
              <linearGradient id="diagNetGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#D4AF37" stopOpacity={0.2}/>
                <stop offset="95%" stopColor="#D4AF37" stopOpacity={0}/>
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="#ffffff05" />
            <XAxis dataKey="time" stroke="#4b5563" fontSize={9} tickLine={false} />
            <YAxis stroke="#4b5563" fontSize={9} tickLine={false} />
            <Tooltip 
              contentStyle={{ backgroundColor: '#050A18', borderColor: '#22D3EE40', borderRadius: '12px', fontSize: '11px', color: '#fff' }}
            />
            
            {(activeMetric === 'all' || activeMetric === 'cpu') && (
              <Area 
                type="monotone" 
                dataKey="cpu" 
                stroke="#22D3EE" 
                strokeWidth={2} 
                fill="url(#diagCpuGrad)" 
                name="CPU Load %" 
              />
            )}
            
            {(activeMetric === 'all' || activeMetric === 'ram') && (
              <Area 
                type="monotone" 
                dataKey="ram" 
                stroke="#c084fc" 
                strokeWidth={2} 
                fill="url(#diagRamGrad)" 
                name="RAM Memory %" 
              />
            )}

            {(activeMetric === 'all' || activeMetric === 'network') && (
              <Area 
                type="monotone" 
                dataKey="network" 
                stroke="#D4AF37" 
                strokeWidth={2} 
                fill="url(#diagNetGrad)" 
                name="Quantum Net (Mbps)" 
              />
            )}
          </AreaChart>
        </ResponsiveContainer>
      </div>

      {/* Diagnostics footer with animated status bar */}
      <div className="flex justify-between items-center text-[10px] text-gray-500 font-mono pt-2 border-t border-white/5 relative z-10">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping" />
          <span className="text-emerald-400 font-bold uppercase">{lang === 'ar' ? 'كافة الأنظمة تعمل بكفاءة' : 'ALL CORE KERNELS STABLE'}</span>
        </div>
        <span>REFRESH RATE: 3.0s</span>
      </div>
    </div>
  );
};
