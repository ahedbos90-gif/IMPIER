import React, { useState } from 'react';
import { Shield, AlertTriangle, CheckCircle, UserX, Gavel } from 'lucide-react';
import { TARGET_DOSSIERS } from '../data/imperialData';
import { TargetDossier } from '../types';

interface WantedViewProps {
  lang: 'ar' | 'en';
}

export const WantedView: React.FC<WantedViewProps> = ({ lang }) => {
  const [dossiers, setDossiers] = useState<TargetDossier[]>(TARGET_DOSSIERS);
  const [actionMsg, setActionMsg] = useState<string | null>(null);

  const handleCaptureAction = (name: string) => {
    setActionMsg(lang === 'ar' ? `تم إرسال فريق التدخل السيادي للقبض على الهدف: ${name}` : `Sovereign intervention team deployed for target: ${name}`);
    setTimeout(() => setActionMsg(null), 4000);
  };

  return (
    <div className="min-h-[calc(100vh-120px)] p-6 bg-gradient-to-b from-[#050A18] via-[#140505] to-[#050A18] text-gray-100 space-y-6">
      {/* Header */}
      <div className="glass-imperial p-6 rounded-2xl border border-[#F43F5E]/30 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#F43F5E]/10 border border-[#F43F5E]/30 text-[#F43F5E] text-xs font-['Cinzel'] mb-1">
            <UserX className="w-3.5 h-3.5" />
            <span>IMPERIAL WANTED DATABASE — 1,586 RECORDS</span>
          </div>
          <h1 className="text-2xl md:text-3xl font-['Cinzel'] font-bold text-[#F43F5E]">
            {lang === 'ar' ? 'قاعدة بيانات المطلوبين ومكافآت القبض' : 'Imperial Wanted Database & Bounties'}
          </h1>
        </div>

        <div className="bg-black/40 px-4 py-2 rounded-xl border border-[#F43F5E]/30 text-center">
          <div className="text-[10px] text-gray-400">Active High-Priority</div>
          <div className="text-lg font-mono font-bold text-[#F43F5E]">8 Targets Active</div>
        </div>
      </div>

      {actionMsg && (
        <div className="glass-imperial p-4 rounded-xl border border-emerald-500/50 bg-emerald-500/10 text-emerald-300 text-xs font-['Cairo'] flex items-center gap-3">
          <CheckCircle className="w-5 h-5 text-emerald-400 flex-shrink-0" />
          <span>{actionMsg}</span>
        </div>
      )}

      {/* Wanted Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {dossiers.map((t) => (
          <div key={t.id} className="glass-imperial p-6 rounded-2xl border border-red-500/30 flex flex-col justify-between space-y-4">
            <div className="flex justify-between items-start">
              <div>
                <span className="font-mono text-xs text-[#F43F5E] font-bold">{t.code}</span>
                <h3 className="text-xl font-bold text-gray-100 font-['Cairo'] mt-0.5">{lang === 'ar' ? t.nameAr : t.nameEn}</h3>
                <p className="text-xs text-gray-400 font-mono">Last Seen: {t.lastSeen}</p>
              </div>
              <div className="px-3 py-1 rounded-lg bg-red-500/20 text-red-400 text-xs font-mono border border-red-500/30">
                Risk: {t.riskRating}%
              </div>
            </div>

            <div className="space-y-1">
              <div className="text-xs text-gray-400">Charges:</div>
              <div className="flex flex-wrap gap-1.5">
                {t.charges.map((c, i) => (
                  <span key={i} className="px-2 py-0.5 rounded bg-red-500/10 text-red-400 text-[11px] font-mono border border-red-500/20">
                    {c}
                  </span>
                ))}
              </div>
            </div>

            <button
              onClick={() => handleCaptureAction(t.nameEn)}
              className="w-full py-2.5 rounded-xl bg-gradient-to-r from-red-600 to-rose-700 text-white font-bold text-xs font-['Cairo'] shadow-md hover:scale-[1.02] transition-transform flex items-center justify-center gap-2"
            >
              <Shield className="w-4 h-4" />
              <span>{lang === 'ar' ? 'إرسال فريق القبض السيادي' : 'Deploy Capture Team'}</span>
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};
