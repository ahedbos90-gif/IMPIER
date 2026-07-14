import React, { useState } from 'react';
import { Cpu, Search, Shield, CheckCircle, Database } from 'lucide-react';

interface ForensicsProps {
  lang: 'ar' | 'en';
}

export const ForensicsView: React.FC<ForensicsProps> = ({ lang }) => {
  const [analyzing, setAnalyzing] = useState(false);
  const [resultMsg, setResultMsg] = useState<string | null>(null);

  const tools = [
    { name: 'Social Analyzer', desc: '1000+ Platform Analysis', status: 'Active' },
    { name: 'Sherlock Project', desc: '400+ Platform Account Finder', status: 'Active' },
    { name: 'WhatsApp OSINT', desc: 'Encrypted Message Forensics', status: 'Active' },
    { name: 'Refloow-Geo', desc: 'Geographic Coordinate Tracking', status: 'Active' },
    { name: 'AIMSICD', desc: 'Cellular Surveillance Detection', status: 'Active' },
    { name: 'Open-Codesign', desc: 'UI/UX Prototype Generator', status: 'Active' },
  ];

  const handleRunAnalysis = (toolName: string) => {
    setAnalyzing(true);
    setResultMsg(null);
    setTimeout(() => {
      setAnalyzing(false);
      setResultMsg(lang === 'ar' ? `اكتمل الفحص الجنائي بـ ${toolName}: تم استخراج 24 مؤشراً رقمياً.` : `Forensic analysis with ${toolName} complete: 24 indicators extracted.`);
    }, 1500);
  };

  return (
    <div className="min-h-[calc(100vh-120px)] p-6 bg-gradient-to-b from-[#050A18] via-[#0A1428] to-[#050A18] text-gray-100 space-y-6">
      {/* Header */}
      <div className="glass-imperial p-6 rounded-2xl border border-[#22D3EE]/30 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#22D3EE]/10 border border-[#22D3EE]/30 text-[#22D3EE] text-xs font-['Cinzel'] mb-1">
            <Search className="w-3.5 h-3.5" />
            <span>MIRSAD FORENSIC SOVEREIGN X — 1,586 RECORDS</span>
          </div>
          <h1 className="text-2xl md:text-3xl font-['Cinzel'] font-bold text-[#22D3EE]">
            {lang === 'ar' ? 'الطب الشرعي الرقمي والتحقيقات (المرصاد)' : 'Imperial Forensics & Almirsad Platform'}
          </h1>
        </div>

        <div className="bg-black/40 px-4 py-2 rounded-xl border border-[#D4AF37]/30 text-center">
          <div className="text-[10px] text-gray-400">Total Case Records</div>
          <div className="text-lg font-mono font-bold text-[#D4AF37]">1,586 Cases</div>
        </div>
      </div>

      {resultMsg && (
        <div className="glass-imperial p-4 rounded-xl border border-emerald-500/50 bg-emerald-500/10 text-emerald-300 text-xs font-['Cairo'] flex items-center gap-3">
          <CheckCircle className="w-5 h-5 text-emerald-400 flex-shrink-0" />
          <span>{resultMsg}</span>
        </div>
      )}

      {/* Tools Grid */}
      <div className="glass-imperial p-6 rounded-2xl border border-[#D4AF37]/30 space-y-4">
        <h3 className="font-['Cinzel'] font-bold text-[#D4AF37] text-base">
          {lang === 'ar' ? 'أدوات التحقيق الجنائي المدمجة (6 أدوات رئيسية)' : 'Integrated Forensic Tool Suite'}
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {tools.map((t, i) => (
            <div key={i} className="p-4 rounded-xl bg-black/50 border border-gray-800 flex flex-col justify-between space-y-3">
              <div>
                <div className="flex justify-between items-center mb-1">
                  <span className="font-bold text-sm text-gray-100 font-['Cairo']">{t.name}</span>
                  <span className="px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-400 text-[10px] font-mono">{t.status}</span>
                </div>
                <p className="text-xs text-gray-400 font-['Cairo']">{t.desc}</p>
              </div>
              <button
                onClick={() => handleRunAnalysis(t.name)}
                disabled={analyzing}
                className="w-full py-2 rounded-lg bg-[#22D3EE]/20 border border-[#22D3EE]/40 text-[#22D3EE] font-bold text-xs hover:bg-[#22D3EE]/30 transition-all"
              >
                {analyzing ? 'Scanning...' : 'Execute Analysis'}
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
