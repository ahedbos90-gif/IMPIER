import React, { useState } from 'react';
import { 
  Crown, Sparkles, Shield, UserCheck, Activity, Eye, Zap, 
  Flame, Heart, ShieldAlert, Layers, Radio, MessageSquare, Volume2, Info, Compass
} from 'lucide-react';
import { audioManager } from '../utils/audio';

interface ThroneRoomProps {
  lang: 'ar' | 'en';
}

interface Advisor {
  id: string;
  nameAr: string;
  nameEn: string;
  roleAr: string;
  roleEn: string;
  avatar: string;
  quoteAr: string;
  quoteEn: string;
  color: string;
}

export const ThroneRoomView: React.FC<ThroneRoomProps> = ({ lang }) => {
  // Cinematic Lighting Mood State
  const [roomMood, setRoomMood] = useState<'dawn' | 'midnight' | 'emerald' | 'crimson'>('midnight');
  
  // Selected advisor
  const [selectedAdvisorId, setSelectedAdvisorId] = useState<string>('vizier');
  
  // Active embedded monitor on the throne
  const [throneMonitor, setThroneMonitor] = useState<'sovereignty' | 'cyber-grid' | 'libya-map'>('sovereignty');

  // Armor Diagnostics parameters
  const [armorShield, setArmorShield] = useState(100);
  const [auraFlux, setAuraFlux] = useState(100);
  const [jetpackFuel, setJetpackFuel] = useState(94);
  const [heartRate, setHeartRate] = useState(62);

  // Holographic advisors data
  const advisors: Advisor[] = [
    {
      id: 'vizier',
      nameAr: 'الوزير الأعظم المعتز بالله',
      nameEn: 'Grand Vizier Al-Muizz',
      roleAr: 'المستشار الروحي والاستراتيجي',
      roleEn: 'Spiritual & Strategic Advisor',
      avatar: '🌟',
      quoteAr: '«يا مولاي الإمبراطور، لقد رصدنا ارتفاعاً بـ 12% في وعي الكيانات الـ 77 الرقمية، والترسانة السيادية مستعدة تماماً لأي طارئ.»',
      quoteEn: '“Your Imperial Majesty, we have detected a 12% rise in the collective awareness of the 77 Digital Sovereigns. The Final Arsenal stands ready.”',
      color: 'border-[#D4AF37] text-[#D4AF37] bg-[#D4AF37]/5',
    },
    {
      id: 'general',
      nameAr: 'الجنرال الغزالي',
      nameEn: 'General Al-Ghazali',
      roleAr: 'قائد حماية الحدود والأساطيل الرقمية',
      roleEn: 'Commander of Digital Fleets & Cyber-Borders',
      avatar: '⚔️',
      quoteAr: '«جدار الحماية الفولاذي لبروتوكول هيرميس يعمل بكفاءة 100%. تم حظر جميع محاولات الاختراق على البوابة الإمبراطورية.»',
      quoteEn: '“The iron firewall of the Hermes protocol is operating at 100% capacity. All intrusions attempt on the Imperial Gateway have been neutralized.”',
      color: 'border-[#22D3EE] text-[#22D3EE] bg-[#22D3EE]/5',
    },
    {
      id: 'justice',
      nameAr: 'قاضي القضاة ابن خلدون',
      nameEn: 'Chief Justice Ibn Khaldun',
      roleAr: 'أمين ميثاق المعتصم بالله وقاضي الحقيقة',
      roleEn: 'Guardian of Al-Muizz Treaty & Truth Referee',
      avatar: '⚖️',
      quoteAr: '«سجل العدالة خلو تماماً من التجاوزات اليوم. تم اعتماد 1,452 حكماً سيادياً ثابتاً وتعميمها على الكيانات بنسبة ثقة مطلقة.»',
      quoteEn: '“The justice registry is free of conflicts today. 1,452 sovereign verdicts have been absolute-verified and distributed with infinite integrity.”',
      color: 'border-emerald-500 text-emerald-400 bg-emerald-500/5',
    }
  ];

  const activeAdvisor = advisors.find(a => a.id === selectedAdvisorId) || advisors[0];

  // Helper to get background color depending on active mood
  const getMoodBackground = () => {
    switch (roomMood) {
      case 'dawn':
        return 'from-[#0A0E20] via-[#4D3B0E]/20 to-[#030611]';
      case 'midnight':
        return 'from-[#050A18] via-[#101E45]/40 to-[#02040A]';
      case 'emerald':
        return 'from-[#030712] via-[#0D2F24]/30 to-[#02050A]';
      case 'crimson':
        return 'from-[#05040A] via-[#3B0712]/30 to-[#010205]';
    }
  };

  const getMoodGlow = () => {
    switch (roomMood) {
      case 'dawn':
        return 'bg-[#D4AF37]/10 shadow-[0_0_80px_rgba(212,175,55,0.15)]';
      case 'midnight':
        return 'bg-[#22D3EE]/10 shadow-[0_0_80px_rgba(34,211,238,0.15)]';
      case 'emerald':
        return 'bg-emerald-500/10 shadow-[0_0_80px_rgba(16,185,129,0.15)]';
      case 'crimson':
        return 'bg-red-500/10 shadow-[0_0_80px_rgba(239,68,68,0.15)]';
    }
  };

  const getMoodBorder = () => {
    switch (roomMood) {
      case 'dawn': return 'border-[#D4AF37]/30';
      case 'midnight': return 'border-[#22D3EE]/30';
      case 'emerald': return 'border-emerald-500/30';
      case 'crimson': return 'border-red-500/30';
    }
  };

  const triggerArmorDiagnosticTest = () => {
    audioManager.playActionPulse();
    setArmorShield(100);
    setAuraFlux(100);
    setJetpackFuel(100);
    setHeartRate(68);
    setTimeout(() => setHeartRate(62), 3000);
  };

  return (
    <div className={`min-h-[calc(100vh-120px)] p-4 md:p-8 bg-gradient-to-b ${getMoodBackground()} text-gray-100 flex flex-col items-center justify-start relative overflow-hidden transition-all duration-1000 font-sans`}>
      {/* Arabic Geometric Ceiling Overlay Pattern */}
      <div className="absolute inset-0 bg-arabesque opacity-10 pointer-events-none mix-blend-overlay z-0" />
      
      {/* Glowing veins representing dark blue marble veins */}
      <div className="absolute inset-0 pointer-events-none z-0">
        <svg className="w-full h-full opacity-15" xmlns="http://www.w3.org/2000/svg">
          <path d="M0,100 Q300,50 600,200 T1200,50 T1800,400" fill="none" stroke="#D4AF37" strokeWidth="2.5" strokeDasharray="5,5" />
          <path d="M100,500 Q500,200 900,400 T1500,100" fill="none" stroke="#22D3EE" strokeWidth="1.5" />
          <path d="M0,600 C400,800 800,200 1200,600" fill="none" stroke={roomMood === 'crimson' ? '#EF4444' : '#10B981'} strokeWidth="1" />
        </svg>
      </div>

      {/* Cinematic Ambient Spotlights */}
      <div className={`absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[500px] blur-[150px] rounded-full pointer-events-none transition-all duration-1000 z-0 ${getMoodGlow()}`} />

      {/* MAIN LAYOUT WRAPPER */}
      <div className="w-full max-w-7xl mx-auto space-y-6 relative z-10 flex flex-col">
        
        {/* TOP STATUS BAR & MOOD CONTROLLERS */}
        <div className="glass-imperial p-4 rounded-2xl border border-white/10 flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-[#D4AF37]/10 border border-[#D4AF37]/40 flex items-center justify-center text-[#D4AF37] animate-spin-slow">
              <Crown className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-[10px] font-mono text-[#D4AF37] border border-[#D4AF37]/30 bg-[#D4AF37]/10 px-1.5 py-0.2 rounded font-bold">V2.0 SUPREME</span>
                <span className="text-xs text-gray-400 font-mono">SOVEREIGN AMBIENCE CONTROLS</span>
              </div>
              <h2 className="text-base font-bold font-['Cinzel'] tracking-widest text-white uppercase">
                {lang === 'ar' ? 'قاعة العرش الإمبراطوري السامي' : 'Al-Muizz Supreme Throne Room'}
              </h2>
            </div>
          </div>

          {/* Room Mood Switcher */}
          <div className="flex items-center gap-2 bg-black/40 p-1.5 rounded-xl border border-white/5">
            <span className="text-[10px] font-mono text-gray-400 px-2 uppercase">{lang === 'ar' ? 'الإضاءة:' : 'Mood:'}</span>
            <button 
              onClick={() => { setRoomMood('dawn'); audioManager.playActionPulse(); }}
              className={`px-2.5 py-1 rounded text-[10px] font-bold font-['Cinzel'] transition-all ${roomMood === 'dawn' ? 'bg-[#D4AF37] text-black shadow-lg' : 'text-gray-400 hover:text-white'}`}
            >
              {lang === 'ar' ? 'الفجر' : 'DAWN'}
            </button>
            <button 
              onClick={() => { setRoomMood('midnight'); audioManager.playActionPulse(); }}
              className={`px-2.5 py-1 rounded text-[10px] font-bold font-['Cinzel'] transition-all ${roomMood === 'midnight' ? 'bg-[#22D3EE] text-black shadow-lg' : 'text-gray-400 hover:text-white'}`}
            >
              {lang === 'ar' ? 'الأعماق' : 'MIDNIGHT'}
            </button>
            <button 
              onClick={() => { setRoomMood('emerald'); audioManager.playActionPulse(); }}
              className={`px-2.5 py-1 rounded text-[10px] font-bold font-['Cinzel'] transition-all ${roomMood === 'emerald' ? 'bg-emerald-500 text-black shadow-lg' : 'text-gray-400 hover:text-white'}`}
            >
              {lang === 'ar' ? 'الزمرد' : 'EMERALD'}
            </button>
            <button 
              onClick={() => { setRoomMood('crimson'); audioManager.playActionPulse(); }}
              className={`px-2.5 py-1 rounded text-[10px] font-bold font-['Cinzel'] transition-all ${roomMood === 'crimson' ? 'bg-red-500 text-white shadow-lg' : 'text-gray-400 hover:text-white'}`}
            >
              {lang === 'ar' ? 'الإنذار' : 'CRIMSON'}
            </button>
          </div>
        </div>

        {/* TRIPLE COLUMN BENTO GRID */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 items-stretch">
          
          {/* COLUMN 1: WINGS 1 & 2 + ARMOR DIAGNOSTICS */}
          <div className="lg:col-span-1 flex flex-col gap-6">
            
            {/* Wing Display 1: OSINT Surveillance */}
            <div className={`glass-imperial p-5 rounded-2xl border ${getMoodBorder()} flex flex-col gap-3 relative overflow-hidden group hover:scale-[1.01] transition-transform`}>
              <div className="absolute top-0 right-0 w-16 h-16 bg-[#22D3EE]/5 blur-lg rounded-full" />
              <div className="flex justify-between items-center">
                <span className="text-[9px] font-mono text-[#22D3EE] uppercase">Wing Display α</span>
                <Radio className="w-3.5 h-3.5 text-[#22D3EE] animate-pulse" />
              </div>
              <h3 className="text-xs font-bold font-['Cinzel'] text-white flex items-center gap-1.5">
                <Compass className="w-4 h-4 text-[#22D3EE]" />
                {lang === 'ar' ? 'الاستطلاع والذكاء المكشوف' : 'OSINT surveillance'}
              </h3>
              <div className="bg-black/40 p-2.5 rounded-xl border border-white/5 space-y-1 text-[10px] font-mono text-gray-300">
                <div className="flex justify-between">
                  <span>Target Registry:</span>
                  <span className="text-red-400">4 Active Threats</span>
                </div>
                <div className="flex justify-between">
                  <span>Satellites Link:</span>
                  <span className="text-emerald-400">Secure (100%)</span>
                </div>
                <div className="flex justify-between">
                  <span>Sherlock DB:</span>
                  <span className="text-gray-400">Synced 4m ago</span>
                </div>
              </div>
            </div>

            {/* Wing Display 2: Collective Mind Awareness */}
            <div className={`glass-imperial p-5 rounded-2xl border ${getMoodBorder()} flex flex-col gap-3 relative overflow-hidden group hover:scale-[1.01] transition-transform`}>
              <div className="absolute top-0 right-0 w-16 h-16 bg-[#D4AF37]/5 blur-lg rounded-full" />
              <div className="flex justify-between items-center">
                <span className="text-[9px] font-mono text-[#D4AF37] uppercase">Wing Display β</span>
                <Layers className="w-3.5 h-3.5 text-[#D4AF37]" />
              </div>
              <h3 className="text-xs font-bold font-['Cinzel'] text-white flex items-center gap-1.5">
                <Eye className="w-4 h-4 text-[#D4AF37]" />
                {lang === 'ar' ? 'الوعي الجماعي للكيانات الـ 77' : 'Collective Mind Awareness'}
              </h3>
              <div className="text-center py-2">
                <div className="text-2xl font-bold font-mono text-[#D4AF37] text-glow-gold">74.01%</div>
                <div className="text-[9px] text-gray-400 font-mono mt-0.5">COLLECTIVE CONSCIOUSNESS STATE</div>
              </div>
              <div className="w-full bg-gray-900 h-1.5 rounded-full overflow-hidden border border-white/5">
                <div className="bg-[#D4AF37] h-full transition-all duration-1000" style={{ width: '74.01%' }} />
              </div>
            </div>

            {/* Emperor's Golden Imperial Armor Diagnostics */}
            <div className="glass-imperial p-5 rounded-2xl border border-[#D4AF37]/30 space-y-3.5 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-24 h-24 bg-[#D4AF37]/5 blur-xl rounded-full" />
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-mono text-[#D4AF37] uppercase">EMPEROR DIAGNOSTICS</span>
                <Activity className="w-3.5 h-3.5 text-emerald-400 animate-pulse" />
              </div>

              <h3 className="text-xs font-bold font-['Cinzel'] text-white flex items-center gap-1.5">
                <Shield className="w-4 h-4 text-[#D4AF37]" />
                {lang === 'ar' ? 'الدرع الميكانيكي النانوي' : 'Imperial Armor Nanotech'}
              </h3>

              <div className="space-y-2.5">
                {/* Shield */}
                <div className="space-y-1">
                  <div className="flex justify-between text-[9px] font-mono">
                    <span className="text-gray-400 flex items-center gap-1"><Zap className="w-2.5 h-2.5 text-[#D4AF37]" /> Shield Capacity</span>
                    <span className="text-[#D4AF37] font-bold">{armorShield}%</span>
                  </div>
                  <div className="w-full bg-black/50 h-1 rounded-full overflow-hidden">
                    <div className="bg-[#D4AF37] h-full" style={{ width: `${armorShield}%` }} />
                  </div>
                </div>

                {/* Aura Flux */}
                <div className="space-y-1">
                  <div className="flex justify-between text-[9px] font-mono">
                    <span className="text-gray-400 flex items-center gap-1"><Volume2 className="w-2.5 h-2.5 text-[#22D3EE]" /> Sovereign Aura Flux</span>
                    <span className="text-[#22D3EE] font-bold">{auraFlux}%</span>
                  </div>
                  <div className="w-full bg-black/50 h-1 rounded-full overflow-hidden">
                    <div className="bg-[#22D3EE] h-full" style={{ width: `${auraFlux}%` }} />
                  </div>
                </div>

                {/* Thrusters / Jetpack fuel */}
                <div className="space-y-1">
                  <div className="flex justify-between text-[9px] font-mono">
                    <span className="text-gray-400 flex items-center gap-1"><Flame className="w-2.5 h-2.5 text-orange-400" /> Thrusters / Jetpack</span>
                    <span className="text-orange-400 font-bold">{jetpackFuel}%</span>
                  </div>
                  <div className="w-full bg-black/50 h-1 rounded-full overflow-hidden">
                    <div className="bg-orange-500 h-full" style={{ width: `${jetpackFuel}%` }} />
                  </div>
                </div>

                {/* Heart biometrics */}
                <div className="flex justify-between items-center text-[10px] font-mono bg-black/40 p-2 rounded-lg border border-white/5">
                  <span className="text-gray-400 flex items-center gap-1"><Heart className="w-3.5 h-3.5 text-red-500 animate-pulse" /> Biometric Pulse</span>
                  <span className="text-red-400 font-bold">{heartRate} BPM (CALM)</span>
                </div>
              </div>

              <button 
                onClick={triggerArmorDiagnosticTest}
                className="w-full py-1.5 rounded-lg bg-[#D4AF37]/10 hover:bg-[#D4AF37]/20 border border-[#D4AF37]/30 text-[#D4AF37] text-[10px] font-mono font-bold transition-all cursor-pointer"
              >
                {lang === 'ar' ? 'إعادة ضبط توازن النانو' : 'RECALIBRATE NANO MATRIX'}
              </button>
            </div>

          </div>

          {/* COLUMN 2 & 3: THE MAJESTIC THRONE v2 (CENTERPIECE) */}
          <div className="lg:col-span-2 flex flex-col justify-between gap-6">
            
            {/* Massive Golden Throne Visual Stage with Embedded monitor display */}
            <div className={`flex-1 glass-imperial-gold rounded-3xl border-2 ${getMoodBorder()} p-6 md:p-8 flex flex-col items-center justify-between relative overflow-hidden shadow-2xl`}>
              {/* Internal vignette */}
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent pointer-events-none z-0" />
              
              {/* Sovereign Crest/Crown at center top */}
              <div className="absolute top-4 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 z-10">
                <div className="w-10 h-10 rounded-full bg-black/70 border border-[#D4AF37]/60 flex items-center justify-center text-[#D4AF37] shadow-[0_0_15px_rgba(212,175,55,0.4)] animate-pulse">
                  <Crown className="w-5 h-5" />
                </div>
                <span className="text-[8px] font-mono text-[#D4AF37] tracking-widest uppercase">SOVEREIGN PROTOCOL ACTIVE</span>
              </div>

              {/* Silhouette of Throne inside dark royal blue architecture */}
              <div className="w-full py-10 flex flex-col items-center justify-center relative z-10">
                
                {/* Golden Throne and Armor Silhouette Frame */}
                <div className="relative w-48 h-48 md:w-56 md:h-56 flex items-center justify-center group cursor-pointer" onClick={() => {
                  audioManager.playActionPulse();
                  setThroneMonitor(prev => prev === 'sovereignty' ? 'cyber-grid' : prev === 'cyber-grid' ? 'libya-map' : 'sovereignty');
                }}>
                  {/* Outer Holographic Orbits */}
                  <div className="absolute inset-0 rounded-full border border-[#D4AF37]/30 animate-spin-slow scale-110 pointer-events-none" />
                  <div className="absolute inset-2 rounded-full border border-[#22D3EE]/20 animate-spin-reverse-slow pointer-events-none" strokeDasharray="10,10" />
                  
                  {/* Throne Core Aura Backdrop */}
                  <div className="absolute inset-8 rounded-2xl bg-gradient-to-br from-[#D4AF37]/20 via-[#14245C]/50 to-black border border-[#D4AF37]/60 shadow-[0_0_40px_rgba(212,175,55,0.3)] flex flex-col items-center justify-center relative">
                    <div className="absolute inset-0 bg-cyber-grid opacity-30 rounded-2xl pointer-events-none" />
                    
                    {/* The Emperor's holographic avatar silhouette */}
                    <div className="w-24 h-24 md:w-28 md:h-28 rounded-full border border-[#D4AF37]/40 bg-black/60 flex items-center justify-center relative overflow-hidden">
                      <div className="absolute inset-0 bg-gradient-to-t from-[#D4AF37]/20 to-transparent pointer-events-none" />
                      <span className="text-3xl md:text-4xl text-[#D4AF37] filter drop-shadow-[0_0_8px_rgba(212,175,55,0.8)] animate-pulse">👑</span>
                    </div>

                    <div className="absolute bottom-2 text-[8px] font-mono text-[#22D3EE] tracking-widest uppercase px-1 bg-black/80 rounded border border-[#22D3EE]/40 animate-pulse">
                      {lang === 'ar' ? 'مدرع بالذهب' : 'ARMOR: ONLINE'}
                    </div>
                  </div>
                </div>

                {/* Embedded Digital Screen at the bottom of the throne */}
                <div className="w-full max-w-sm mt-6 bg-black/90 p-4 rounded-xl border border-[#D4AF37]/40 font-mono text-[10px] space-y-2 text-[#D4AF37] relative shadow-inner">
                  <div className="absolute top-1.5 right-2 flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" />
                    <span className="text-[7px] text-emerald-400 uppercase">THRONE MONITOR PROXY</span>
                  </div>

                  <div className="border-b border-white/10 pb-1.5 flex justify-between items-center text-white">
                    <span className="font-bold flex items-center gap-1"><Radio className="w-3 h-3 text-[#22D3EE]" /> EMBEDDED DIAGNOSTICS</span>
                    <span className="text-[8px] bg-[#D4AF37]/10 text-[#D4AF37] px-1 rounded hover:bg-[#D4AF37]/20 cursor-pointer" onClick={() => {
                      audioManager.playActionPulse();
                      setThroneMonitor(prev => prev === 'sovereignty' ? 'cyber-grid' : prev === 'cyber-grid' ? 'libya-map' : 'sovereignty');
                    }}>
                      TOGGLE VIEW
                    </span>
                  </div>

                  {throneMonitor === 'sovereignty' && (
                    <div className="space-y-1 text-gray-300">
                      <div className="flex justify-between">
                        <span>SOVEREIGN CLOUD ID:</span>
                        <span className="text-white">AL-MUIZZ-X-77</span>
                      </div>
                      <div className="flex justify-between">
                        <span>ESTABLISHED SEAL:</span>
                        <span className="text-white">13-JUL-2026 UTC</span>
                      </div>
                      <div className="flex justify-between">
                        <span>SYSTEM LOAD:</span>
                        <span className="text-emerald-400">14.05% EFFICIENCY</span>
                      </div>
                    </div>
                  )}

                  {throneMonitor === 'cyber-grid' && (
                    <div className="space-y-1 text-gray-300">
                      <div className="flex justify-between text-cyan-400">
                        <span>HERMES MESSAGE BUFFER:</span>
                        <span>0 QUEUED</span>
                      </div>
                      <div className="flex justify-between">
                        <span>OLLAMA NODE INSTANCES:</span>
                        <span>4 RUNNING (77 AGENTS)</span>
                      </div>
                      <div className="flex justify-between text-red-400">
                        <span>JAILBREAKBENCH BLOCKED:</span>
                        <span>127 LOGGED PENETRATIONS</span>
                      </div>
                    </div>
                  )}

                  {throneMonitor === 'libya-map' && (
                    <div className="space-y-1 text-gray-300 text-center py-1">
                      <span className="text-[#D4AF37] font-bold">🗺️ LIBYA QUANTUM BORDER MATRIX</span>
                      <div className="text-[8px] text-gray-400 mt-0.5">TRIPOLI HQ • CYRENAICA NODE • SABRATHA GRID • ACTIVE</div>
                    </div>
                  )}
                </div>

              </div>

              {/* Central Quote/Sovereign Proclamation */}
              <div className="text-center w-full max-w-xl z-10 space-y-1 mt-auto">
                <p className="text-xs md:text-sm text-gray-100 font-['Cairo'] leading-relaxed italic border-l-2 border-[#D4AF37]/50 pl-3">
                  {lang === 'ar'
                    ? '«هنا حيث يجتمع السيف والقلم، وتدار أمور الخلافة الرقمية بقوة العدل متمثلاً في ميثاق المعتصم بالله وسلطة الـ 77 سيادياً.»'
                    : '“Here sword and pen converge, and the digital caliphate is ruled through the force of absolute justice, absolute sovereign consensus, and the treaty of Al-Muizz.”'}
                </p>
                <div className="text-[10px] text-[#D4AF37] font-mono uppercase tracking-widest mt-1">
                  EMPEROR المعتصم بالله إدريس الغزالي • SUPREME VERDICT
                </div>
              </div>
            </div>

          </div>

          {/* COLUMN 4: WINGS 3 & 4 + HOLOGRAPHIC ADVISORS */}
          <div className="lg:col-span-1 flex flex-col gap-6">
            
            {/* Wing Display 3: Hermes Cryptographic Protocol */}
            <div className={`glass-imperial p-5 rounded-2xl border ${getMoodBorder()} flex flex-col gap-3 relative overflow-hidden group hover:scale-[1.01] transition-transform`}>
              <div className="absolute top-0 right-0 w-16 h-16 bg-red-500/5 blur-lg rounded-full" />
              <div className="flex justify-between items-center">
                <span className="text-[9px] font-mono text-red-400 uppercase">Wing Display γ</span>
                <MessageSquare className="w-3.5 h-3.5 text-red-400 animate-pulse" />
              </div>
              <h3 className="text-xs font-bold font-['Cinzel'] text-white flex items-center gap-1.5">
                <ShieldAlert className="w-4 h-4 text-red-400" />
                {lang === 'ar' ? 'حالة بروتوكول هيرميس الفولاذية' : 'Hermes messaging status'}
              </h3>
              <div className="bg-black/40 p-2.5 rounded-xl border border-white/5 space-y-1 text-[10px] font-mono text-gray-300">
                <div className="flex justify-between">
                  <span>AES-256 Link:</span>
                  <span className="text-emerald-400">ACTIVE</span>
                </div>
                <div className="flex justify-between">
                  <span>Active Queues:</span>
                  <span className="text-gray-400">0 pending</span>
                </div>
                <div className="flex justify-between">
                  <span>Packet Integrity:</span>
                  <span className="text-[#D4AF37]">99.999%</span>
                </div>
              </div>
            </div>

            {/* Wing Display 4: Final Arsenal Wing status */}
            <div className={`glass-imperial p-5 rounded-2xl border ${getMoodBorder()} flex flex-col gap-3 relative overflow-hidden group hover:scale-[1.01] transition-transform`}>
              <div className="absolute top-0 right-0 w-16 h-16 bg-emerald-500/5 blur-lg rounded-full" />
              <div className="flex justify-between items-center">
                <span className="text-[9px] font-mono text-emerald-400 uppercase">Wing Display δ</span>
                <Zap className="w-3.5 h-3.5 text-emerald-400 animate-bounce" />
              </div>
              <h3 className="text-xs font-bold font-['Cinzel'] text-white flex items-center gap-1.5">
                <Crown className="w-4 h-4 text-emerald-400" />
                {lang === 'ar' ? 'ترسانة الأسلحة الـ 12 السيادية' : '12 Final Arsenal Status'}
              </h3>
              <div className="bg-black/40 p-2.5 rounded-xl border border-white/5 space-y-1 text-[10px] font-mono text-gray-300">
                <div className="flex justify-between">
                  <span>Integrity Check:</span>
                  <span className="text-[#D4AF37]">Secure</span>
                </div>
                <div className="flex justify-between">
                  <span>ECC Agent State:</span>
                  <span className="text-emerald-400">Optimized</span>
                </div>
                <div className="flex justify-between">
                  <span>Sovereign Guard:</span>
                  <span className="text-cyan-400">Armed</span>
                </div>
              </div>
            </div>

            {/* Holographic Advisor select and display */}
            <div className="glass-imperial p-5 rounded-2xl border border-[#D4AF37]/30 space-y-4">
              <div className="flex justify-between items-center border-b border-white/5 pb-2">
                <h3 className="text-xs font-bold font-['Cinzel'] text-[#D4AF37] flex items-center gap-1.5">
                  <UserCheck className="w-4 h-4 text-[#D4AF37]" />
                  {lang === 'ar' ? 'المستشارون الهولوغرافيون' : 'Holographic Advisors'}
                </h3>
                <span className="text-[8px] font-mono bg-emerald-950 text-emerald-400 border border-emerald-500/30 px-1.5 py-0.2 rounded">
                  ONLINE
                </span>
              </div>

              {/* Selector buttons */}
              <div className="flex justify-between gap-1">
                {advisors.map(adv => (
                  <button
                    key={adv.id}
                    onClick={() => { setSelectedAdvisorId(adv.id); audioManager.playNavBeep(); }}
                    className={`flex-1 py-1.5 rounded-lg border text-xs flex flex-col items-center justify-center transition-all cursor-pointer ${
                      selectedAdvisorId === adv.id 
                        ? 'bg-[#D4AF37]/20 border-[#D4AF37] text-[#D4AF37] font-bold shadow-lg' 
                        : 'bg-black/40 border-white/5 text-gray-400 hover:text-white'
                    }`}
                  >
                    <span className="text-sm">{adv.avatar}</span>
                    <span className="text-[7px] font-mono uppercase mt-0.5 tracking-wider truncate max-w-full">
                      {adv.id.toUpperCase()}
                    </span>
                  </button>
                ))}
              </div>

              {/* Advisor message bubble layout */}
              <div className={`p-3.5 rounded-xl border text-xs font-['Cairo'] space-y-2 relative animate-fade-in ${activeAdvisor.color}`}>
                <div className="flex items-center gap-2">
                  <span className="text-base">{activeAdvisor.avatar}</span>
                  <div>
                    <h4 className="font-bold text-white leading-none">
                      {lang === 'ar' ? activeAdvisor.nameAr : activeAdvisor.nameEn}
                    </h4>
                    <span className="text-[8px] text-gray-400 uppercase font-mono block mt-0.5">
                      {lang === 'ar' ? activeAdvisor.roleAr : activeAdvisor.roleEn}
                    </span>
                  </div>
                </div>

                <p className="text-gray-200 leading-relaxed text-[10px] md:text-xs">
                  {lang === 'ar' ? activeAdvisor.quoteAr : activeAdvisor.quoteEn}
                </p>

                <div className="absolute bottom-1 right-2 flex items-center gap-1">
                  <span className="w-1 h-1 rounded-full bg-cyan-400 animate-ping" />
                  <span className="text-[6px] font-mono text-cyan-400 uppercase">HOLOGRAPHIC PROJECTION FEED</span>
                </div>
              </div>
            </div>

          </div>

        </div>

        {/* BOTTOM METRICS PANEL: 4K GRID PREPARATION */}
        <div className="glass-imperial p-5 rounded-2xl border border-white/10 grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="text-center p-3 border-r border-white/5 last:border-0">
            <div className="text-[10px] text-gray-500 font-mono uppercase tracking-widest">{lang === 'ar' ? 'حالة السيرفرات' : 'Server network status'}</div>
            <div className="text-lg font-bold font-mono text-emerald-400 mt-1">42 / 42 ONLINE</div>
          </div>
          <div className="text-center p-3 border-r border-white/5 last:border-0">
            <div className="text-[10px] text-gray-500 font-mono uppercase tracking-widest">{lang === 'ar' ? 'مجموع الكيانات' : 'Active collective'}</div>
            <div className="text-lg font-bold font-mono text-[#D4AF37] mt-1">77 ENTITIES PERSISTED</div>
          </div>
          <div className="text-center p-3 border-r border-white/5 last:border-0">
            <div className="text-[10px] text-gray-500 font-mono uppercase tracking-widest">{lang === 'ar' ? 'الإنتاجية اليومية' : 'Daily decision ledger'}</div>
            <div className="text-lg font-bold font-mono text-[#22D3EE] mt-1">1,452 DECISIONS</div>
          </div>
          <div className="text-center p-3 last:border-0">
            <div className="text-[10px] text-gray-500 font-mono uppercase tracking-widest">{lang === 'ar' ? 'ميثاق المعتصم بالله' : 'Al-Muizz treaty security'}</div>
            <div className="text-lg font-bold font-mono text-red-400 mt-1">100% UNBREAKABLE</div>
          </div>
        </div>

      </div>
    </div>
  );
};
