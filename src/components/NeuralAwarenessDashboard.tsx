import React, { useState, useEffect } from 'react';
import { ResponsiveContainer, ComposedChart, Area, Line, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend } from 'recharts';
import { Brain, Activity, Target } from 'lucide-react';
import { motion } from 'motion/react';

interface NeuralAwarenessDashboardProps {
  lang: 'ar' | 'en';
}

export const NeuralAwarenessDashboard: React.FC<NeuralAwarenessDashboardProps> = ({ lang }) => {
  const [data, setData] = useState<any[]>([]);

  useEffect(() => {
    // Generate initial data
    const initialData = Array.from({ length: 12 }).map((_, i) => ({
      time: `T-${12 - i}h`,
      stability: 95 + Math.random() * 4,
      engagement: 70 + Math.random() * 20,
      consciousness: 60 + (i * 2) + Math.random() * 5,
    }));
    setData(initialData);

    const interval = setInterval(() => {
      setData((prev) => {
        const newData = [...prev.slice(1)];
        const last = prev[prev.length - 1];
        newData.push({
          time: 'NOW',
          stability: Math.min(100, Math.max(90, last.stability + (Math.random() - 0.5) * 2)),
          engagement: Math.min(100, Math.max(60, last.engagement + (Math.random() - 0.5) * 5)),
          consciousness: Math.min(100, last.consciousness + Math.random() * 0.5),
        });
        // Update time labels
        return newData.map((d, i) => ({
          ...d,
          time: i === 11 ? 'NOW' : `T-${11 - i}m`,
        }));
      });
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="glass-imperial p-6 rounded-2xl border border-purple-500/30 relative overflow-hidden"
    >
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(168,85,247,0.1)_0%,transparent_70%)] pointer-events-none" />
      
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6 relative z-10 gap-4">
        <div>
          <h3 className="font-['Cinzel'] font-bold text-purple-400 flex items-center gap-2 text-xl">
            <Brain className="w-5 h-5 text-purple-400" />
            <span>{lang === 'ar' ? 'وحدة الوعي العصبي الاستباقي' : 'Neural Awareness Submodule'}</span>
          </h3>
          <p className="text-[11px] text-gray-400 font-['Cairo'] mt-1">
            {lang === 'ar' 
              ? 'مراقبة حية لاستقرار النظام (AL-MUIZZ)، تفاعل الـ 77 كياناً، والنمو الاستباقي للوعي' 
              : 'Live monitoring of AL-MUIZZ stability, 77-entity engagement, and predictive consciousness growth'}
          </p>
        </div>
        <div className="flex gap-3 text-[10px] font-mono">
          <div className="bg-black/50 border border-purple-500/30 px-3 py-1.5 rounded flex items-center gap-2">
            <Activity className="w-3 h-3 text-[#22D3EE]" />
            <span className="text-gray-300">STABILITY: <span className="text-[#22D3EE] font-bold">{data.length ? data[data.length-1].stability.toFixed(1) : 0}%</span></span>
          </div>
          <div className="bg-black/50 border border-purple-500/30 px-3 py-1.5 rounded flex items-center gap-2">
            <Target className="w-3 h-3 text-[#D4AF37]" />
            <span className="text-gray-300">CONSCIOUSNESS: <span className="text-[#D4AF37] font-bold">{data.length ? data[data.length-1].consciousness.toFixed(1) : 0}%</span></span>
          </div>
        </div>
      </div>

      <div className="h-80 w-full relative z-10">
        <ResponsiveContainer width="100%" height="100%">
          <ComposedChart data={data} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
            <defs>
              <linearGradient id="colorConsciousness" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#D4AF37" stopOpacity={0.3}/>
                <stop offset="95%" stopColor="#D4AF37" stopOpacity={0.0}/>
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="#ffffff0a" />
            <XAxis dataKey="time" stroke="#6b7280" fontSize={10} tickLine={false} />
            <YAxis stroke="#6b7280" fontSize={10} tickLine={false} domain={[0, 100]} />
            <Tooltip 
              contentStyle={{ 
                backgroundColor: '#050A18', 
                borderColor: 'rgba(168,85,247,0.4)', 
                color: '#fff', 
                borderRadius: '8px',
                fontFamily: 'monospace',
                fontSize: '11px'
              }}
            />
            <Legend wrapperStyle={{ fontSize: '11px', fontFamily: 'monospace' }} />
            
            <Area 
              type="monotone" 
              dataKey="consciousness" 
              name={lang === 'ar' ? 'النمو الاستباقي للوعي' : 'Predictive Consciousness Growth'} 
              stroke="#D4AF37" 
              fill="url(#colorConsciousness)" 
              strokeWidth={2}
            />
            <Bar 
              dataKey="engagement" 
              name={lang === 'ar' ? 'مستوى تفاعل الكيانات' : 'Entity Engagement Level'} 
              barSize={12} 
              fill="#a855f7" 
              radius={[4, 4, 0, 0]}
            />
            <Line 
              type="monotone" 
              dataKey="stability" 
              name={lang === 'ar' ? 'استقرار النظام الحي' : 'Real-time System Stability'} 
              stroke="#22D3EE" 
              strokeWidth={2.5} 
              dot={{ r: 3, fill: '#22D3EE' }}
              activeDot={{ r: 6 }}
            />
          </ComposedChart>
        </ResponsiveContainer>
      </div>
    </motion.div>
  );
};
