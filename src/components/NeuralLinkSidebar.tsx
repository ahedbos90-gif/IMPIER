import React, { useState, useEffect } from 'react';
import { Network, Brain, Activity, Zap } from 'lucide-react';

interface NeuralLinkSidebarProps {
  lang: 'ar' | 'en';
}

export const NeuralLinkSidebar: React.FC<NeuralLinkSidebarProps> = ({ lang }) => {
  const [syncLevel, setSyncLevel] = useState(94.2);
  const [activeThreads, setActiveThreads] = useState(77);
  const [lambdaCoef, setLambdaCoef] = useState(8.42);
  const [wavePoints, setWavePoints] = useState<number[]>(Array(24).fill(40));

  useEffect(() => {
    const interval = setInterval(() => {
      // Fluctuate stats
      setSyncLevel(s => +(Math.max(90, Math.min(99.8, s + (Math.random() * 0.8 - 0.4)))).toFixed(1));
      setLambdaCoef(l => +(Math.max(7.9, Math.min(9.5, l + (Math.random() * 0.1 - 0.05)))).toFixed(2));
      setActiveThreads(t => t + (Math.random() > 0.85 ? (Math.random() > 0.5 ? 1 : -1) : 0));

      // Append new point to undulating wave and drop the oldest
      setWavePoints(prev => {
        const nextPoints = [...prev.slice(1)];
        // Generate random walk point within [10, 70]
        const lastPoint = prev[prev.length - 1];
        const walk = (Math.random() - 0.5) * 12;
        const newPoint = Math.max(10, Math.min(70, lastPoint + walk));
        nextPoints.push(newPoint);
        return nextPoints;
      });
    }, 400);

    return () => clearInterval(interval);
  }, []);

  // Generate SVG path for the undulating wave
  const svgPath = wavePoints
    .map((p, index) => {
      const x = (index / (wavePoints.length - 1)) * 200;
      return `${index === 0 ? 'M' : 'L'} ${x} ${p}`;
    })
    .join(' ');

  return (
    <div className="fixed bottom-4 left-4 z-40 hidden lg:block pointer-events-none">
      <div className="glass-imperial imperial-corners p-3.5 rounded-xl border border-[#D4AF37]/30 shadow-[0_8px_32px_rgba(0,0,0,0.8)] backdrop-blur-xl text-xs font-mono space-y-3 w-64 pointer-events-auto hover:border-[#D4AF37] transition-colors">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-white/10 pb-1.5">
          <div className="flex items-center gap-1.5 text-[#D4AF37]">
            <Brain className="w-3.5 h-3.5 animate-pulse text-[#D4AF37]" />
            <span className="font-bold tracking-wider">{lang === 'ar' ? 'رابط الوعي الجمعي' : 'NEURAL LINK STATUS'}</span>
          </div>
          <span className="text-[9px] text-[#22D3EE] bg-[#22D3EE]/10 px-1.5 py-0.5 rounded border border-[#22D3EE]/30 font-semibold uppercase animate-pulse">
            CONNECTED
          </span>
        </div>

        {/* Live undulating data graph */}
        <div className="space-y-1">
          <div className="flex justify-between items-center text-[10px] text-gray-400">
            <span>CONSCIOUSNESS WAVEFORM:</span>
            <span className="text-[#D4AF37] font-semibold">77-NODE MESH</span>
          </div>
          <div className="h-16 w-full bg-black/50 rounded border border-white/5 relative overflow-hidden flex items-end">
            <svg className="w-full h-full absolute inset-0" viewBox="0 0 200 80" preserveAspectRatio="none">
              {/* Glow filter */}
              <defs>
                <linearGradient id="neuralGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#D4AF37" stopOpacity="0.4" />
                  <stop offset="100%" stopColor="#22D3EE" stopOpacity="0.0" />
                </linearGradient>
              </defs>
              {/* Fill area */}
              <path
                d={`${svgPath} L 200 80 L 0 80 Z`}
                fill="url(#neuralGrad)"
                className="transition-all duration-300"
              />
              {/* Stroke line */}
              <path
                d={svgPath}
                fill="none"
                stroke="#D4AF37"
                strokeWidth="1.5"
                className="transition-all duration-300"
              />
            </svg>
            <div className="absolute top-1 right-2 text-[9px] text-[#22D3EE] opacity-75 font-bold">
              λ-FREQ: {lambdaCoef} Hz
            </div>
          </div>
        </div>

        {/* Telemetry info */}
        <div className="grid grid-cols-2 gap-2 text-gray-300 text-[11px] pt-1 border-t border-white/5">
          <div className="space-y-0.5 bg-black/30 p-1.5 rounded border border-white/5">
            <span className="text-gray-400 text-[9px]">SYNC LEVEL:</span>
            <div className="font-bold text-[#D4AF37] flex items-center gap-1">
              <Zap className="w-3 h-3 text-[#D4AF37]" />
              <span>{syncLevel}%</span>
            </div>
          </div>
          <div className="space-y-0.5 bg-black/30 p-1.5 rounded border border-[#22D3EE]/20">
            <span className="text-gray-400 text-[9px]">ACTIVE THREADS:</span>
            <div className="font-bold text-[#22D3EE] flex items-center gap-1">
              <Network className="w-3 h-3 text-[#22D3EE]" />
              <span>{activeThreads} / 77</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
