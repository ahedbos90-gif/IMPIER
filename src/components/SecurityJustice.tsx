import React, { useState } from 'react';
import { TargetDossier } from '../types';
import { Shield, Scale, AlertTriangle, CheckCircle, Gavel, UserX, Lock, Send, MapPin, Radio } from 'lucide-react';

interface SecurityJusticeProps {
  dossiers: TargetDossier[];
  lang: 'ar' | 'en';
}

export const SecurityJustice: React.FC<SecurityJusticeProps> = ({ dossiers, lang }) => {
  const [selectedTarget, setSelectedTarget] = useState<TargetDossier>(dossiers[0]);
  const [decreeStatus, setDecreeStatus] = useState<string | null>(null);

  const handleIssueWarrant = (targetName: string) => {
    setDecreeStatus(lang === 'ar' ? `تم إصدار مذكرة توقيف رسمية بحق الهدف: ${targetName}` : `Official arrest warrant issued for target: ${targetName}`);
    setTimeout(() => setDecreeStatus(null), 4000);
  };

  const handleFreezeAssets = (targetName: string) => {
    setDecreeStatus(lang === 'ar' ? `تم تجميد كافة الأصول المالية والأرصدة للهدف: ${targetName}` : `All financial assets and accounts frozen for target: ${targetName}`);
    setTimeout(() => setDecreeStatus(null), 4000);
  };

  return (
    <div className="min-h-[calc(100vh-120px)] p-6 bg-gradient-to-b from-[#050A18] via-[#0A1428] to-[#050A18] text-gray-100 space-y-6">
      {/* Header Banner */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center glass-imperial p-6 rounded-2xl border border-[#F43F5E]/30 gap-4">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#F43F5E]/10 border border-[#F43F5E]/30 text-[#F43F5E] text-xs font-['Cinzel'] mb-1">
            <Shield className="w-3.5 h-3.5" />
            <span>IMPERIAL SECURITY & JUSTICE MATRIX</span>
          </div>
          <h1 className="text-2xl md:text-3xl font-['Cinzel'] font-bold text-[#D4AF37]">
            {lang === 'ar' ? 'الأمن والعدل السيادي الموحد' : 'Security & Sovereign Justice'}
          </h1>
        </div>

        <div className="flex items-center gap-4 bg-black/40 px-4 py-2.5 rounded-xl border border-[#D4AF37]/20">
          <div className="w-3 h-3 rounded-full bg-emerald-400 animate-pulse" />
          <div>
            <div className="text-[10px] text-gray-400 font-['Cairo']">Shield Integrity / سلامة الدرع</div>
            <div className="text-sm font-bold font-mono text-emerald-400">98% SECURE (OPTIMAL)</div>
          </div>
        </div>
      </div>

      {decreeStatus && (
        <div className="glass-imperial p-4 rounded-xl border border-emerald-500/50 bg-emerald-500/10 text-emerald-300 text-xs font-['Cairo'] flex items-center gap-3 animate-fade-in">
          <CheckCircle className="w-5 h-5 text-emerald-400 flex-shrink-0" />
          <span>{decreeStatus}</span>
        </div>
      )}

      {/* Main Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        {/* Left Box: Border Surveillance & Map */}
        <div className="glass-imperial p-6 rounded-2xl border border-[#D4AF37]/30 flex flex-col justify-between">
          <div className="flex justify-between items-center mb-4">
            <h3 className="font-['Cinzel'] font-bold text-[#D4AF37] text-base flex items-center gap-2">
              <MapPin className="w-4 h-4 text-[#F43F5E]" />
              <span>{lang === 'ar' ? 'مراقبة الحدود الإقليمية' : 'Border Surveillance & Threat Map'}</span>
            </h3>
            <span className="text-xs text-emerald-400 font-mono bg-emerald-500/10 px-2.5 py-1 rounded-md border border-emerald-500/30 flex items-center gap-1.5">
              <Radio className="w-3 h-3 animate-pulse" /> LIVE FEED
            </span>
          </div>

          {/* Simulated Libyan Border Map View */}
          <div className="relative w-full h-64 bg-black/60 rounded-xl border border-[#22D3EE]/30 overflow-hidden flex items-center justify-center p-4">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(34,211,238,0.1)_0%,transparent_80%)]" />
            <div className="absolute inset-0 opacity-20 bg-[linear-gradient(to_right,#22D3EE_1px,transparent_1px),linear-gradient(to_bottom,#22D3EE_1px,transparent_1px)] bg-[size:2rem_2rem]" />
            
            <div className="text-center z-10 space-y-2">
              <div className="font-['Cinzel'] text-lg text-[#D4AF37] tracking-widest">LIBYAN SOVEREIGN PERIMETER</div>
              <div className="text-xs text-[#22D3EE] font-mono">Sectors: Tripoli (Secure), Benghazi (Optimal), Southern Border (Monitored)</div>
              <div className="flex justify-center gap-4 mt-4">
                <span className="px-3 py-1 rounded-lg bg-emerald-500/20 text-emerald-400 text-xs border border-emerald-500/30">Air Defense: ACTIVE</span>
                <span className="px-3 py-1 rounded-lg bg-amber-500/20 text-amber-400 text-xs border border-amber-500/30">Border Patrol: ALERT</span>
              </div>
            </div>
          </div>

          <div className="mt-4 space-y-2">
            <div className="text-xs font-bold text-gray-300 font-['Cairo']">{lang === 'ar' ? 'الأهداف المطلوب تعقبها:' : 'Active Target Dossiers:'}</div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
              {dossiers.map((t) => (
                <button
                  key={t.id}
                  onClick={() => setSelectedTarget(t)}
                  className={`p-2.5 rounded-xl text-left border transition-all text-xs ${
                    selectedTarget.id === t.id
                      ? 'bg-[#D4AF37]/20 border-[#D4AF37] text-[#D4AF37]'
                      : 'bg-black/40 border-gray-800 text-gray-300 hover:border-gray-600'
                  }`}
                >
                  <div className="font-bold font-mono">{t.code}</div>
                  <div className="truncate font-['Cairo']">{lang === 'ar' ? t.nameAr : t.nameEn}</div>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Right Box: Sovereign Court & Judicial Decree */}
        <div className="glass-imperial p-6 rounded-2xl border border-[#D4AF37]/30 flex flex-col justify-between space-y-4">
          <div className="flex justify-between items-center">
            <h3 className="font-['Cinzel'] font-bold text-[#D4AF37] text-base flex items-center gap-2">
              <Gavel className="w-4 h-4 text-[#D4AF37]" />
              <span>{lang === 'ar' ? 'المحكمة السيادية واللوائح القضائية' : 'Sovereign Court & Judicial Chamber'}</span>
            </h3>
            <span className="text-xs text-[#D4AF37] font-mono bg-[#D4AF37]/10 px-2.5 py-1 rounded-md border border-[#D4AF37]/30">
              CASE #{selectedTarget.code}-2026
            </span>
          </div>

          {/* Target Dossier Details */}
          <div className="bg-black/50 p-4 rounded-xl border border-gray-800 space-y-3">
            <div className="flex justify-between items-start">
              <div>
                <div className="text-lg font-bold text-gray-100 font-['Cairo']">{lang === 'ar' ? selectedTarget.nameAr : selectedTarget.nameEn}</div>
                <div className="text-xs text-gray-400 font-mono">Dossier Code: {selectedTarget.code} | Status: <span className="text-amber-400">{selectedTarget.status}</span></div>
              </div>
              <div className="text-right">
                <div className="text-xs text-gray-400 font-['Cairo']">مستوى الخطر</div>
                <div className="text-base font-bold font-mono text-[#F43F5E]">{selectedTarget.riskRating}% HIGH</div>
              </div>
            </div>

            <div className="space-y-1">
              <div className="text-xs text-gray-400 font-['Cairo']">التهم الموجهة / Charges:</div>
              <div className="flex flex-wrap gap-1.5">
                {selectedTarget.charges.map((c, i) => (
                  <span key={i} className="px-2 py-0.5 rounded bg-[#F43F5E]/10 border border-[#F43F5E]/30 text-[#F43F5E] text-[11px] font-mono">
                    {c}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Judicial Actions */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
            <button
              onClick={() => handleIssueWarrant(selectedTarget.nameEn)}
              className="py-3 px-4 rounded-xl bg-gradient-to-r from-[#D4AF37] to-[#B38F27] text-[#050A18] font-bold text-xs font-['Cairo'] shadow-md hover:scale-[1.02] transition-transform flex items-center justify-center gap-2"
            >
              <Gavel className="w-4 h-4" />
              <span>{lang === 'ar' ? 'إصدار مذكرة توقيف رسمية' : 'Issue Arrest Warrant'}</span>
            </button>
            <button
              onClick={() => handleFreezeAssets(selectedTarget.nameEn)}
              className="py-3 px-4 rounded-xl bg-gradient-to-r from-[#F43F5E] to-[#991B1B] text-white font-bold text-xs font-['Cairo'] shadow-md hover:scale-[1.02] transition-transform flex items-center justify-center gap-2"
            >
              <Lock className="w-4 h-4" />
              <span>{lang === 'ar' ? 'تجميد الأصول والأرصدة' : 'Freeze Assets & Accounts'}</span>
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};
