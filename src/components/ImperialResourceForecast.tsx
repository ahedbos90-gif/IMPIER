import React, { useState, useMemo } from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend, LineChart, Line } from 'recharts';
import { TrendingUp, Zap, Coins, Brain, Sliders, RefreshCw } from 'lucide-react';
import { audioManager } from '../utils/audio';

interface ImperialResourceForecastProps {
  lang: 'ar' | 'en';
}

interface ForecastPoint {
  time: string;
  power: number; // MW
  treasury: number; // Millions Gold Dinars
  intelligence: number; // % Efficiency
}

export const ImperialResourceForecast: React.FC<ImperialResourceForecastProps> = ({ lang }) => {
  // Projection modulators
  const [growthIndex, setGrowthIndex] = useState<number>(1.2); // 0.5x to 2.0x
  const [gridEnergy, setGridEnergy] = useState<number>(100); // 50% to 200%
  const [osintFocus, setOsintFocus] = useState<number>(85); // 40% to 100%

  // Compute projected dataset based on the inputs
  const data = useMemo<ForecastPoint[]>(() => {
    const basePoints = [
      { nameAr: 'الربع ١', nameEn: 'Q1 Initial', pBase: 120, tBase: 12.5, iBase: 65 },
      { nameAr: 'الربع ٢', nameEn: 'Q2 Deploy', pBase: 155, tBase: 18.2, iBase: 70 },
      { nameAr: 'الربع ٣', nameEn: 'Q3 Annex', pBase: 210, tBase: 28.0, iBase: 78 },
      { nameAr: 'الربع ٤', nameEn: 'Q4 Core', pBase: 280, tBase: 42.5, iBase: 84 },
      { nameAr: 'السنة ٢', nameEn: 'Year 2', pBase: 380, tBase: 75.0, iBase: 90 },
      { nameAr: 'السنة ٣', nameEn: 'Year 3', pBase: 490, tBase: 130.0, iBase: 96 },
    ];

    return basePoints.map((pt) => {
      // Calculate dynamic projections based on user interactive factors
      const powerProj = Math.round(pt.pBase * (gridEnergy / 100));
      const treasuryProj = +(pt.tBase * growthIndex).toFixed(1);
      const intelProj = Math.min(100, Math.round(pt.iBase * (osintFocus / 85)));

      return {
        time: lang === 'ar' ? pt.nameAr : pt.nameEn,
        power: powerProj,
        treasury: treasuryProj,
        intelligence: intelProj,
      };
    });
  }, [lang, growthIndex, gridEnergy, osintFocus]);

  const handleReset = () => {
    setGrowthIndex(1.2);
    setGridEnergy(100);
    setOsintFocus(85);
    audioManager.playActionPulse();
  };

  return (
    <div className="glass-imperial p-6 rounded-2xl border border-[#D4AF37]/30 space-y-6 relative overflow-hidden">
      <div className="absolute top-0 right-0 w-32 h-32 bg-[#D4AF37]/5 blur-[60px] rounded-full pointer-events-none" />

      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-b border-white/10 pb-4">
        <div>
          <h3 className="font-['Cinzel'] font-bold text-[#D4AF37] text-lg flex items-center gap-2">
            <TrendingUp className="w-5 h-5 text-[#D4AF37] animate-pulse" />
            <span>{lang === 'ar' ? 'توقعات الموارد الإمبراطورية المستقبلية' : 'Imperial Resource Forecast'}</span>
          </h3>
          <p className="text-[11px] text-gray-400 font-['Cairo'] mt-1 leading-relaxed">
            {lang === 'ar' 
              ? 'مخطط بياني ذكي لمحاكاة استهلاك الطاقة ونمو الخزانة وكفاءة الاستخبارات عبر الزمن.' 
              : 'Quantum intelligence simulation projecting grid wattage, treasury wealth, and OSINT gathering speed over a 3-year horizon.'}
          </p>
        </div>

        <button
          onClick={handleReset}
          className="px-3.5 py-1.5 rounded-lg bg-black/40 border border-[#D4AF37]/30 text-[#D4AF37] text-xs font-mono flex items-center gap-1.5 hover:bg-[#D4AF37]/10 transition-colors cursor-pointer"
        >
          <RefreshCw className="w-3.5 h-3.5" />
          <span>{lang === 'ar' ? 'إعادة ضبط المحاكاة' : 'Reset Simulation'}</span>
        </button>
      </div>

      {/* Interactive Controls & Metrics Row */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        {/* Sliders Control Panel */}
        <div className="space-y-4 bg-black/40 p-4 rounded-xl border border-white/5 flex flex-col justify-between">
          <div className="flex items-center gap-1.5 text-xs font-mono font-bold text-gray-300 pb-1.5 border-b border-white/5">
            <Sliders className="w-3.5 h-3.5 text-[#D4AF37]" />
            <span>{lang === 'ar' ? 'محددات النمذجة الرياضية' : 'PROJECTION COEFFICIENTS'}</span>
          </div>

          {/* Slider 1: Treasury Growth */}
          <div className="space-y-1">
            <div className="flex justify-between text-[11px] font-mono text-gray-400">
              <span>{lang === 'ar' ? 'عامل النمو الاقتصادي:' : 'Growth Coefficient:'}</span>
              <span className="text-[#D4AF37] font-bold">{growthIndex}x</span>
            </div>
            <input
              type="range"
              min="0.5"
              max="2.5"
              step="0.1"
              value={growthIndex}
              onChange={(e) => {
                setGrowthIndex(parseFloat(e.target.value));
                audioManager.playNavBeep();
              }}
              className="w-full h-1 bg-gray-800 rounded-lg appearance-none cursor-pointer accent-[#D4AF37]"
            />
          </div>

          {/* Slider 2: Grid Energization */}
          <div className="space-y-1">
            <div className="flex justify-between text-[11px] font-mono text-gray-400">
              <span>{lang === 'ar' ? 'مستوى تغذية الشبكة:' : 'Grid Power Level:'}</span>
              <span className="text-[#22D3EE] font-bold">{gridEnergy}%</span>
            </div>
            <input
              type="range"
              min="50"
              max="200"
              step="5"
              value={gridEnergy}
              onChange={(e) => {
                setGridEnergy(parseInt(e.target.value));
                audioManager.playNavBeep();
              }}
              className="w-full h-1 bg-gray-800 rounded-lg appearance-none cursor-pointer accent-[#22D3EE]"
            />
          </div>

          {/* Slider 3: OSINT Focus */}
          <div className="space-y-1">
            <div className="flex justify-between text-[11px] font-mono text-gray-400">
              <span>{lang === 'ar' ? 'تركيز خوارزميات الاستخبارات:' : 'OSINT Deep Algorithmic Focus:'}</span>
              <span className="text-purple-400 font-bold">{osintFocus}%</span>
            </div>
            <input
              type="range"
              min="40"
              max="100"
              step="5"
              value={osintFocus}
              onChange={(e) => {
                setOsintFocus(parseInt(e.target.value));
                audioManager.playNavBeep();
              }}
              className="w-full h-1 bg-gray-800 rounded-lg appearance-none cursor-pointer accent-purple-500"
            />
          </div>
        </div>

        {/* Live Recharts Visualizer Area */}
        <div className="md:col-span-3 h-80 w-full relative">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={data} margin={{ top: 10, right: 10, left: -10, bottom: 0 }}>
              <defs>
                <linearGradient id="colorPower" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#22D3EE" stopOpacity={0.2}/>
                  <stop offset="95%" stopColor="#22D3EE" stopOpacity={0.0}/>
                </linearGradient>
                <linearGradient id="colorTreasury" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#D4AF37" stopOpacity={0.25}/>
                  <stop offset="95%" stopColor="#D4AF37" stopOpacity={0.0}/>
                </linearGradient>
                <linearGradient id="colorIntelligence" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#A855F7" stopOpacity={0.2}/>
                  <stop offset="95%" stopColor="#A855F7" stopOpacity={0.0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#ffffff0a" />
              <XAxis dataKey="time" stroke="#6b7280" fontSize={11} tickLine={false} />
              <YAxis yAxisId="left" stroke="#6b7280" fontSize={11} tickLine={false} />
              <YAxis yAxisId="right" orientation="right" stroke="#6b7280" fontSize={11} tickLine={false} />
              <Tooltip
                contentStyle={{
                  backgroundColor: '#050A18',
                  borderColor: 'rgba(212, 175, 55, 0.4)',
                  color: '#fff',
                  borderRadius: '12px',
                  fontFamily: 'monospace',
                  fontSize: '11px',
                  boxShadow: '0 10px 30px rgba(0,0,0,0.8)'
                }}
              />
              <Legend verticalAlign="top" height={36} iconSize={10} wrapperStyle={{ fontSize: '11px', fontFamily: 'monospace' }} />
              <Area
                yAxisId="left"
                type="monotone"
                dataKey="power"
                name={lang === 'ar' ? 'استهلاك الطاقة (ميغاواط)' : 'Power Wattage (MW)'}
                stroke="#22D3EE"
                strokeWidth={2}
                fillOpacity={1}
                fill="url(#colorPower)"
              />
              <Area
                yAxisId="left"
                type="monotone"
                dataKey="treasury"
                name={lang === 'ar' ? 'مخزون الذهب (مليون دينار)' : 'Treasury Reserve (M Gold Dinars)'}
                stroke="#D4AF37"
                strokeWidth={2.5}
                fillOpacity={1}
                fill="url(#colorTreasury)"
              />
              <Area
                yAxisId="right"
                type="monotone"
                dataKey="intelligence"
                name={lang === 'ar' ? 'كفاءة الاستخبارات (٪)' : 'OSINT Efficiency (%)'}
                stroke="#A855F7"
                strokeWidth={1.5}
                fillOpacity={1}
                fill="url(#colorIntelligence)"
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Grid of Key Outputs */}
      <div className="grid grid-cols-3 gap-3 pt-2">
        <div className="bg-black/40 border border-white/5 rounded-xl p-3 flex flex-col justify-center">
          <div className="flex items-center gap-1 text-[10px] text-[#22D3EE] font-mono">
            <Zap className="w-3.5 h-3.5 text-[#22D3EE]" />
            <span>{lang === 'ar' ? 'الاستهلاك الأقصى المقدر' : 'PROJECTED PEAK POWER'}</span>
          </div>
          <span className="text-lg md:text-xl font-bold text-white font-mono mt-1">
            {data[data.length - 1].power} <span className="text-xs text-gray-500">MW</span>
          </span>
        </div>

        <div className="bg-black/40 border border-white/5 rounded-xl p-3 flex flex-col justify-center">
          <div className="flex items-center gap-1 text-[10px] text-[#D4AF37] font-mono">
            <Coins className="w-3.5 h-3.5 text-[#D4AF37]" />
            <span>{lang === 'ar' ? 'رصيد الخزانة المتوقع' : 'PROJECTED TREASURY'}</span>
          </div>
          <span className="text-lg md:text-xl font-bold text-[#D4AF37] font-mono mt-1">
            {data[data.length - 1].treasury} <span className="text-xs text-gray-500">M Dinar</span>
          </span>
        </div>

        <div className="bg-black/40 border border-white/5 rounded-xl p-3 flex flex-col justify-center">
          <div className="flex items-center gap-1 text-[10px] text-purple-400 font-mono">
            <Brain className="w-3.5 h-3.5 text-purple-400" />
            <span>{lang === 'ar' ? 'كفاءة الاستطلاع المستهدفة' : 'TARGET GATHERING SPEED'}</span>
          </div>
          <span className="text-lg md:text-xl font-bold text-purple-300 font-mono mt-1">
            {data[data.length - 1].intelligence}%
          </span>
        </div>
      </div>
    </div>
  );
};
