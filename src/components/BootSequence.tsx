import React, { useState, useEffect } from 'react';
import { Crown, Terminal, Shield, CheckCircle2 } from 'lucide-react';
import { audioManager } from '../utils/audio';

interface BootSequenceProps {
  onComplete: () => void;
  lang: 'ar' | 'en';
}

export const BootSequence: React.FC<BootSequenceProps> = ({ onComplete, lang }) => {
  const [currentLine, setCurrentLine] = useState(0);
  const [isFinished, setIsFinished] = useState(false);

  const bootLinesAr = [
    'بدء تشغيل النواة الإمبراطورية AL-MUIZZ OS v7.0...',
    'جاري فحص سلامة العقد الـ 77 والتشفير السيادي...',
    'تحميل قاعدة البيانات البيانية Neo4j ومستودع المتجهات ChromaDB...',
    'تهيئة محرك الصوت الهولوجرافي واتصال الشبكة الأمنية...',
    'اكتملت التشخيصات بنجاح. مرحباً بك يا سيادة الإمبراطور المعتصم بالله.',
  ];

  const bootLinesEn = [
    'Initializing Imperial OS AL-MUIZZ v7.0 core...',
    'Verifying 77 sovereign nodes & cryptographic channels...',
    'Mounting Neo4j graph database & ChromaDB vector store...',
    'Calibrating holographic audio engine & secure mesh...',
    'Diagnostics complete successfully. Welcome, Emperor Al-Muizz.',
  ];

  const lines = lang === 'ar' ? bootLinesAr : bootLinesEn;

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentLine((prev) => {
        if (prev < lines.length - 1) {
          audioManager.playNavBeep();
          return prev + 1;
        } else {
          clearInterval(timer);
          setIsFinished(true);
          audioManager.playNotificationChime();
          return prev;
        }
      });
    }, 700);

    return () => clearInterval(timer);
  }, [lines.length]);

  return (
    <div className="fixed inset-0 z-50 bg-[#000000] flex flex-col items-center justify-center p-6 text-gray-100 font-mono select-none">
      <div className="absolute inset-0 bg-cyber-grid opacity-30 pointer-events-none" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(212,175,55,0.15)_0%,transparent_70%)] pointer-events-none" />

      <div className="relative z-10 max-w-2xl w-full glass-imperial imperial-corners p-8 rounded-2xl border border-[#D4AF37]/50 shadow-[0_0_60px_rgba(212,175,55,0.25)] space-y-6">
        <div className="flex items-center justify-between border-b border-white/10 pb-4">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-[#D4AF37]/20 border border-[#D4AF37]/50 text-[#D4AF37] animate-pulse">
              <Crown className="w-6 h-6" />
            </div>
            <div>
              <h2 className="font-['Cinzel'] font-bold text-lg text-[#D4AF37] tracking-wider">
                AL-MUIZZ IMPERIAL OS
              </h2>
              <p className="text-[10px] text-gray-400">SECURE SOVEREIGN BOOT SEQUENCE</p>
            </div>
          </div>
          <span className="text-xs px-2.5 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-400">
            v7.0 EMPEROR EDITION
          </span>
        </div>

        <div className="space-y-3 min-h-[160px] flex flex-col justify-center">
          {lines.slice(0, currentLine + 1).map((line, idx) => (
            <div key={idx} className="flex items-start gap-3 text-xs md:text-sm animate-fade-in">
              <span className="text-[#D4AF37] font-bold">&gt;</span>
              <span className={idx === currentLine && !isFinished ? 'text-gray-100 animate-pulse' : 'text-gray-300'}>
                {line}
              </span>
              {idx < currentLine && <CheckCircle2 className="w-4 h-4 text-emerald-400 ml-auto flex-shrink-0" />}
            </div>
          ))}
        </div>

        <div className="pt-4 border-t border-white/10 flex items-center justify-between">
          <div className="flex items-center gap-2 text-xs text-gray-400">
            <Shield className="w-4 h-4 text-[#22D3EE]" />
            <span>ABSOLUTE UNBREAKABLE ETERNAL SECURITY</span>
          </div>

          <button
            onClick={onComplete}
            className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-[#D4AF37] to-[#F0C75E] text-[#050A18] font-['Cinzel'] font-bold text-xs tracking-wider shadow-lg hover:scale-105 transition-all"
          >
            {isFinished 
              ? (lang === 'ar' ? 'دخول العرش الإمبراطوري' : 'ENTER EMPIRE') 
              : (lang === 'ar' ? 'تخطي التسلسل' : 'SKIP BOOT')}
          </button>
        </div>
      </div>
    </div>
  );
};
