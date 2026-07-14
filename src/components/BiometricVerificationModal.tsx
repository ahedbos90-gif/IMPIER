import React, { useState, useEffect } from 'react';
import { ShieldAlert, Fingerprint, Lock, Eye, CheckCircle2, ShieldX } from 'lucide-react';
import { audioManager } from '../utils/audio';

interface BiometricVerificationModalProps {
  lang: 'ar' | 'en';
  onSuccess: () => void;
  onCancel: () => void;
}

export const BiometricVerificationModal: React.FC<BiometricVerificationModalProps> = ({
  lang,
  onSuccess,
  onCancel,
}) => {
  const [scanState, setScanState] = useState<'idle' | 'scanning' | 'passed' | 'failed'>('idle');
  const [progress, setProgress] = useState(0);
  const [scanType, setScanType] = useState<'finger' | 'retina'>('finger');

  useEffect(() => {
    // Play alert sound when biometric modal is presented
    audioManager.playActionPulse();
  }, []);

  useEffect(() => {
    let interval: any;
    if (scanState === 'scanning') {
      audioManager.playNavBeep();
      interval = setInterval(() => {
        setProgress(p => {
          if (p >= 100) {
            clearInterval(interval);
            // Simulate 95% pass rate
            const passed = Math.random() < 0.95;
            if (passed) {
              setScanState('passed');
              audioManager.playActionPulse();
              setTimeout(() => {
                onSuccess();
              }, 1200);
            } else {
              setScanState('failed');
              audioManager.playActionPulse();
              setTimeout(() => {
                setScanState('idle');
                setProgress(0);
              }, 2000);
            }
            return 100;
          }
          // Dynamic scanning steps
          return p + Math.floor(Math.random() * 15 + 8);
        });
      }, 250);
    }
    return () => clearInterval(interval);
  }, [scanState, onSuccess]);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md">
      {/* Glow Effects */}
      <div className="absolute w-[400px] h-[400px] bg-[#D4AF37]/5 blur-[100px] rounded-full pointer-events-none" />
      <div className="absolute w-[300px] h-[300px] bg-[#22D3EE]/5 blur-[80px] rounded-full pointer-events-none" />

      {/* Modal Container */}
      <div className="glass-imperial-gold max-w-md w-full p-6 rounded-2xl border border-[#D4AF37]/50 relative overflow-hidden space-y-6 text-center shadow-[0_0_50px_rgba(212,175,55,0.15)]">
        {/* Imperial Corner Accents */}
        <div className="absolute top-0 left-0 w-4 h-4 border-t-2 border-l-2 border-[#D4AF37]/80" />
        <div className="absolute top-0 right-0 w-4 h-4 border-t-2 border-r-2 border-[#D4AF37]/80" />
        <div className="absolute bottom-0 left-0 w-4 h-4 border-b-2 border-l-2 border-[#D4AF37]/80" />
        <div className="absolute bottom-0 right-0 w-4 h-4 border-b-2 border-r-2 border-[#D4AF37]/80" />

        {/* Header Title */}
        <div className="space-y-2">
          <div className="mx-auto w-12 h-12 bg-[#D4AF37]/10 rounded-full flex items-center justify-center border border-[#D4AF37]/30 text-[#D4AF37]">
            <Lock className="w-5 h-5 animate-pulse" />
          </div>
          <h2 className="text-xl font-bold text-white font-['Cinzel'] tracking-wide">
            {lang === 'ar' ? 'بوابة التحقق البيومتري الإمبراطوري' : 'Imperial Biometric Sentry'}
          </h2>
          <p className="text-[10px] text-[#22D3EE] font-mono uppercase tracking-widest">
            {lang === 'ar' ? 'رتبة تأمين الدرجة العليا مفعلة' : 'Class-1 Sovereign Security Directive'}
          </p>
        </div>

        {/* Warning Badge */}
        <div className="p-3 bg-rose-500/10 rounded-xl border border-rose-500/30 text-[11px] text-rose-300 font-['Cairo'] flex items-center gap-2 text-left justify-center">
          <ShieldAlert className="w-4 h-4 text-rose-400 flex-shrink-0" />
          <span>
            {lang === 'ar' 
              ? 'تنبيه: أنت تحاول الدخول إلى أرشيف عسكري حساس لشبكة الكيانات.' 
              : 'Warning: accessing a restricted imperial core vault. Identity mapping is mandatory.'}
          </span>
        </div>

        {/* Biometric Interactive Scanner target */}
        <div className="relative w-44 h-44 mx-auto rounded-full bg-black/60 border border-[#D4AF37]/30 flex items-center justify-center overflow-hidden">
          {/* Circular laser rings */}
          <div className="absolute inset-2 border border-[#22D3EE]/10 rounded-full animate-ping-slow" />
          <div className="absolute inset-6 border border-[#D4AF37]/10 rounded-full animate-spin-slow" />

          {scanState === 'idle' && (
            <button
              onClick={() => { setScanState('scanning'); audioManager.playActionPulse(); }}
              className="w-32 h-32 rounded-full bg-gradient-to-br from-[#D4AF37]/5 to-[#D4AF37]/15 border border-[#D4AF37]/40 flex flex-col items-center justify-center text-[#D4AF37] hover:scale-105 transition-all cursor-pointer group"
            >
              {scanType === 'finger' ? (
                <Fingerprint className="w-12 h-12 text-[#D4AF37] group-hover:animate-pulse" />
              ) : (
                <Eye className="w-12 h-12 text-[#22D3EE] group-hover:animate-pulse" />
              )}
              <span className="text-[10px] font-bold font-mono tracking-widest mt-2">
                {lang === 'ar' ? 'اضغط للبدء' : 'TAP TO SCAN'}
              </span>
            </button>
          )}

          {scanState === 'scanning' && (
            <div className="relative flex flex-col items-center justify-center">
              {/* Animated glowing scanning laser lines */}
              <div className="absolute inset-y-0 w-full h-0.5 bg-[#22D3EE] shadow-[0_0_12px_#22D3EE] animate-bounce pointer-events-none" />
              {scanType === 'finger' ? (
                <Fingerprint className="w-16 h-16 text-[#22D3EE] opacity-80" />
              ) : (
                <Eye className="w-16 h-16 text-[#22D3EE] opacity-80" />
              )}
              <span className="text-[11px] font-bold font-mono text-[#22D3EE] mt-3 tracking-widest">
                {progress}%
              </span>
            </div>
          )}

          {scanState === 'passed' && (
            <div className="flex flex-col items-center text-emerald-400">
              <CheckCircle2 className="w-16 h-16 text-emerald-400 animate-bounce" />
              <span className="text-[10px] font-bold font-mono tracking-widest mt-2 uppercase">
                {lang === 'ar' ? 'مكتمل ومقبول' : 'ACCESS GRANTED'}
              </span>
            </div>
          )}

          {scanState === 'failed' && (
            <div className="flex flex-col items-center text-rose-500">
              <ShieldX className="w-16 h-16 text-rose-500 animate-pulse" />
              <span className="text-[10px] font-bold font-mono tracking-widest mt-2 uppercase">
                {lang === 'ar' ? 'فشل التحقق' : 'MATCH FAILED'}
              </span>
            </div>
          )}
        </div>

        {/* Biometric Type Selector */}
        {scanState === 'idle' && (
          <div className="flex justify-center gap-4 text-xs">
            <button
              onClick={() => { setScanType('finger'); audioManager.playNavBeep(); }}
              className={`px-3 py-1.5 rounded-lg border transition-all cursor-pointer ${
                scanType === 'finger'
                  ? 'bg-[#D4AF37]/20 border-[#D4AF37] text-[#D4AF37] font-bold'
                  : 'bg-black/30 border-white/5 text-gray-400'
              }`}
            >
              {lang === 'ar' ? 'بصمة الإصبع' : 'Fingerprint'}
            </button>
            <button
              onClick={() => { setScanType('retina'); audioManager.playNavBeep(); }}
              className={`px-3 py-1.5 rounded-lg border transition-all cursor-pointer ${
                scanType === 'retina'
                  ? 'bg-[#22D3EE]/20 border-[#22D3EE] text-[#22D3EE] font-bold'
                  : 'bg-black/30 border-white/5 text-gray-400'
              }`}
            >
              {lang === 'ar' ? 'مسح الشبكية' : 'Retina Scan'}
            </button>
          </div>
        )}

        {/* Status Prompt Text */}
        <div className="text-xs text-gray-300 font-['Cairo'] min-h-[32px]">
          {scanState === 'idle' && (
            <span>{lang === 'ar' ? 'يرجى اختيار البصمة أو الشبكية للمطابقة' : 'Select verification sensor to initiate.'}</span>
          )}
          {scanState === 'scanning' && (
            <span className="animate-pulse">{lang === 'ar' ? 'جاري قراءة البيانات الحيوية ومطابقة الترددات...' : 'Matching neural and volumetric maps...'}</span>
          )}
          {scanState === 'passed' && (
            <span className="text-emerald-400 font-bold">{lang === 'ar' ? 'تم مطابقة البصمة بنجاح! يرجى الدخول' : 'Sovereign pattern recognized. Vault unlocked.'}</span>
          )}
          {scanState === 'failed' && (
            <span className="text-rose-400 font-bold">{lang === 'ar' ? 'فشل التحقق. لم يتم العثور على تطابق' : 'Unauthorized signature detected.'}</span>
          )}
        </div>

        {/* Cancel Button */}
        {scanState === 'idle' && (
          <button
            onClick={onCancel}
            className="w-full py-2.5 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 text-xs font-bold text-gray-400 hover:text-white transition-all cursor-pointer text-center"
          >
            {lang === 'ar' ? 'تراجع وإلغاء الدخول' : 'CANCEL ACCESS'}
          </button>
        )}
      </div>
    </div>
  );
};
