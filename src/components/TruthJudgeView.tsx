import React, { useState } from 'react';
import { 
  Gavel, CheckCircle, Scale, FileText, Shield, UserCheck, Sparkles, 
  Eye, AlertTriangle, Play, HelpCircle, Activity, Radio, Archive
} from 'lucide-react';
import { audioManager } from '../utils/audio';

interface TruthJudgeProps {
  lang: 'ar' | 'en';
}

interface CaseFile {
  id: string;
  code: string;
  titleAr: string;
  titleEn: string;
  evidenceAr: string;
  evidenceEn: string;
  riskRating: number;
  status: 'pending' | 'verified' | 'refuted';
}

export const TruthJudgeView: React.FC<TruthJudgeProps> = ({ lang }) => {
  const [decisions, setDecisions] = useState([
    { id: 'DEC-001', type: 'Sovereign Resource Allocation', status: 'Approved', entity: 'Tripoli Commerce', date: '2026-07-11' },
    { id: 'DEC-002', type: 'Border Security Override', status: 'Executed', entity: 'Cyrenaica Defense', date: '2026-07-10' },
    { id: 'DEC-003', type: 'Quantum Encryption Key Rotation', status: 'Verified', entity: 'Sabratha Knowledge', date: '2026-07-09' },
  ]);

  const [newDecision, setNewDecision] = useState('');
  const [successMsg, setSuccessMsg] = useState<string | null>(null);

  // Holographic Case Files state
  const [caseFiles, setCaseFiles] = useState<CaseFile[]>([
    {
      id: 'CASE-701',
      code: 'X-HERMES-INTEGRITY',
      titleAr: 'نزاهة منافذ بروتوكول Hermes',
      titleEn: 'Hermes Protocol Ports Integrity',
      evidenceAr: 'تم مراجعة 42 منفذاً نشطاً وتأكيد سلامة خوارزميات التشفير بنسبة 100%. لا توجد أي تسريبات.',
      evidenceEn: 'All 42 active ports verified with 100% cryptographic strength. Zero leak vectors found.',
      riskRating: 12,
      status: 'verified'
    },
    {
      id: 'CASE-702',
      code: 'OASIS-OUTFLOW-AUDIT',
      titleAr: 'تدقيق تدفقات واحة أوجلة الرقمية',
      titleEn: 'Oasis Awjila Digital Flow Audit',
      evidenceAr: 'تذبذب طفيف في مستوى استهلاك الطاقة لوحدات الـ GPU المستضافة في مركز Fezzan.',
      evidenceEn: 'Minor fluctuations detected in GPU node power dissipation at the Fezzan hosting facility.',
      riskRating: 45,
      status: 'pending'
    },
    {
      id: 'CASE-703',
      code: 'SHERLOCK-COLLISION',
      titleAr: 'تصادم هويات Sherlock OSINT',
      titleEn: 'Sherlock OSINT Identity Collision',
      evidenceAr: 'تطابق مشبوه في أسماء حسابات مستهدفة عبر منصات متعددة بدون مصادقة.',
      evidenceEn: 'Suspicious handle collision found across multiple foreign forums without active verification signatures.',
      riskRating: 78,
      status: 'pending'
    }
  ]);

  const [selectedCaseId, setSelectedCaseId] = useState<string>('CASE-701');
  const [scalesAngle, setScalesAngle] = useState(0); // -20 to +20 degrees depending on loaded case or decisions
  const [evaluationProgress, setEvaluationProgress] = useState(0);
  const [isEvaluating, setIsEvaluating] = useState(false);

  const selectedCase = caseFiles.find(c => c.id === selectedCaseId) || caseFiles[0];

  const handleIssueDecision = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newDecision.trim()) return;
    
    // Play audio and shift scales
    audioManager.playActionPulse();
    setScalesAngle(15);
    
    const item = {
      id: `DEC-00${decisions.length + 1}`,
      type: newDecision,
      status: 'Approved by Emperor',
      entity: 'Al-Muizz Supreme',
      date: new Date().toISOString().split('T')[0],
    };
    
    setDecisions([item, ...decisions]);
    setNewDecision('');
    setSuccessMsg(lang === 'ar' ? 'تم إصدار القرار القضائي السيادي بنجاح' : 'Sovereign judicial decision successfully issued.');
    setTimeout(() => {
      setSuccessMsg(null);
      setScalesAngle(0);
    }, 3500);
  };

  const handleEvaluateCase = () => {
    if (isEvaluating) return;
    setIsEvaluating(true);
    setEvaluationProgress(10);
    audioManager.playActionPulse();

    // Trigger truth beams animation interval
    const interval = setInterval(() => {
      setEvaluationProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          setIsEvaluating(false);
          audioManager.playNotificationChime();
          
          // verified state change and balance the scale
          setCaseFiles(prevFiles => prevFiles.map(c => c.id === selectedCaseId ? { ...c, status: 'verified' } : c));
          setScalesAngle(-12);
          setTimeout(() => setScalesAngle(0), 2000);
          return 100;
        }
        return prev + 15;
      });
    }, 200);
  };

  return (
    <div className="min-h-[calc(100vh-120px)] p-4 md:p-8 bg-[#050A18] text-gray-100 space-y-6 relative overflow-hidden">
      {/* Background elements */}
      <div className="absolute inset-0 bg-arabesque opacity-10 pointer-events-none mix-blend-overlay z-0" />
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[#D4AF37]/5 blur-[120px] rounded-full pointer-events-none" />

      {/* HEADER banner */}
      <div className="glass-imperial p-6 rounded-2xl relative flex flex-col md:flex-row justify-between items-start md:items-center gap-4 border border-[#D4AF37]/30 z-10">
        <div className="absolute inset-0 bg-noise opacity-10 pointer-events-none"></div>
        <div className="relative z-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#D4AF37]/10 border border-[#D4AF37]/30 text-[#D4AF37] text-xs font-['Cinzel'] mb-1.5 tracking-widest">
            <Scale className="w-3.5 h-3.5" />
            <span>TRUTH JUDGE — IMPERIAL SUPREME CHAMBER</span>
          </div>
          <h1 className="text-2xl md:text-3xl font-['Cinzel'] font-bold gold-gradient-text">
            {lang === 'ar' ? 'قاضي الحقيقة والعدالة الإمبراطورية السامية' : 'Truth Judge Supreme Judiciary'}
          </h1>
          <p className="text-xs text-gray-400 font-['Cairo'] mt-1">
            {lang === 'ar' ? 'موازنة الأدلة الرقمية، تصفية المظالم واعتماد القوانين تحت رعاية المعتصم بالله' : 'Weigh digital evidence, adjudicate systemic conflicts, and issue unbreakable imperial decrees.'}
          </p>
        </div>
        
        <div className="flex gap-4 relative z-10">
          <div className="glass-imperial px-4 py-2 rounded-xl border border-white/5 text-center">
            <div className="text-[9px] text-gray-500 font-mono uppercase">VERDICTS LOGGED</div>
            <div className="text-base font-mono font-bold text-[#D4AF37] tracking-wider">1,452</div>
          </div>
          <div className="glass-imperial px-4 py-2 rounded-xl border border-white/5 text-center">
            <div className="text-[9px] text-gray-500 font-mono uppercase">INTEGRITY MATRIX</div>
            <div className="text-base font-mono font-bold text-emerald-400 tracking-wider">100% SECURE</div>
          </div>
        </div>
      </div>

      {successMsg && (
        <div className="glass-imperial p-4 rounded-xl border border-emerald-500/50 bg-emerald-500/10 text-emerald-300 text-xs font-['Cairo'] flex items-center gap-3 relative z-10 animate-fade-in">
          <CheckCircle className="w-5 h-5 text-emerald-400 flex-shrink-0" />
          <span>{successMsg}</span>
        </div>
      )}

      {/* TRIPLE PANEL COURTROOM INTERACTIVE LAYOUT */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 relative z-10 items-stretch">
        
        {/* PANEL 1: HOLOGRAPHIC CASE FILES LIST (3 COLS) */}
        <div className="lg:col-span-3 glass-imperial p-5 rounded-2xl border border-[#D4AF37]/20 flex flex-col gap-4">
          <div className="border-b border-white/5 pb-2">
            <span className="text-[10px] font-mono text-[#D4AF37] uppercase tracking-widest block">Active Court Files</span>
            <span className="text-[9px] text-gray-400 font-['Cairo']">انقر لمراجعة القضية وموازنتها</span>
          </div>

          <div className="space-y-2 max-h-[380px] overflow-y-auto pr-1">
            {caseFiles.map((item) => {
              const isSelected = selectedCaseId === item.id;
              return (
                <div
                  key={item.id}
                  onClick={() => { setSelectedCaseId(item.id); audioManager.playNavBeep(); }}
                  className={`p-3 rounded-xl border cursor-pointer transition-all space-y-1.5 ${
                    isSelected 
                      ? 'bg-[#D4AF37]/15 border-[#D4AF37]' 
                      : 'bg-black/30 border-white/5 hover:border-white/10'
                  }`}
                >
                  <div className="flex justify-between items-center">
                    <span className="text-[9px] font-mono text-[#22D3EE]">{item.code}</span>
                    <span className={`text-[8px] font-mono px-1 rounded uppercase ${
                      item.status === 'verified' ? 'bg-emerald-950 text-emerald-400 border border-emerald-500/30' : 'bg-amber-950 text-amber-400 border border-amber-500/30'
                    }`}>
                      {item.status}
                    </span>
                  </div>
                  
                  <div className="font-bold text-xs text-white font-['Cairo'] truncate">
                    {lang === 'ar' ? item.titleAr : item.titleEn}
                  </div>

                  <div className="flex justify-between text-[8px] text-gray-400 font-mono">
                    <span>RISK INDEX: {item.riskRating}/100</span>
                    <span>ID: {item.id}</span>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="mt-auto bg-[#D4AF37]/5 p-3 rounded-xl border border-[#D4AF37]/30 text-[9px] text-gray-400 font-['Cairo'] leading-relaxed">
            {lang === 'ar'
              ? 'تجمع البوابة الأدلة السيبرانية من 77 وحدة وتفرزها هنا تلقائياً لسرعة العدالة.'
              : 'The gateway monitors cybernetic assets and compiles potential anomalies automatically.'}
          </div>
        </div>

        {/* PANEL 2: THE GOLDEN SCALES & EVIDENCE WORKSPACE (5 COLS) */}
        <div className="lg:col-span-5 glass-imperial-gold p-6 rounded-2xl border border-[#D4AF37]/50 flex flex-col justify-between relative overflow-hidden min-h-[420px]">
          {/* Animated Cyan Truth Beam Scanline */}
          <div className="absolute inset-x-0 top-1/4 h-[2px] bg-[#22D3EE]/50 blur-sm animate-pulse-slow pointer-events-none z-10" />
          <div className="absolute inset-0 bg-cyber-grid opacity-10 pointer-events-none" />

          {/* Top visual labels */}
          <div className="flex justify-between items-center z-10 border-b border-white/10 pb-2">
            <span className="text-[10px] font-mono text-[#D4AF37] uppercase tracking-widest flex items-center gap-1.5">
              <Radio className="w-3.5 h-3.5 text-[#22D3EE] animate-pulse" />
              {lang === 'ar' ? 'ميزان العدل الهولوغرافي' : 'SOVEREIGN SCALE DIAGNOSTICS'}
            </span>
            <span className="text-[8px] font-mono bg-black/60 px-1.5 py-0.5 rounded text-[#22D3EE] border border-[#22D3EE]/30">
              TRUTH BEAM FLUX: ACTIVE
            </span>
          </div>

          {/* Visual representation of scales shifting with state angles */}
          <div className="py-8 flex flex-col items-center justify-center relative z-10">
            <div 
              className="relative w-48 h-28 flex flex-col items-center transition-all duration-1000"
              style={{ transform: `rotate(${scalesAngle}deg)` }}
            >
              {/* Scale Pivot head */}
              <div className="w-4 h-4 rounded-full bg-[#D4AF37] border-2 border-white shadow-[0_0_15px_rgba(212,175,55,1)]" />
              
              {/* Horizontal balance beam */}
              <div className="w-40 h-1.5 bg-[#D4AF37] mt-1 rounded-full relative shadow-[0_0_10px_rgba(212,175,55,0.6)]" />

              {/* Left scale pan */}
              <div className="absolute left-0 top-2.5 flex flex-col items-center">
                <div className="w-[1.5px] h-12 bg-gradient-to-b from-[#D4AF37] to-transparent" />
                <div className="w-10 h-2 bg-[#D4AF37]/50 border border-[#D4AF37] rounded-full shadow-lg" />
                <span className="text-[7px] font-mono text-[#D4AF37] mt-1">EVIDENCE</span>
              </div>

              {/* Right scale pan */}
              <div className="absolute right-0 top-2.5 flex flex-col items-center">
                <div className="w-[1.5px] h-12 bg-gradient-to-b from-[#D4AF37] to-transparent" />
                <div className="w-10 h-2 bg-[#D4AF37]/50 border border-[#D4AF37] rounded-full shadow-lg" />
                <span className="text-[7px] font-mono text-[#D4AF37] mt-1">Sovereign Law</span>
              </div>
            </div>

            {/* Scale balancing message */}
            <div className="text-center mt-6 text-[10px] font-mono text-[#D4AF37] uppercase tracking-wider animate-pulse">
              {scalesAngle === 0 ? 'Scales balanced • Ready for trial' : scalesAngle > 0 ? 'Sovereign Verdict Overweight' : 'Anomalous Evidence Weighing'}
            </div>
          </div>

          {/* Evidence Presentation terminal */}
          <div className="bg-black/80 p-4 rounded-xl border border-[#D4AF37]/40 font-mono text-[10px] space-y-2 z-10 mt-auto">
            <div className="flex justify-between border-b border-white/5 pb-1 text-white">
              <span className="font-bold flex items-center gap-1"><Sparkles className="w-3.5 h-3.5 text-[#22D3EE]" /> PROVED TRUTH SUMMARY</span>
              <span>CODE: {selectedCase.code}</span>
            </div>
            
            <p className="text-gray-300 font-['Cairo'] leading-relaxed">
              {lang === 'ar' ? selectedCase.evidenceAr : selectedCase.evidenceEn}
            </p>

            <div className="pt-2 flex justify-between items-center">
              <div className="flex items-center gap-2">
                <span className="text-gray-400">RISK INDEX:</span>
                <span className="text-red-400 font-bold">{selectedCase.riskRating}%</span>
              </div>
              <button
                onClick={handleEvaluateCase}
                disabled={isEvaluating}
                className="px-4 py-1 rounded bg-[#22D3EE] hover:bg-cyan-400 text-black font-bold font-['Cinzel'] tracking-wider text-[9px] transition-all cursor-pointer disabled:opacity-40"
              >
                {isEvaluating ? `SCANNING BEAM ${evaluationProgress}%` : 'TRIGGER CYAN TRUTH BEAM'}
              </button>
            </div>
          </div>
        </div>

        {/* PANEL 3: DECISION HISTORY & SOVEREIGN VERDICTS (4 COLS) */}
        <div className="lg:col-span-4 flex flex-col gap-6">
          
          {/* Issue Verdict Form */}
          <div className="glass-imperial p-5 rounded-2xl border border-[#D4AF37]/30 space-y-3">
            <h3 className="font-['Cinzel'] font-bold text-[#D4AF37] text-xs flex items-center gap-1.5 uppercase border-b border-white/5 pb-2">
              <Gavel className="w-4 h-4 text-[#D4AF37]" />
              <span>{lang === 'ar' ? 'أمر حكم سيادي جديد' : 'New Sovereign Decree'}</span>
            </h3>

            <form onSubmit={handleIssueDecision} className="space-y-3">
              <div>
                <label className="text-[9px] text-gray-400 font-['Cairo'] mb-1 block">
                  {lang === 'ar' ? 'بيان مرسوم المعتصم بالله:' : 'Imperial Statement / Decree payload:'}
                </label>
                <textarea
                  value={newDecision}
                  onChange={(e) => setNewDecision(e.target.value)}
                  placeholder={lang === 'ar' ? 'اكتب تفاصيل المرسوم القضائي لتعميمه على الـ 77 سيادياً...' : 'Type details of supreme verdict to align with the 77 Digital Sovereigns...'}
                  className="w-full h-24 bg-black/60 border border-white/10 rounded-xl p-2.5 text-xs text-gray-200 focus:outline-none focus:border-[#D4AF37] transition-colors"
                />
              </div>
              <button
                type="submit"
                className="w-full py-2 bg-gradient-to-r from-[#D4AF37] to-[#B38F27] text-black font-bold text-xs font-['Cinzel'] tracking-widest shadow-md hover:scale-[1.01] active:scale-[0.99] transition-all cursor-pointer"
              >
                {lang === 'ar' ? 'إصدار الحكم الإمبراطوري' : 'DECLARE SUPREME VERDICT'}
              </button>
            </form>
          </div>

          {/* Decisions history log */}
          <div className="glass-imperial p-5 rounded-2xl border border-[#D4AF37]/20 flex flex-col flex-1 space-y-3">
            <h3 className="font-['Cinzel'] font-bold text-[#D4AF37] text-xs uppercase border-b border-white/5 pb-2">
              {lang === 'ar' ? 'سجل القرارات الإمبراطورية' : 'Sovereign Verdicts Ledger'}
            </h3>

            <div className="space-y-2.5 max-h-[180px] overflow-y-auto pr-1">
              {decisions.map((d) => (
                <div key={d.id} className="p-3 rounded-xl bg-black/40 border border-white/5 flex items-center justify-between group hover:border-[#D4AF37]/50 transition-colors">
                  <div>
                    <div className="flex items-center gap-1.5">
                      <span className="font-mono text-[#D4AF37] text-[10px] font-bold">{d.id}</span>
                      <span className="px-1.5 py-0.2 rounded bg-emerald-950 text-emerald-400 border border-emerald-500/30 text-[8px] font-mono uppercase">{d.status}</span>
                    </div>
                    <div className="text-[11px] font-bold text-gray-200 font-['Cairo'] truncate max-w-[150px] mt-0.5 group-hover:text-[#22D3EE] transition-colors">
                      {d.type}
                    </div>
                  </div>
                  <FileText className="w-4 h-4 text-[#22D3EE]" />
                </div>
              ))}
            </div>
          </div>

        </div>

      </div>
    </div>
  );
};
