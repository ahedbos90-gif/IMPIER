import React, { useState, useEffect } from 'react';
import { Cpu, Wifi, Activity, ShieldCheck } from 'lucide-react';

interface LiveTelemetryProps {
  lang: 'ar' | 'en';
}

export const LiveTelemetry: React.FC<LiveTelemetryProps> = ({ lang }) => {
  const [cpuLoad, setCpuLoad] = useState(24.8);
  const [networkSpeed, setNetworkSpeed] = useState(1.42);
  const [coreTemp, setCoreTemp] = useState(38.2);
  const [packetsRouted, setPacketsRouted] = useState(942180);

  useEffect(() => {
    const interval = setInterval(() => {
      setCpuLoad((prev) => {
        const next = +(Math.max(12, Math.min(68, prev + (Math.random() * 6 - 3)))).toFixed(1);
        document.documentElement.style.setProperty('--system-load', (next / 100).toString());
        return next;
      });
      setNetworkSpeed((prev) => +(Math.max(0.8, Math.min(4.8, prev + (Math.random() * 0.4 - 0.2)))).toFixed(2));
      setCoreTemp((prev) => +(Math.max(35, Math.min(45, prev + (Math.random() * 0.4 - 0.2)))).toFixed(1));
      setPacketsRouted((prev) => prev + Math.floor(Math.random() * 128) + 12);
    }, 2500);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="fixed bottom-4 right-4 z-40 hidden lg:block pointer-events-none">
      <div className="glass-imperial imperial-corners p-3.5 rounded-xl border border-[#22D3EE]/30 shadow-[0_8px_32px_rgba(0,0,0,0.8)] backdrop-blur-xl text-xs font-mono space-y-2 w-64">
        <div className="flex items-center justify-between border-b border-white/10 pb-1.5">
          <div className="flex items-center gap-1.5 text-[#22D3EE]">
            <Activity className="w-3.5 h-3.5 animate-pulse" />
            <span className="font-bold tracking-wider">{lang === 'ar' ? 'القياس عن بعد للسيستم' : 'IMPERIAL TELEMETRY'}</span>
          </div>
          <span className="flex items-center gap-1 text-[10px] text-emerald-400 bg-emerald-500/10 px-1.5 py-0.5 rounded border border-emerald-500/30">
            <ShieldCheck className="w-3 h-3" /> SECURE
          </span>
        </div>

        <div className="space-y-1.5 text-gray-300">
          <div className="flex justify-between items-center">
            <span className="flex items-center gap-1 text-gray-400">
              <Cpu className="w-3 h-3 text-[#D4AF37]" /> CPU LOAD:
            </span>
            <span className="font-bold text-[#D4AF37]">{cpuLoad}%</span>
          </div>
          <div className="w-full bg-black/40 h-1.5 rounded-full overflow-hidden border border-white/5">
            <div 
              className="bg-gradient-to-r from-[#D4AF37] to-[#22D3EE] h-full transition-all duration-500" 
              style={{ width: `${cpuLoad}%` }}
            />
          </div>

          <div className="flex justify-between items-center pt-0.5">
            <span className="flex items-center gap-1 text-gray-400">
              <Wifi className="w-3 h-3 text-[#22D3EE]" /> NET TRAFFIC:
            </span>
            <span className="font-bold text-[#22D3EE]">{networkSpeed} GB/s</span>
          </div>

          <div className="flex justify-between items-center text-[11px] text-gray-400 pt-0.5 border-t border-white/5">
            <span>CORE TEMP:</span>
            <span className="text-gray-200">{coreTemp}°C</span>
          </div>

          <div className="flex justify-between items-center text-[11px] text-gray-400">
            <span>PACKETS:</span>
            <span className="text-gray-200">{packetsRouted.toLocaleString()}</span>
          </div>
        </div>
      </div>
    </div>
  );
};
