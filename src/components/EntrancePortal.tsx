import React, { useState } from 'react';
import { ModuleId, SovereignEntity } from '../types';
import { 
  Crown, Eye, Hand, Shield, CheckCircle2, Lock, Unlock, Sparkles, 
  Scan, Fingerprint, Activity, Radio, Key, Grid
} from 'lucide-react';
import { audioManager } from '../utils/audio';

interface EntrancePortalProps {
  onEnterNexus: () => void;
  entities: SovereignEntity[];
  lang: 'ar' | 'en';
}

export const EntrancePortal: React.FC<EntrancePortalProps> = ({ onEnterNexus, entities, lang }) => {
  const [retinaVerified, setRetinaVerified] = useState(false);
  const [palmVerified, setPalmVerified] = useState(false);
  const [verifyingRetina, setVerifyingRetina] = useState(false);
  const [verifyingPalm, setVerifyingPalm] = useState(false);
  const [retinaProgress, setRetinaProgress] = useState(0);
  const [palmProgress, setPalmProgress] = useState(0);
  
  // Gate Door sliding open animation triggers
  const [gateOpen, setGateOpen] = useState(false);
  const [bioToken, setBioToken] = useState<string | null>(null);

  // Cybernetic Control Pad state
  const [passcode, setPasscode] = useState('');
  const [passcodeVerified, setPasscodeVerified] = useState(false);

  const handleRetinaScan = () => {
    if (retinaVerified || verifyingRetina) return;
    setVerifyingRetina(true);
    setRetinaProgress(0);
    audioManager.playActionPulse();

    const interval = setInterval(() => {
      setRetinaProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setVerifyingRetina(false);
          setRetinaVerified(true);
          audioManager.playNotificationChime();
          return 100;
        }
        return prev + 12;
      });
    }, 100);
  };

  const handlePalmScan = () => {
    if (palmVerified || verifyingPalm) return;
    setVerifyingPalm(true);
    setPalmProgress(0);
    audioManager.playActionPulse();

    const interval = setInterval(() => {
      setPalmProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setVerifyingPalm(false);
          setPalmVerified(true);
          setBioToken('BIO-TOKEN-ALMUIZZ-EX-2026-SECURE');
          audioManager.playNotificationChime();
          return 100;
        }
        return prev + 15;
      });
    }, 90);
  };

  const handleControlPadClick = (val: string) => {
    audioManager.playNavBeep();
    if (passcode.length < 6) {
      const updated = passcode + val;
      setPasscode(updated);
      if (updated === '127777') {
        setPasscodeVerified(true);
        audioManager.playNotificationChime();
      }
    }
  };

  const handleClearPasscode = () => {
    audioManager.playNavBeep();
    setPasscode('');
    setPasscodeVerified(false);
  };

  const canEnter = retinaVerified && palmVerified && passcodeVerified;

  const handleOpenGate = () => {
    if (!canEnter) return;
    setGateOpen(true);
    audioManager.playActionPulse();
    setTimeout(() => {
      onEnterNexus();
    }, 1800);
  };

  return (
    <div className="relative min-h-[calc(100vh-120px)] flex flex-col items-center justify-center p-4 md:p-8 bg-gradient-to-b from-[#030611] via-[#050B1B] to-[#020409] overflow-hidden font-sans">
      
      {/* Background ambient lighting */}
      <div className="absolute inset-0 bg-arabesque opacity-10 pointer-events-none mix-blend-overlay z-0" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(212,175,55,0.08)_0%,transparent_70%)] pointer-events-none z-0" />
      <div className="absolute inset-0 opacity-15 bg-[linear-gradient(to_right,#22D3EE_1px,transparent_1px),linear-gradient(to_bottom,#22D3EE_1px,transparent_1px)] bg-[size:3rem_3rem] pointer-events-none z-0" />

      {/* TITLES WRAPPER WITH GLOWING GOLD CALLIGRAPHY */}
      <div className="text-center mb-6 z-20 space-y-1">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#D4AF37]/10 border border-[#D4AF37]/30 text-[#D4AF37] text-[10px] font-['Cinzel'] tracking-widest shadow-[0_0_20px_rgba(212,175,55,0.2)]">
          <Sparkles className="w-3.5 h-3.5 animate-spin" />
          <span>IMPERIAL BIOMETRIC CORE — SOVEREIGN INTERFACE</span>
        </div>
        
        {/* Glow Arabic Calligraphy Title "بوابة المعتصم بالله" */}
        <h1 className="text-4xl md:text-6xl font-extrabold text-[#D4AF37] tracking-wider text-glow-gold font-['Cairo'] pb-1">
          بوابة المعتصم بالله
        </h1>
        <h2 className="text-xs font-['Cinzel'] text-gray-400 tracking-widest font-bold uppercase">
          {lang === 'ar' ? 'البوابة الرقمية للإمبراطورية السامية' : 'Al-Muizz Supreme Imperial Gateway'}
        </h2>
      </div>

      {/* VISUAL TITANIUM SLIDING DOORS & CONTENT CONTAINER */}
      <div className="relative w-full max-w-5xl rounded-3xl overflow-hidden border-2 border-[#D4AF37]/50 shadow-[0_0_50px_rgba(212,175,55,0.15)] z-10 min-h-[500px] flex items-stretch">
        
        {/* TITANIUM LEFT DOOR PANEL */}
        <div 
          className="absolute inset-y-0 left-0 w-1/2 bg-gradient-to-r from-gray-900 via-gray-800 to-gray-950 border-r border-[#D4AF37]/30 transition-all duration-[1500ms] ease-in-out z-30 flex items-center justify-end"
          style={{ transform: gateOpen ? 'translateX(-100%)' : 'translateX(0)' }}
        >
          {/* Gold arabesque pattern panel on left gate */}
          <div className="absolute inset-0 bg-arabesque opacity-10 mix-blend-overlay" />
          <div className="mr-4 w-[2px] h-[70%] bg-gradient-to-b from-transparent via-[#D4AF37]/50 to-transparent shadow-[0_0_10px_#D4AF37]" />
        </div>

        {/* TITANIUM RIGHT DOOR PANEL */}
        <div 
          className="absolute inset-y-0 right-0 w-1/2 bg-gradient-to-l from-gray-900 via-gray-800 to-gray-950 border-l border-[#D4AF37]/30 transition-all duration-[1500ms] ease-in-out z-30 flex items-center justify-start"
          style={{ transform: gateOpen ? 'translateX(100%)' : 'translateX(0)' }}
        >
          {/* Gold arabesque pattern panel on right gate */}
          <div className="absolute inset-0 bg-arabesque opacity-10 mix-blend-overlay" />
          <div className="ml-4 w-[2px] h-[70%] bg-gradient-to-b from-transparent via-[#D4AF37]/50 to-transparent shadow-[0_0_10px_#D4AF37]" />
        </div>

        {/* DOOR CORE ENGRAVING BADGE (STAYS IN THE SEAM UNTIL GATES SEPARATE) */}
        {!gateOpen && (
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-40 bg-[#030611] p-4 rounded-full border-2 border-[#D4AF37] shadow-[0_0_30px_rgba(212,175,55,0.8)] flex items-center justify-center animate-pulse">
            <Crown className="w-10 h-10 text-[#D4AF37] filter drop-shadow-[0_0_10px_#D4AF37]" />
          </div>
        )}

        {/* GATE WORKSPACE (BEHIND AND SEEN THROUGH THE GATE GLASS) */}
        <div className="w-full bg-[#050A18]/90 p-6 md:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative z-10">
          
          {/* SCANNERS COLUMN (8 COLS) */}
          <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-6">
            
            {/* RETINA SCANNER */}
            <div className="glass-imperial p-6 rounded-2xl flex flex-col items-center text-center border border-[#22D3EE]/30 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-16 h-16 bg-[#22D3EE]/5 blur-lg rounded-full" />
              
              <div className={`relative w-24 h-24 rounded-full flex items-center justify-center mb-4 border-2 transition-all duration-300 ${
                retinaVerified 
                  ? 'border-emerald-400 bg-emerald-500/10 text-emerald-400 shadow-[0_0_20px_rgba(52,211,153,0.3)]' 
                  : 'border-[#22D3EE]/60 bg-black/60 text-[#22D3EE]'
              }`}>
                {verifyingRetina && (
                  <div className="absolute inset-x-2 h-[2px] bg-[#22D3EE] shadow-[0_0_12px_#22D3EE] animate-bounce top-1/2 -translate-y-1/2" />
                )}
                {retinaVerified ? <CheckCircle2 className="w-10 h-10" /> : <Eye className="w-10 h-10 animate-pulse" />}
              </div>

              <h3 className="text-sm font-bold text-white font-['Cairo']">
                {lang === 'ar' ? 'مسح قزحية العين الفولاذي' : 'Biometric Retinal Scan'}
              </h3>
              <p className="text-[10px] text-gray-400 my-2.5 font-['Cairo'] leading-relaxed min-h-[32px]">
                {retinaVerified 
                  ? (lang === 'ar' ? 'تم توثيق التوقيع البصري الإمبراطوري' : 'Retinal Signature Logged & Secure')
                  : verifyingRetina 
                  ? (lang === 'ar' ? `جاري مسح القزحية... ${retinaProgress}%` : `Matching retinal vasculature... ${retinaProgress}%`)
                  : (lang === 'ar' ? 'مطلوب للمصادقة على أوزان Ollama' : 'Required to authenticate local neural weights')}
              </p>

              <button
                onClick={handleRetinaScan}
                disabled={retinaVerified || verifyingRetina}
                className={`w-full py-2 rounded-xl font-bold text-[10px] tracking-widest transition-all cursor-pointer ${
                  retinaVerified 
                    ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-400/40 cursor-default'
                    : verifyingRetina
                    ? 'bg-[#22D3EE]/30 text-white animate-pulse'
                    : 'bg-[#22D3EE] text-[#050A18] hover:bg-cyan-400'
                }`}
              >
                {retinaVerified ? 'RETINA ALIGNED' : verifyingRetina ? 'SCANNING...' : 'START SCAN'}
              </button>
            </div>

            {/* PALM PRINT SCANNER */}
            <div className="glass-imperial p-6 rounded-2xl flex flex-col items-center text-center border border-[#D4AF37]/30 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-16 h-16 bg-[#D4AF37]/5 blur-lg rounded-full" />
              
              <div className={`relative w-24 h-24 rounded-full flex items-center justify-center mb-4 border-2 transition-all duration-300 ${
                palmVerified 
                  ? 'border-emerald-400 bg-emerald-500/10 text-emerald-400 shadow-[0_0_20px_rgba(52,211,153,0.3)]' 
                  : 'border-[#D4AF37]/60 bg-black/60 text-[#D4AF37]'
              }`}>
                {verifyingPalm && (
                  <div className="absolute inset-x-2 h-[2px] bg-[#D4AF37] shadow-[0_0_12px_#D4AF37] animate-bounce top-1/2 -translate-y-1/2" />
                )}
                {palmVerified ? <CheckCircle2 className="w-10 h-10" /> : <Fingerprint className="w-10 h-10 animate-pulse" />}
              </div>

              <h3 className="text-sm font-bold text-white font-['Cairo']">
                {lang === 'ar' ? 'بصمة الكف السيادية المعززة' : 'Sovereign Palm Scan'}
              </h3>
              <p className="text-[10px] text-gray-400 my-2.5 font-['Cairo'] leading-relaxed min-h-[32px]">
                {palmVerified 
                  ? (lang === 'ar' ? 'تم التحقق من تفاصيل الكف بنجاح' : 'Palm-print Verified & Locked')
                  : verifyingPalm 
                  ? (lang === 'ar' ? `جاري فحص الأوردة... ${palmProgress}%` : `Scanning sub-dermal veins... ${palmProgress}%`)
                  : (lang === 'ar' ? 'مطلوب للمصادقة على ميثاق الـ 77' : 'Required to align the 77 collective mind')}
              </p>

              <button
                onClick={handlePalmScan}
                disabled={palmVerified || verifyingPalm}
                className={`w-full py-2 rounded-xl font-bold text-[10px] tracking-widest transition-all cursor-pointer ${
                  palmVerified 
                    ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-400/40 cursor-default'
                    : verifyingPalm
                    ? 'bg-[#D4AF37]/30 text-white animate-pulse'
                    : 'bg-[#D4AF37] text-black hover:bg-[#F0C75E]'
                }`}
              >
                {palmVerified ? 'PALM SIGNED' : verifyingPalm ? 'SCANNING...' : 'START SCAN'}
              </button>
            </div>

          </div>

          {/* CYBERNETIC CONTROL PAD (4 COLS) */}
          <div className="lg:col-span-4 glass-imperial p-5 rounded-2xl border border-white/10 flex flex-col items-center">
            <div className="w-full flex items-center justify-between border-b border-white/5 pb-2 mb-3">
              <span className="text-[9px] font-mono text-[#D4AF37] tracking-widest uppercase flex items-center gap-1">
                <Key className="w-3 h-3 text-[#22D3EE]" /> Control Pad
              </span>
              <span className={`text-[8px] font-mono ${passcodeVerified ? 'text-emerald-400' : 'text-amber-400'}`}>
                {passcodeVerified ? 'CORRECT' : 'CODE: 127777'}
              </span>
            </div>

            {/* Display screen of control pad */}
            <div className="w-full bg-black/80 p-2.5 rounded-xl border border-white/5 mb-3 text-center min-h-[38px] flex items-center justify-center font-mono">
              <span className={`text-sm tracking-widest font-bold ${passcodeVerified ? 'text-emerald-400' : 'text-white'}`}>
                {passcode ? passcode.replace(/./g, '•') : 'ENTER ACCESS PIN'}
              </span>
            </div>

            {/* Numeric Keypad Grid */}
            <div className="grid grid-cols-3 gap-1.5 w-full">
              {['1', '2', '3', '4', '5', '6', '7', '8', '9', 'C', '0', '⌫'].map((val) => (
                <button
                  key={val}
                  onClick={() => {
                    if (val === 'C') handleClearPasscode();
                    else if (val === '⌫') {
                      audioManager.playNavBeep();
                      setPasscode(prev => prev.slice(0, -1));
                    } else {
                      handleControlPadClick(val);
                    }
                  }}
                  disabled={passcodeVerified && val !== 'C'}
                  className="py-2 bg-black/60 hover:bg-black/80 border border-white/5 hover:border-[#D4AF37]/50 rounded-xl text-xs font-mono font-bold text-gray-200 transition-colors cursor-pointer"
                >
                  {val}
                </button>
              ))}
            </div>
          </div>

        </div>

      </div>

      {/* FOOTER ACTION CONTROL */}
      <div className="mt-6 flex flex-col items-center z-10 w-full max-w-md space-y-3">
        <button
          onClick={handleOpenGate}
          disabled={!canEnter}
          className={`w-full py-4 rounded-2xl font-['Cinzel'] font-bold text-sm tracking-widest transition-all flex items-center justify-center gap-3 ${
            canEnter
              ? 'bg-gradient-to-r from-[#D4AF37] via-[#FFF3C4] to-[#D4AF37] text-[#050A18] shadow-[0_0_35px_rgba(212,175,55,0.6)] transform hover:scale-105 cursor-pointer animate-pulse'
              : 'bg-gray-800/80 text-gray-500 border border-gray-700 cursor-not-allowed'
          }`}
        >
          {canEnter ? <Unlock className="w-5 h-5" /> : <Lock className="w-5 h-5" />}
          <span>{lang === 'ar' ? 'افتح البوابة السيادية (ENTER NEXUS)' : 'OPEN SOVEREIGN NEXUS'}</span>
        </button>
        {!canEnter && (
          <p className="text-[10px] text-amber-400 font-['Cairo'] text-center">
            {lang === 'ar' 
              ? 'يرجى إكمال الفحص البيومتري وإدخال الرمز السري الصحيح (127777) لفتح البوابة.' 
              : 'Complete both biometric scans and enter the secret access PIN (127777) to open.'}
          </p>
        )}
      </div>

      {/* Authorized Entities Ticker */}
      <div className="mt-10 w-full max-w-5xl z-10">
        <div className="text-center text-[10px] font-['Cinzel'] text-[#D4AF37] mb-3 tracking-widest flex items-center justify-center gap-2">
          <Radio className="w-3.5 h-3.5 text-[#22D3EE] animate-pulse" />
          <span>{lang === 'ar' ? 'الكيانات الإمبراطورية المعتمدة (77 كياناً)' : 'AUTHORIZED SOVEREIGN ENTITIES (77 ACTIVE)'}</span>
        </div>
        <div className="flex items-center gap-4 overflow-x-auto pb-4 no-scrollbar">
          {entities.slice(0, 15).map((ent) => (
            <div key={ent.id} className="flex-shrink-0 glass-imperial px-4 py-2 rounded-xl border border-[#D4AF37]/20 flex items-center gap-3">
              <div className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
              <div>
                <div className="text-[11px] font-bold text-gray-200 font-['Cairo']">{lang === 'ar' ? ent.nameAr : ent.nameEn}</div>
                <div className="text-[9px] text-[#22D3EE] font-mono">{ent.domain}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
