import React, { useEffect, useState } from 'react';
import { Play, CheckCircle2, ChevronRight, Loader2, Sparkles, AlertCircle } from 'lucide-react';
import { audioManager } from '../utils/audio';

export interface MacroStep {
  type: 'NAVIGATE' | 'QUERY' | 'ACTION';
  payload: string;
  label: string;
}

export interface Macro {
  id: string;
  name: string;
  steps: MacroStep[];
}

interface MacroPlaybackOverlayProps {
  macro: Macro;
  lang: 'ar' | 'en';
  onStepExecute: (step: MacroStep) => void;
  onComplete: () => void;
}

export const MacroPlaybackOverlay: React.FC<MacroPlaybackOverlayProps> = ({
  macro,
  lang,
  onStepExecute,
  onComplete,
}) => {
  const [currentStepIndex, setCurrentStepIndex] = useState(0);
  const [executedSteps, setExecutedSteps] = useState<string[]>([]);
  const [status, setStatus] = useState<'running' | 'completed'>('running');

  useEffect(() => {
    if (macro.steps.length === 0) {
      onComplete();
      return;
    }

    let isCancelled = false;
    audioManager.playActionPulse();

    const executeNextStep = async (index: number) => {
      if (isCancelled) return;

      if (index >= macro.steps.length) {
        setStatus('completed');
        audioManager.playActionPulse();
        setTimeout(() => {
          onComplete();
        }, 1500);
        return;
      }

      const step = macro.steps[index];
      // Execute the actual callback step (e.g. tab change or query simulation)
      onStepExecute(step);
      audioManager.playNavBeep();

      // Mark as executed
      setExecutedSteps(prev => [...prev, `${step.type}: ${step.label}`]);

      // Delay before next step
      setTimeout(() => {
        if (!isCancelled) {
          setCurrentStepIndex(index + 1);
          executeNextStep(index + 1);
        }
      }, 1600); // 1.6s interval so the user can witness the transition
    };

    executeNextStep(0);

    return () => {
      isCancelled = true;
    };
  }, [macro, onStepExecute, onComplete]);

  return (
    <div className="fixed bottom-6 right-6 z-50 max-w-sm w-full p-5 glass-imperial-gold rounded-2xl border border-[#D4AF37] shadow-[0_10px_40px_rgba(212,175,55,0.25)] space-y-4 animate-slide-up">
      {/* Corner Accents */}
      <div className="absolute top-0 left-0 w-3 h-3 border-t-2 border-l-2 border-[#D4AF37]" />
      <div className="absolute top-0 right-0 w-3 h-3 border-t-2 border-r-2 border-[#D4AF37]" />
      <div className="absolute bottom-0 left-0 w-3 h-3 border-b-2 border-l-2 border-[#D4AF37]" />
      <div className="absolute bottom-0 right-0 w-3 h-3 border-b-2 border-r-2 border-[#D4AF37]" />

      {/* Title */}
      <div className="flex items-center justify-between border-b border-white/10 pb-2">
        <div className="flex items-center gap-2">
          {status === 'running' ? (
            <Loader2 className="w-4 h-4 text-[#D4AF37] animate-spin" />
          ) : (
            <CheckCircle2 className="w-4 h-4 text-emerald-400 animate-bounce" />
          )}
          <span className="font-['Cinzel'] font-bold text-[#D4AF37] text-xs tracking-widest uppercase">
            {lang === 'ar' ? 'تشغيل الماكرو التلقائي' : 'Macro Playback Engine'}
          </span>
        </div>
        <span className="text-[9px] font-mono bg-[#D4AF37]/10 text-[#D4AF37] border border-[#D4AF37]/30 px-2 py-0.5 rounded-full uppercase">
          {status === 'running' ? (lang === 'ar' ? 'جاري التنفيذ' : 'Executing') : (lang === 'ar' ? 'مكتمل' : 'Done')}
        </span>
      </div>

      <div>
        <h4 className="text-sm font-bold text-white font-['Cairo']">{macro.name}</h4>
        <p className="text-[10px] text-gray-400 font-mono mt-0.5 uppercase tracking-wider">
          {lang === 'ar' ? `الخطوة ${Math.min(currentStepIndex + 1, macro.steps.length)} من ${macro.steps.length}` : `Step ${Math.min(currentStepIndex + 1, macro.steps.length)} of ${macro.steps.length}`}
        </p>
      </div>

      {/* Interactive steps stack */}
      <div className="space-y-1.5 max-h-32 overflow-y-auto pr-1 bg-black/40 p-2.5 rounded-xl border border-white/5 custom-scrollbar">
        {macro.steps.map((step, idx) => {
          const isExecuted = idx < currentStepIndex;
          const isCurrent = idx === currentStepIndex;

          return (
            <div
              key={idx}
              className={`flex items-center gap-2 text-[10px] font-mono transition-all p-1.5 rounded ${
                isCurrent 
                  ? 'bg-[#D4AF37]/10 text-white border border-[#D4AF37]/20' 
                  : isExecuted 
                    ? 'text-gray-500 line-through opacity-60' 
                    : 'text-gray-400'
              }`}
            >
              <div className="flex-shrink-0">
                {isExecuted ? (
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" />
                ) : isCurrent ? (
                  <Loader2 className="w-3.5 h-3.5 text-[#D4AF37] animate-spin" />
                ) : (
                  <ChevronRight className="w-3.5 h-3.5 text-gray-600" />
                )}
              </div>
              <div className="flex-1 truncate">
                <span className="text-[9px] text-[#22D3EE] font-bold mr-1 uppercase">[{step.type}]</span>
                <span>{step.label}</span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Cybernetic terminal telemetry */}
      <div className="text-[9px] text-gray-500 font-mono text-center">
        {status === 'running' 
          ? (lang === 'ar' ? 'لا تقم بإغلاق الواجهة أثناء المحاكاة...' : 'Quantum virtual driver routing systems...')
          : (lang === 'ar' ? 'تم إنهاء سلسلة الأوامر بنجاح' : 'Sovereign command queue complete.')}
      </div>
    </div>
  );
};
