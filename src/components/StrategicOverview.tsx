import React, { useState, useEffect } from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line, BarChart, Bar } from 'recharts';
import { Activity, TrendingUp, Users, Shield, Cpu, ExternalLink, X, Zap, CheckCircle2, Award } from 'lucide-react';
import { audioManager } from '../utils/audio';

import { NeuralAwarenessDashboard } from './NeuralAwarenessDashboard';

interface StrategicOverviewProps {
  lang: 'ar' | 'en';
}

const mockEngagementStats = [
  { name: 'Core Cyber', loyalty: 98, level: 90, queries: 2450 },
  { name: 'Military AI', loyalty: 94, level: 85, queries: 1890 },
  { name: 'Finance Node', loyalty: 91, level: 92, queries: 3200 },
  { name: 'Sovereign Hub', loyalty: 100, level: 95, queries: 1400 },
  { name: 'OSINT Intelligence', loyalty: 88, level: 79, queries: 2780 },
];

const mockGrowthData = [
  { name: 'Day 1', influence: 4000, power: 2400, sector: 'Core Nexus', entitiesCount: 42, stability: '99.4%' },
  { name: 'Day 2', influence: 3000, power: 1398, sector: 'Intelligence Grid', entitiesCount: 50, stability: '98.9%' },
  { name: 'Day 3', influence: 2000, power: 9800, sector: 'Defense Perimeter', entitiesCount: 65, stability: '99.9%' },
  { name: 'Day 4', influence: 2780, power: 3908, sector: 'Autonomous Agents', entitiesCount: 71, stability: '99.1%' },
  { name: 'Day 5', influence: 1890, power: 4800, sector: 'Neural Synthesizers', entitiesCount: 74, stability: '99.7%' },
  { name: 'Day 6', influence: 2390, power: 3800, sector: 'Quantum Vaults', entitiesCount: 77, stability: '100%' },
  { name: 'Day 7', influence: 3490, power: 4300, sector: 'Supreme Dominion', entitiesCount: 77, stability: '100%' },
];

export const StrategicOverview: React.FC<StrategicOverviewProps> = ({ lang }) => {
  const [selectedPoint, setSelectedPoint] = useState<typeof mockGrowthData[0] | null>(null);

  // High performance real-time dynamic Recharts dataset for System Awareness and Stability metrics
  const [telemetryData, setTelemetryData] = useState(() => [
    { hour: '02:00', stability: 99.4, threshold: 95.0, engagement: 82, awareness: 94.2 },
    { hour: '06:00', stability: 98.9, threshold: 95.0, engagement: 84, awareness: 95.8 },
    { hour: '10:00', stability: 99.9, threshold: 95.0, engagement: 88, awareness: 97.4 },
    { hour: '14:00', stability: 99.1, threshold: 95.0, engagement: 91, awareness: 96.1 },
    { hour: '18:00', stability: 99.7, threshold: 95.0, engagement: 89, awareness: 98.5 },
    { hour: '22:00', stability: 100.0, threshold: 95.0, engagement: 95, awareness: 99.2 },
  ]);

  // Dynamic real-time updates simulating constant satellite/OSINT telemetry sync
  useEffect(() => {
    const interval = setInterval(() => {
      setTelemetryData(prev => {
        const updated = [...prev];
        const lastIndex = updated.length - 1;
        
        // Random walk the latest point to show active processing ticks
        updated[lastIndex] = {
          ...updated[lastIndex],
          stability: Number((98.5 + Math.random() * 1.5).toFixed(1)),
          awareness: Number((96.8 + Math.random() * 2.8).toFixed(1)),
          engagement: Math.floor(92 + Math.random() * 7)
        };

        // Shift queue structure every few intervals to mimic streaming timelines
        if (Math.random() > 0.75) {
          updated.shift();
          const now = new Date();
          const hourStr = now.toLocaleTimeString('en-US', { hour12: false, hour: '2-digit', minute: '2-digit' });
          updated.push({
            hour: hourStr,
            stability: Number((98.0 + Math.random() * 2.0).toFixed(1)),
            threshold: 95.0,
            engagement: Math.floor(82 + Math.random() * 15),
            awareness: Number((94.5 + Math.random() * 5.0).toFixed(1))
          });
        }
        return updated;
      });
    }, 2800);

    return () => clearInterval(interval);
  }, []);

  const handlePointClick = (data: any) => {
    if (data && data.activePayload && data.activePayload.length > 0) {
      setSelectedPoint(data.activePayload[0].payload);
      audioManager.playActionPulse();
    }
  };

  return (
    <div className="max-w-7xl mx-auto p-4 md:p-8 space-y-8 animate-fade-in relative">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-[#D4AF37]/30 pb-6 relative">
        <div className="absolute top-0 right-0 w-32 h-32 bg-[#D4AF37]/10 blur-[50px] rounded-full pointer-events-none" />
        
        <div className="relative z-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#D4AF37]/10 border border-[#D4AF37]/30 text-[#D4AF37] text-xs font-['Cinzel'] mb-3">
            <TrendingUp className="w-3.5 h-3.5" />
            <span>{lang === 'ar' ? 'التحليل الاستراتيجي التفاعلي' : 'INTERACTIVE STRATEGIC OVERVIEW'}</span>
          </div>
          <h1 className="text-3xl md:text-5xl font-['Cinzel'] font-black text-transparent bg-clip-text bg-gradient-to-r from-[#D4AF37] via-[#FFD700] to-[#D4AF37] tracking-wider drop-shadow-lg mb-2">
            {lang === 'ar' ? 'لوحة النفوذ والتحكم' : 'Influence & Control Dashboard'}
          </h1>
          <p className="text-[#22D3EE] font-['Cairo'] text-sm md:text-base max-w-2xl leading-relaxed">
            {lang === 'ar' 
              ? 'انقر على نقاط البيانات البيانية أدناه لاستعراض التقارير القطاعية الحية والكيانات المرتبطة.' 
              : 'Click data points in the charts below to inspect live sectoral reports and associated entities.'}
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="glass-imperial imperial-corners p-6 rounded-2xl border border-[#D4AF37]/30 group relative overflow-hidden">
           <div className="absolute inset-0 bg-noise opacity-10 pointer-events-none"></div>
          <div className="flex items-center gap-3 mb-4 relative z-10">
            <div className="p-2 rounded bg-[#D4AF37]/20 text-[#D4AF37]">
              <Activity className="w-5 h-5" />
            </div>
            <h3 className="font-['Cinzel'] font-bold text-gray-100">
              {lang === 'ar' ? 'مؤشر القوة' : 'Power Index'}
            </h3>
          </div>
          <div className="text-3xl font-mono font-bold text-transparent bg-clip-text bg-gradient-to-r from-[#D4AF37] to-[#FFF] relative z-10">84,392</div>
          <div className="text-sm text-emerald-400 mt-1 relative z-10">+12.5% {lang === 'ar' ? 'هذا الأسبوع' : 'this week'}</div>
        </div>
        
        <div className="glass-imperial imperial-corners p-6 rounded-2xl border border-[#22D3EE]/30 group relative overflow-hidden">
          <div className="absolute inset-0 bg-noise opacity-10 pointer-events-none"></div>
          <div className="flex items-center gap-3 mb-4 relative z-10">
            <div className="p-2 rounded bg-[#22D3EE]/20 text-[#22D3EE]">
              <Users className="w-5 h-5" />
            </div>
            <h3 className="font-['Cinzel'] font-bold text-gray-100">
              {lang === 'ar' ? 'الكيانات النشطة' : 'Active Entities'}
            </h3>
          </div>
          <div className="text-3xl font-mono font-bold text-transparent bg-clip-text bg-gradient-to-r from-[#22D3EE] to-[#FFF] relative z-10">77</div>
          <div className="text-sm text-gray-400 mt-1 relative z-10">{lang === 'ar' ? 'حالة مستقرة' : 'Stable status'}</div>
        </div>
        
        <div className="glass-imperial imperial-corners p-6 rounded-2xl border border-purple-500/30 group relative overflow-hidden">
          <div className="absolute inset-0 bg-noise opacity-10 pointer-events-none"></div>
          <div className="flex items-center gap-3 mb-4 relative z-10">
            <div className="p-2 rounded bg-purple-500/20 text-purple-400">
              <TrendingUp className="w-5 h-5" />
            </div>
            <h3 className="font-['Cinzel'] font-bold text-gray-100">
              {lang === 'ar' ? 'توسع النطاق' : 'Domain Expansion'}
            </h3>
          </div>
          <div className="text-3xl font-mono font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-[#FFF] relative z-10">14.2M</div>
          <div className="text-sm text-emerald-400 mt-1 relative z-10">+8.4% {lang === 'ar' ? 'نمو عالمي' : 'global growth'}</div>
        </div>
      </div>

      <div className="glass-imperial-gold imperial-corners p-6 rounded-2xl border border-[#D4AF37]/20 relative overflow-hidden">
        <div className="absolute inset-0 bg-noise opacity-10 pointer-events-none"></div>
        <div className="flex items-center justify-between mb-6 relative z-10">
          <h3 className="font-['Cinzel'] font-bold text-[#D4AF37]">
            {lang === 'ar' ? 'مسار النفوذ والتحكم (انقر على أي نقطة للاستعراض)' : 'Influence & Power Trajectory (Click any point to inspect)'}
          </h3>
          <span className="text-xs font-mono text-cyan-400 bg-cyan-500/10 px-2.5 py-1 rounded-full border border-cyan-500/30">
            INTERACTIVE NODES
          </span>
        </div>
        
        <div className="h-80 w-full relative z-10 cursor-pointer">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={mockGrowthData} onClick={handlePointClick}>
              <defs>
                <linearGradient id="colorInfluence" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#D4AF37" stopOpacity={0.4}/>
                  <stop offset="95%" stopColor="#D4AF37" stopOpacity={0}/>
                </linearGradient>
                <linearGradient id="colorPower" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#22D3EE" stopOpacity={0.4}/>
                  <stop offset="95%" stopColor="#22D3EE" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#ffffff10" />
              <XAxis dataKey="name" stroke="#6b7280" fontSize={12} />
              <YAxis stroke="#6b7280" fontSize={12} />
              <Tooltip 
                contentStyle={{ backgroundColor: '#050A18', borderColor: '#D4AF3740', color: '#fff', borderRadius: '12px' }}
                itemStyle={{ color: '#D4AF37' }}
              />
              <Area type="monotone" dataKey="influence" stroke="#D4AF37" strokeWidth={2} fillOpacity={1} fill="url(#colorInfluence)" />
              <Area type="monotone" dataKey="power" stroke="#22D3EE" strokeWidth={2} fillOpacity={1} fill="url(#colorPower)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Neural Awareness Dashboard Submodule */}
      <NeuralAwarenessDashboard lang={lang} />

      {/* Real-Time Module: System Stability Trends & Entity Engagement */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        {/* Historical System Stability trends chart */}
        <div className="glass-imperial p-6 rounded-2xl border border-[#22D3EE]/30 relative overflow-hidden">
          <div className="absolute inset-0 bg-noise opacity-10 pointer-events-none" />
          <div className="flex justify-between items-center mb-6 relative z-10">
            <div>
              <h3 className="font-['Cinzel'] font-bold text-white flex items-center gap-2">
                <Shield className="w-4 h-4 text-[#22D3EE]" />
                <span>{lang === 'ar' ? 'مسار استقرار النظام التاريخي' : 'Historical System Stability Trends'}</span>
              </h3>
              <p className="text-[10px] text-gray-400 font-['Cairo'] mt-0.5">
                {lang === 'ar' ? 'مراقبة الـ 24 ساعة الماضية للاستقرار وتأثير التشويش' : '24-hour telemetry tracking showing active fluctuation margins'}
              </p>
            </div>
            <span className="text-[10px] font-mono text-emerald-400 bg-emerald-500/10 px-2.5 py-1 rounded-full border border-emerald-500/30">
              {lang === 'ar' ? 'مستقر 100٪' : 'STABLE 100%'}
            </span>
          </div>

          <div className="h-64 w-full relative z-10">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={telemetryData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#ffffff08" />
                <XAxis dataKey="hour" stroke="#6b7280" fontSize={11} tickLine={false} />
                <YAxis domain={[90, 101]} stroke="#6b7280" fontSize={11} tickLine={false} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#050A18', borderColor: '#22D3EE30', color: '#fff', borderRadius: '12px' }}
                  itemStyle={{ color: '#22D3EE' }}
                />
                <Line type="monotone" dataKey="stability" stroke="#22D3EE" strokeWidth={3} activeDot={{ r: 8 }} name="Stability Metric %" />
                <Line type="monotone" dataKey="awareness" stroke="#D4AF37" strokeWidth={2.5} name="System Awareness %" />
                <Line type="monotone" dataKey="threshold" stroke="#ef4444" strokeWidth={1} strokeDasharray="5 5" name="Safety Floor" />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Entity Engagement Statistics bar chart */}
        <div className="glass-imperial-gold p-6 rounded-2xl border border-[#D4AF37]/30 relative overflow-hidden">
          <div className="absolute inset-0 bg-noise opacity-10 pointer-events-none" />
          <div className="flex justify-between items-center mb-6 relative z-10">
            <div>
              <h3 className="font-['Cinzel'] font-bold text-[#D4AF37] flex items-center gap-2">
                <Award className="w-4 h-4 text-[#D4AF37]" />
                <span>{lang === 'ar' ? 'إحصاءات تفاعل الكيانات السيادية' : 'Sovereign Entity Engagement'}</span>
              </h3>
              <p className="text-[10px] text-gray-400 font-['Cairo'] mt-0.5">
                {lang === 'ar' ? 'مستويات الولاء والمشاركة السيادية للوعي الجماعي' : 'Dynamic engagement rating index of major neural blocks'}
              </p>
            </div>
            <span className="text-[10px] font-mono text-[#D4AF37] bg-[#D4AF37]/10 px-2.5 py-1 rounded-full border border-[#D4AF37]/30">
              {lang === 'ar' ? 'الولاء الإجمالي 96٪' : 'LOYALTY INDEX: 96.2%'}
            </span>
          </div>

          <div className="h-64 w-full relative z-10">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={mockEngagementStats}>
                <CartesianGrid strokeDasharray="3 3" stroke="#ffffff08" />
                <XAxis dataKey="name" stroke="#6b7280" fontSize={10} tickLine={false} />
                <YAxis stroke="#6b7280" fontSize={11} tickLine={false} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#050A18', borderColor: '#D4AF3730', color: '#fff', borderRadius: '12px' }}
                  itemStyle={{ color: '#D4AF37' }}
                />
                <Bar dataKey="loyalty" fill="#D4AF37" radius={[4, 4, 0, 0]} name="Loyalty %" />
                <Bar dataKey="level" fill="#c084fc" radius={[4, 4, 0, 0]} name="Cognition Index" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

      </div>

      {/* Slide-out detail panel for selected chart node */}
      {selectedPoint && (
        <div className="fixed inset-y-0 right-0 w-full max-w-md bg-[#050A18]/95 backdrop-blur-2xl border-l border-[#D4AF37]/50 shadow-[-20px_0_60px_rgba(0,0,0,0.8)] z-50 p-6 flex flex-col justify-between animate-fade-in">
          <div>
            <div className="flex items-center justify-between border-b border-white/10 pb-4 mb-6">
              <div className="flex items-center gap-2">
                <Zap className="w-5 h-5 text-[#D4AF37]" />
                <h3 className="font-['Cinzel'] font-bold text-lg text-gray-100">{selectedPoint.name} Sector Analysis</h3>
              </div>
              <button 
                onClick={() => setSelectedPoint(null)}
                className="p-1.5 rounded-lg text-gray-400 hover:text-white hover:bg-white/10 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-4">
              <div className="glass-imperial imperial-corners p-4 rounded-xl border border-white/10">
                <div className="text-xs font-mono text-gray-400 mb-1">SECTOR DESIGNATION</div>
                <div className="text-lg font-['Cinzel'] font-bold text-[#D4AF37]">{selectedPoint.sector}</div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="glass-imperial imperial-corners p-4 rounded-xl border border-white/10">
                  <div className="text-xs font-mono text-gray-400 mb-1">INFLUENCE RATING</div>
                  <div className="text-2xl font-mono font-bold text-gray-100">{selectedPoint.influence}</div>
                </div>
                <div className="glass-imperial imperial-corners p-4 rounded-xl border border-white/10">
                  <div className="text-xs font-mono text-gray-400 mb-1">POWER METRIC</div>
                  <div className="text-2xl font-mono font-bold text-[#22D3EE]">{selectedPoint.power}</div>
                </div>
              </div>

              <div className="glass-imperial imperial-corners p-4 rounded-xl border border-white/10 space-y-2">
                <div className="text-xs font-mono text-gray-400">CONNECTED ENTITIES & STABILITY</div>
                <div className="flex justify-between items-center text-sm">
                  <span className="text-gray-300">Active Node Count:</span>
                  <span className="font-mono text-[#D4AF37] font-bold">{selectedPoint.entitiesCount} Entities</span>
                </div>
                <div className="flex justify-between items-center text-sm">
                  <span className="text-gray-300">System Integrity:</span>
                  <span className="font-mono text-emerald-400 font-bold">{selectedPoint.stability}</span>
                </div>
              </div>
            </div>
          </div>

          <div className="pt-6 border-t border-white/10">
            <button
              onClick={() => setSelectedPoint(null)}
              className="w-full py-3 rounded-xl bg-gradient-to-r from-[#D4AF37] to-[#F0C75E] text-[#050A18] font-['Cinzel'] font-bold tracking-wider hover:opacity-90 transition-opacity shadow-lg shadow-[#D4AF37]/20 flex items-center justify-center gap-2"
            >
              <span>{lang === 'ar' ? 'إغلاق اللوحة التفاعلية' : 'Dismiss Panel'}</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
