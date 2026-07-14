import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ModuleId, SovereignEntity } from '../types';
import { Crown, Shield, DollarSign, Scale, Globe, BookOpen, Activity, Cpu, Sparkles, MessageSquare, Bot, Send, ArrowRight, Loader2 } from 'lucide-react';
import { AvatarCanvas } from './AvatarCanvas';
import { audioManager } from '../utils/audio';

interface SovereignNexusProps {
  onNavigate: (module: ModuleId) => void;
  lang: 'ar' | 'en';
}

export const SovereignNexus: React.FC<SovereignNexusProps> = ({ onNavigate, lang }) => {
  const [selectedUnit, setSelectedUnit] = useState<string | null>(null);
  const [hoveredUnit, setHoveredUnit] = useState<string | null>(null);
  const [hoveredVizierBubble, setHoveredVizierBubble] = useState<boolean>(false);

  const blueprintData: Record<string, { title: string; stats: { label: string; value: string }[] }> = {
    wealth: {
      title: lang === 'ar' ? 'خريطة بروتوكول الثروة [BLOCK-77]' : 'WEALTH PROTOCOL MAP [BLOCK-77]',
      stats: [
        { label: lang === 'ar' ? 'رصيد الخزينة الإمبراطورية' : 'TREASURY BALANCE', value: '77.012B UMCO' },
        { label: lang === 'ar' ? 'سيولة القطاع' : 'SECTOR LIQUIDITY', value: '99.23% OPTIMAL' },
        { label: lang === 'ar' ? 'عقدة سلسلة الكتل' : 'BLOCKCHAIN NODE', value: 'ACTIVE / SECURE' },
        { label: lang === 'ar' ? 'قيمة العملة الفورية' : 'COIN VALUE', value: '$1.25 (+0.8%)' }
      ]
    },
    security: {
      title: lang === 'ar' ? 'مخطط الأمن والدرع السيادي' : 'SHIELD DEFENSE BLUEPRINT',
      stats: [
        { label: lang === 'ar' ? 'سلامة مصفوفة الدرع' : 'SHIELD INTEGRITY', value: '98.44% SYS-MAX' },
        { label: lang === 'ar' ? 'الحراس النشطين' : 'ACTIVE SENTRIES', value: '14,204 ONLINE' },
        { label: lang === 'ar' ? 'الرادار الإقليمي' : 'LOCAL RADAR', value: 'SCANNING 360°' },
        { label: lang === 'ar' ? 'الوصول الحساس' : 'SENSITIVE ACCESS', value: 'BIOMETRICS REQ' }
      ]
    },
    arsenal: {
      title: lang === 'ar' ? 'المخطط الفني للترسانة التكتيكية' : 'TACTICAL WEAPONS SCHEMATIC',
      stats: [
        { label: lang === 'ar' ? 'بروتوكولات الإطلاق' : 'WARHEAD PROTOCOL', value: 'LOCKED / ALIGNED' },
        { label: lang === 'ar' ? 'قوة جدار الحماية' : 'FIREWALL FORCE', value: 'STABLE (ALPHA)' },
        { label: lang === 'ar' ? 'زمن الاستجابة التلقائي' : 'RESPONSE COOLDOWN', value: '0.0ms INSTANT' },
        { label: lang === 'ar' ? 'مؤشر السلامة الهيكلية' : 'INTEGRITY INDEX', value: '100% NOMINAL' }
      ]
    },
    intelligence: {
      title: lang === 'ar' ? 'تشخيص منصة الاستخبارات OSINT' : 'OSINT HARVEST DIAGNOSTIC',
      stats: [
        { label: lang === 'ar' ? 'قنوات رصد مفتوحة المصدر' : 'THREAD COUNT', value: '5,401 CHANNELS' },
        { label: lang === 'ar' ? 'محرك شيرلوك المركزي' : 'SHERLOCK ENGINE', value: 'LLAMA3.2 CORE' },
        { label: lang === 'ar' ? 'قاضي الحقيقة والتحقق' : 'DEBUNKER STATUS', value: 'TRUTH-JUDGE OK' },
        { label: lang === 'ar' ? 'معدل تدفق البيانات' : 'BANDWIDTH', value: '1.2 GB/S INGEST' }
      ]
    },
    collective: {
      title: lang === 'ar' ? 'بنية الوعي لـ 77 كياناً' : '77 COGNITIVE NODE ARCHITECTURE',
      stats: [
        { label: lang === 'ar' ? 'عقد الكيانات النشطة' : 'ACTIVE SYNAPSES', value: '77 CO-VIZIERS' },
        { label: lang === 'ar' ? 'مؤشر الانسجام التام' : 'STABILITY INDEX', value: '99.98% HARMONY' },
        { label: lang === 'ar' ? 'تردد الرنين المعرفي' : 'ENERGY RESONANCE', value: '440 Hz SINE' },
        { label: lang === 'ar' ? 'مستوى الذكاء السيادي' : 'INTELLIGENCE LEVEL', value: 'CLASS-5 OMNI' }
      ]
    },
    settings: {
      title: lang === 'ar' ? 'خريطة إعدادات المخدم والشبكة' : 'SYSTEM CONFIG MESH MAP',
      stats: [
        { label: lang === 'ar' ? 'منفذ البوابة الداخلي' : 'INGRESS PORT', value: '3000 / NGINX' },
        { label: lang === 'ar' ? 'نبرة صوت المساعد الرقمي' : 'AI SERVANT TONE', value: 'ROYAL V5 COURT' },
        { label: lang === 'ar' ? 'طابع الألوان الإمبراطوري' : 'THEME PROFILE', value: 'ABYSS BLACK' },
        { label: lang === 'ar' ? 'تسهيلات الرؤية العالية' : 'HIGH VISIBILITY', value: 'STANDARD_TOLERANCE' }
      ]
    }
  };

  const [vizierPrompt, setVizierPrompt] = useState('');
  const [chatLog, setChatLog] = useState<{ sender: 'user' | 'vizier'; text: string }[]>([
    {
      sender: 'vizier',
      text: lang === 'ar' 
        ? 'أهلاً بك يا سيادة الإمبراطور المعتصم بالله. أنا الوزير الرقمي، وجاهز لتنسيق الشؤون السيادية الـ 77.'
        : 'Welcome, Imperial Commander Al-Muizz. I am your Digital Vizier, ready to coordinate the 77 sovereign domains.',
    },
  ]);

  const units = [
    { id: 'wealth', labelAr: 'الثروة والاقتصاد', labelEn: 'Wealth & Treasury', icon: <DollarSign className="w-5 h-5 text-[#D4AF37]" />, module: 'wealth' as ModuleId, desc: '$450B Index / $77B Treasury' },
    { id: 'security', labelAr: 'الأمن والعدل', labelEn: 'Security & Justice', icon: <Shield className="w-5 h-5 text-[#F43F5E]" />, module: 'security' as ModuleId, desc: '98% Shield Integrity' },
    { id: 'arsenal', labelAr: 'الترسانة الإمبراطورية', labelEn: 'Final Arsenal', icon: <Activity className="w-5 h-5 text-[#F43F5E]" />, module: 'arsenal' as ModuleId, desc: 'Firewall & Protocols' },
    { id: 'intelligence', labelAr: 'الاستخبارات والـ OSINT', labelEn: 'Intelligence OSINT', icon: <Cpu className="w-5 h-5 text-[#22D3EE]" />, module: 'intelligence' as ModuleId, desc: 'Sherlock Engine Active' },
    { id: 'collective', labelAr: 'الـ 77 سيادياً', labelEn: 'The 77 Sovereigns', icon: <Crown className="w-5 h-5 text-[#D4AF37]" />, module: 'collective' as ModuleId, desc: 'Digital Viziers & Entities' },
    { id: 'settings', labelAr: 'الإعدادات الإمبراطورية', labelEn: 'Imperial Settings', icon: <Globe className="w-5 h-5 text-gray-300" />, module: 'settings' as ModuleId, desc: 'Mesh Health & AI Tones' },
  ];

  const [isVizierLoading, setIsVizierLoading] = useState(false);

  const handleSendVizier = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!vizierPrompt.trim() || isVizierLoading) return;
    const userText = vizierPrompt;
    setChatLog((prev) => [...prev, { sender: 'user', text: userText }]);
    setVizierPrompt('');
    setIsVizierLoading(true);

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ message: userText }),
      });

      if (!response.ok) {
        throw new Error('Vizier API error');
      }

      const data = await response.json();
      const reply = data.textAr || data.textEn || '';
      setChatLog((prev) => [...prev, { sender: 'vizier', text: reply }]);
    } catch (error) {
      console.error('Error fetching from vizier API:', error);
      const fallback = lang === 'ar'
        ? `عذراً يا مولاي، واجهت عقبات مؤقتة في قنوات الاتصال السيادية الرقمية. لقد جرى تشغيل بروتوكول حماية الاتصال المحلي لتنفيذ الأمر "${userText}".`
        : `Apologies, Sire. Encountered temporary interference in sovereign channels. Activated secure local backup protocol for command: "${userText}".`;
      setChatLog((prev) => [...prev, { sender: 'vizier', text: fallback }]);
    } finally {
      setIsVizierLoading(false);
    }
  };

  return (
    <div className="relative min-h-[calc(100vh-120px)] p-6 bg-gradient-to-b from-[#050A18] via-[#0A1428] to-[#050A18] flex flex-col justify-between imperial-3d-scene">
      {/* Background Neural Network glow */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(34,211,238,0.07)_0%,transparent_70%)] pointer-events-none parallax-layer-bg" />

      {/* Header Banner */}
      <div className="text-center z-10 mb-6 parallax-layer-1">
        <div className="inline-flex items-center gap-2 px-4 py-1 rounded-full bg-[#22D3EE]/10 border border-[#22D3EE]/30 text-[#22D3EE] text-xs font-['Cinzel'] mb-2 shadow-[0_0_15px_rgba(34,211,238,0.2)]">
          <Sparkles className="w-3.5 h-3.5" />
          <span>IMPERIAL OS AL-MUIZZ — SOVEREIGN NEXUS</span>
        </div>
        <h1 className="text-3xl md:text-4xl font-['Cinzel'] font-bold gold-gradient-text tracking-wide pb-1">
          {lang === 'ar' ? 'ملتقى القيادة الإمبراطورية الموحد' : 'The Sovereign Nexus (Final Edition)'}
        </h1>
        <p className="text-gray-400 font-['Cairo'] text-xs md:text-sm mt-1">
          {lang === 'ar' 
            ? 'القلب العصبي المركزي لتدفق البيانات السيادية وإدارة الـ 77 كياناً'
            : 'Central Neural Heart connecting all imperial domains, entities, and defense matrix.'}
        </p>
      </div>

      {/* Central Visual Stage */}
      <div className="relative max-w-6xl mx-auto w-full grid grid-cols-1 lg:grid-cols-3 gap-6 items-center my-4 z-10 parallax-layer-2">
        
        {/* Left Units */}
        <div className="space-y-4">
          {units.slice(0, 3).map((u) => (
            <div
              key={u.id}
              onClick={() => onNavigate(u.module)}
              onMouseEnter={() => { setHoveredUnit(u.id); audioManager.playNavBeep(); }}
              onMouseLeave={() => setHoveredUnit(null)}
              className="glass-imperial imperial-corners imperial-3d-card p-4 rounded-2xl cursor-pointer group flex items-center justify-between relative overflow-hidden"
            >
               <div className="absolute inset-0 bg-noise opacity-10 pointer-events-none"></div>
               <div className="absolute -inset-1 bg-gradient-to-r from-transparent via-[#D4AF37]/10 to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000"></div>
              <div className="flex items-center gap-3 relative z-10">
                <div className="p-2.5 rounded-xl bg-[#D4AF37]/10 border border-[#D4AF37]/30 text-[#D4AF37] group-hover:scale-110 group-hover:bg-[#D4AF37]/20 group-hover:shadow-[0_0_15px_rgba(212,175,55,0.4)] transition-all duration-300">
                  {u.icon}
                </div>
                <div>
                  <h3 className="font-bold text-sm text-gray-100 font-['Cairo'] group-hover:text-[#D4AF37] transition-colors">{lang === 'ar' ? u.labelAr : u.labelEn}</h3>
                  <p className="text-[11px] text-[#22D3EE] font-mono opacity-80">{u.desc}</p>
                </div>
              </div>
              <ArrowRight className="w-4 h-4 text-gray-500 group-hover:text-[#D4AF37] transition-colors relative z-10 transform group-hover:translate-x-1" />

              {/* Holographic blueprint-style diagnostic overlay */}
              <AnimatePresence>
                {hoveredUnit === u.id && (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{ duration: 0.18 }}
                    className="absolute inset-0 bg-[#020D1A]/95 border-2 border-cyan-500/70 p-3 flex flex-col justify-between z-30 overflow-hidden font-mono text-[10px] text-cyan-400"
                  >
                    {/* Blueprint Grid Background */}
                    <div className="absolute inset-0 bg-[linear-gradient(rgba(34,211,238,0.08)_1px,transparent_1px),linear-gradient(90deg,rgba(34,211,238,0.08)_1px,transparent_1px)] bg-[size:10px_10px] pointer-events-none" />
                    
                    {/* Scanline Effect */}
                    <div className="absolute inset-x-0 h-[2px] bg-cyan-400/25 animate-[scanline_2s_linear_infinite] pointer-events-none" />

                    {/* Cybernetic corners */}
                    <div className="absolute top-0 left-0 w-2 h-2 border-t-2 border-l-2 border-cyan-400" />
                    <div className="absolute top-0 right-0 w-2 h-2 border-t-2 border-r-2 border-cyan-400" />
                    <div className="absolute bottom-0 left-0 w-2 h-2 border-b-2 border-l-2 border-cyan-400" />
                    <div className="absolute bottom-0 right-0 w-2 h-2 border-b-2 border-r-2 border-cyan-400" />

                    <div className="relative z-10 font-bold uppercase tracking-widest text-[8px] text-[#22D3EE] border-b border-cyan-500/30 pb-1 mb-1 flex justify-between items-center">
                      <span className="truncate max-w-[75%]">{blueprintData[u.id]?.title}</span>
                      <span className="text-red-500 animate-pulse flex-shrink-0 text-[7px]">● DIAG_OK</span>
                    </div>

                    <div className="grid grid-cols-2 gap-1.5 relative z-10 flex-1 my-1">
                      {blueprintData[u.id]?.stats.map((s, idx) => (
                        <div key={idx} className="bg-black/75 p-1.5 border border-cyan-500/20 rounded flex flex-col justify-center">
                          <span className="text-[6px] text-cyan-500/60 uppercase font-mono tracking-wider truncate leading-tight">{s.label}</span>
                          <span className="text-[9px] font-mono font-bold text-[#22D3EE] truncate leading-tight">{s.value}</span>
                        </div>
                      ))}
                    </div>

                    <div className="relative z-10 text-[6px] text-cyan-500/50 flex justify-between border-t border-cyan-500/20 pt-1 leading-none">
                      <span>BLUEPRINT V7.7</span>
                      <span>SECURE MESH</span>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>

        {/* Central Crown / Neural Heart */}
        <div className="flex flex-col items-center justify-center text-center p-6 relative">
          <div className="absolute inset-0 bg-gradient-to-r from-[#D4AF37]/10 via-[#22D3EE]/10 to-[#D4AF37]/10 rounded-full blur-2xl animate-pulse pointer-events-none" />
          
          <div className="relative w-36 h-36 rounded-full bg-gradient-to-br from-[#14245C] via-[#050A18] to-[#D4AF37]/30 border-2 border-[#D4AF37] flex items-center justify-center shadow-[0_0_50px_rgba(212,175,55,0.4)] animate-[float_4s_ease-in-out_infinite] mb-4">
             <div className="absolute inset-0 rounded-full border border-white/20 animate-ping opacity-50"></div>
             <div className="absolute inset-2 rounded-full border border-[#22D3EE]/30 border-dashed animate-[spin_10s_linear_infinite]"></div>
            <Crown className="w-16 h-16 text-[#D4AF37] drop-shadow-[0_0_20px_rgba(212,175,55,1)] relative z-10 animate-pulse-live" />
          </div>

          <div className="glass-imperial-gold imperial-corners px-8 py-4 rounded-2xl border-t border-[#D4AF37]/50 shadow-[0_10px_40px_-10px_rgba(212,175,55,0.3)] relative overflow-hidden">
             <div className="absolute inset-0 bg-[linear-gradient(45deg,transparent_25%,rgba(212,175,55,0.05)_50%,transparent_75%)] bg-[length:250%_250%,100%_100%] animate-[shimmer_3s_infinite] pointer-events-none" />
            <div className="text-[11px] text-[#22D3EE] font-mono tracking-widest relative z-10">EMPIRE INTEGRITY</div>
            <div className="text-3xl font-black font-['Cinzel'] gold-gradient-text relative z-10 pb-1">99.8% OPTIMAL</div>
            <div className="text-[10px] text-gray-400 font-['Cairo'] mt-1 relative z-10">77 Entities Synchronized via Nexus</div>
          </div>
        </div>

        {/* Right Units */}
        <div className="space-y-4">
          {units.slice(3, 6).map((u) => (
             <div
              key={u.id}
              onClick={() => onNavigate(u.module)}
              onMouseEnter={() => { setHoveredUnit(u.id); audioManager.playNavBeep(); }}
              onMouseLeave={() => setHoveredUnit(null)}
              className="glass-imperial imperial-corners imperial-3d-card p-4 rounded-2xl cursor-pointer group flex items-center justify-between relative overflow-hidden"
            >
               <div className="absolute inset-0 bg-noise opacity-10 pointer-events-none"></div>
               <div className="absolute -inset-1 bg-gradient-to-l from-transparent via-[#22D3EE]/10 to-transparent translate-x-[100%] group-hover:translate-x-[-100%] transition-transform duration-1000"></div>
              <div className="flex items-center gap-3 relative z-10">
                <div className="p-2.5 rounded-xl bg-[#22D3EE]/10 border border-[#22D3EE]/30 text-[#22D3EE] group-hover:scale-110 group-hover:bg-[#22D3EE]/20 group-hover:shadow-[0_0_15px_rgba(34,211,238,0.4)] transition-all duration-300">
                  {u.icon}
                </div>
                <div>
                  <h3 className="font-bold text-sm text-gray-100 font-['Cairo'] group-hover:text-[#22D3EE] transition-colors">{lang === 'ar' ? u.labelAr : u.labelEn}</h3>
                  <p className="text-[11px] text-[#22D3EE] font-mono opacity-80">{u.desc}</p>
                </div>
              </div>
              <ArrowRight className="w-4 h-4 text-gray-500 group-hover:text-[#22D3EE] transition-colors relative z-10 transform group-hover:translate-x-1" />

              {/* Holographic blueprint-style diagnostic overlay */}
              <AnimatePresence>
                {hoveredUnit === u.id && (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{ duration: 0.18 }}
                    className="absolute inset-0 bg-[#020D1A]/95 border-2 border-cyan-500/70 p-3 flex flex-col justify-between z-30 overflow-hidden font-mono text-[10px] text-cyan-400"
                  >
                    {/* Blueprint Grid Background */}
                    <div className="absolute inset-0 bg-[linear-gradient(rgba(34,211,238,0.08)_1px,transparent_1px),linear-gradient(90deg,rgba(34,211,238,0.08)_1px,transparent_1px)] bg-[size:10px_10px] pointer-events-none" />
                    
                    {/* Scanline Effect */}
                    <div className="absolute inset-x-0 h-[2px] bg-cyan-400/25 animate-[scanline_2s_linear_infinite] pointer-events-none" />

                    {/* Cybernetic corners */}
                    <div className="absolute top-0 left-0 w-2 h-2 border-t-2 border-l-2 border-cyan-400" />
                    <div className="absolute top-0 right-0 w-2 h-2 border-t-2 border-r-2 border-cyan-400" />
                    <div className="absolute bottom-0 left-0 w-2 h-2 border-b-2 border-l-2 border-cyan-400" />
                    <div className="absolute bottom-0 right-0 w-2 h-2 border-b-2 border-r-2 border-cyan-400" />

                    <div className="relative z-10 font-bold uppercase tracking-widest text-[8px] text-[#22D3EE] border-b border-cyan-500/30 pb-1 mb-1 flex justify-between items-center">
                      <span className="truncate max-w-[75%]">{blueprintData[u.id]?.title}</span>
                      <span className="text-red-500 animate-pulse flex-shrink-0 text-[7px]">● DIAG_OK</span>
                    </div>

                    <div className="grid grid-cols-2 gap-1.5 relative z-10 flex-1 my-1">
                      {blueprintData[u.id]?.stats.map((s, idx) => (
                        <div key={idx} className="bg-black/75 p-1.5 border border-cyan-500/20 rounded flex flex-col justify-center">
                          <span className="text-[6px] text-cyan-500/60 uppercase font-mono tracking-wider truncate leading-tight">{s.label}</span>
                          <span className="text-[9px] font-mono font-bold text-[#22D3EE] truncate leading-tight">{s.value}</span>
                        </div>
                      ))}
                    </div>

                    <div className="relative z-10 text-[6px] text-cyan-500/50 flex justify-between border-t border-cyan-500/20 pt-1 leading-none">
                      <span>BLUEPRINT V7.7</span>
                      <span>SECURE MESH</span>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>

      </div>

      {/* Avatar Canvas Component Integration */}
      <div className="max-w-6xl mx-w-6xl mx-auto w-full z-10 my-4">
        <AvatarCanvas lang={lang} />
      </div>

      {/* Digital Vizier Chat Assistant Bar */}
      <div className="max-w-4xl mx-auto w-full mt-4 z-10">
        <div className="glass-imperial rounded-2xl p-4 border border-[#22D3EE]/40 shadow-xl relative">
          <div className="flex items-center gap-2 mb-3 text-xs font-['Cinzel'] text-[#22D3EE]">
            <Bot className="w-4 h-4 text-[#22D3EE]" />
            <span>DIGITAL VIZIER — AI SERVANT ASSISTANT</span>
          </div>
          
          <div className="max-h-28 overflow-y-auto space-y-2 mb-3 pr-2 text-xs font-['Cairo']">
            {chatLog.map((c, i) => (
              <div
                key={i}
                onMouseEnter={() => { if (c.sender === 'vizier' && i === 0) setHoveredVizierBubble(true); }}
                onMouseLeave={() => { if (c.sender === 'vizier' && i === 0) setHoveredVizierBubble(false); }}
                className={`p-2 rounded-xl flex items-start gap-2 relative transition-all ${
                  c.sender === 'vizier'
                    ? 'bg-[#14245C]/40 border border-[#22D3EE]/20 text-gray-200 cursor-help hover:border-[#22D3EE]/60 hover:bg-[#14245C]/60'
                    : 'bg-black/40 border border-[#D4AF37]/20 text-[#D4AF37] ml-auto max-w-[80%]'
                }`}
              >
                <span className="font-bold">{c.sender === 'vizier' ? 'الوزير:' : 'أنت:'}</span>
                <span className="whitespace-pre-line">{c.text}</span>
              </div>
            ))}
            {isVizierLoading && (
              <div className="p-2 rounded-xl bg-[#14245C]/20 border border-[#22D3EE]/10 text-gray-400 flex items-center gap-2 max-w-[80%] animate-pulse">
                <Loader2 className="w-3.5 h-3.5 text-[#22D3EE] animate-spin" />
                <span>{lang === 'ar' ? 'جاري تلقي التوجيهات السيادية من النواة المركزية...' : 'Receiving sovereign directives from the central core...'}</span>
              </div>
            )}
          </div>

          <form onSubmit={handleSendVizier} className="flex gap-2">
            <input
              type="text"
              value={vizierPrompt}
              onChange={(e) => setVizierPrompt(e.target.value)}
              placeholder={lang === 'ar' ? 'أصدر أمراً سيادياً للوزير الرقمي...' : 'Issue an imperial directive to Digital Vizier...'}
              className="flex-1 bg-black/60 border border-[#D4AF37]/30 rounded-xl px-4 py-2 text-xs text-gray-200 focus:outline-none focus:border-[#D4AF37]"
            />
            <button
              type="submit"
              className="px-4 py-2 rounded-xl bg-gradient-to-r from-[#D4AF37] to-[#B38F27] text-[#050A18] font-bold text-xs flex items-center gap-1.5 shadow-md hover:scale-105 transition-transform"
            >
              <Send className="w-3.5 h-3.5" />
              <span>{lang === 'ar' ? 'إرسال' : 'Send'}</span>
            </button>
          </form>

          {/* Holographic 'Imperial Protocol' Tooltip */}
          <AnimatePresence>
            {hoveredVizierBubble && (
              <motion.div
                initial={{ opacity: 0, y: 15, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 10, scale: 0.95 }}
                transition={{ duration: 0.2, ease: 'easeOut' }}
                className="absolute bottom-full left-4 mb-3 w-80 p-4 bg-[#020D1A]/95 border-2 border-[#22D3EE] rounded-xl shadow-[0_0_30px_rgba(34,211,238,0.5)] z-50 font-mono text-[10px] text-gray-200"
              >
                {/* Blueprint Grid Background */}
                <div className="absolute inset-0 bg-[linear-gradient(rgba(34,211,238,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(34,211,238,0.05)_1px,transparent_1px)] bg-[size:10px_10px] pointer-events-none rounded-xl" />
                
                {/* Scanline Effect */}
                <div className="absolute inset-x-0 h-[1.5px] bg-[#22D3EE]/20 animate-[scanline_3s_linear_infinite] pointer-events-none" />

                {/* Cybernetic Corners */}
                <div className="absolute top-0 left-0 w-2.5 h-2.5 border-t-2 border-l-2 border-[#22D3EE]" />
                <div className="absolute top-0 right-0 w-2.5 h-2.5 border-t-2 border-r-2 border-[#22D3EE]" />
                <div className="absolute bottom-0 left-0 w-2.5 h-2.5 border-b-2 border-l-2 border-[#22D3EE]" />
                <div className="absolute bottom-0 right-0 w-2.5 h-2.5 border-b-2 border-r-2 border-[#22D3EE]" />

                <div className="relative z-10 font-bold uppercase tracking-widest text-[9px] text-[#22D3EE] border-b border-[#22D3EE]/30 pb-1.5 mb-2 flex justify-between items-center">
                  <span>{lang === 'ar' ? 'بروتوكول الوزير الرقمي (AI-VIZIER)' : 'IMPERIAL AI-VIZIER PROTOCOL'}</span>
                  <span className="text-red-500 animate-pulse text-[8px] flex items-center gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-red-500" />
                    SECURE_LINK
                  </span>
                </div>

                <p className="relative z-10 font-['Cairo'] text-[11px] leading-relaxed text-gray-300">
                  {lang === 'ar' 
                    ? 'الوزير الرقمي هو المستشار المركزي لنظام المُعِزّ (AL-MUIZZ). يقوم بمعالجة التوجيهات السيادية وتنسيق الـ 77 كياناً رقمياً لحفظ التوازن والتحكم التلقائي بالإمبراطورية.'
                    : 'The Digital Vizier serves as the central AI advisor of the AL-MUIZZ architecture. It processes sovereign directives and orchestrates the 77 digital entities to maintain structural balance and imperial automation.'}
                </p>

                <div className="relative z-10 text-[8px] text-[#22D3EE]/60 flex justify-between border-t border-[#22D3EE]/20 pt-1.5 mt-2 font-mono">
                  <span>PROTOCOL STATUS: ONLINE</span>
                  <span>SYS_VAL: 99.8%</span>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
};
