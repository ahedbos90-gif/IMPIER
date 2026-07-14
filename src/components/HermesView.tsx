import React, { useState } from 'react';
import { 
  Send, Radio, Mail, CheckCircle, UserCheck, Search, Shield, 
  HelpCircle, MessageSquare, Compass, Activity, Volume2, Archive, Play
} from 'lucide-react';
import { audioManager } from '../utils/audio';

interface HermesProps {
  lang: 'ar' | 'en';
}

interface Message {
  id: string;
  senderEn: string;
  senderAr: string;
  textEn: string;
  textAr: string;
  time: string;
  unread: boolean;
  avatar: string;
}

export const HermesView: React.FC<HermesProps> = ({ lang }) => {
  const [messages, setMessages] = useState<Message[]>([
    { 
      id: 'm1', 
      senderEn: 'Gandalf Omega', 
      senderAr: 'غاندالف أوميغا صانع الظلال', 
      textEn: 'Quantum mesh synchronization completed at 99.8%.', 
      textAr: 'تم الانتهاء من مزامنة الشبكة الكمية بنسبة 99.8% بنجاح.', 
      time: '14:22', 
      unread: false, 
      avatar: '🔮' 
    },
    { 
      id: 'm2', 
      senderEn: 'The Officer', 
      senderAr: 'الضابط الإمبراطوري الحارس', 
      textEn: 'Perimeter check clear across all southern sectors.', 
      textAr: 'فحص المحيط الأمني يظهر خلوه التام من المشاكل في كافة القطاعات الجنوبية.', 
      time: '13:50', 
      unread: false, 
      avatar: '🛡️' 
    },
    { 
      id: 'm3', 
      senderEn: 'Tripoli Treasury', 
      senderAr: 'وزارة خزانة طرابلس', 
      textEn: 'Gold reserve bullion transfer verified under protocol.', 
      textAr: 'تم التحقق من تحويل سبيكة الذهب الاحتياطي الإمبراطوري بالكامل.', 
      time: '12:15', 
      unread: true, 
      avatar: '💰' 
    },
  ]);

  const [activeMsgId, setActiveMsgId] = useState<string>('m1');
  const [replyText, setReplyText] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const [simulateActive, setSimulateActive] = useState(false);

  const activeMsg = messages.find(m => m.id === activeMsgId) || messages[0];

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!replyText.trim()) return;
    
    // Play audio feedback
    audioManager.playActionPulse();

    const newMsg: Message = {
      id: `m-${Date.now()}`,
      senderEn: 'Emperor Al-Muizz',
      senderAr: 'الإمبراطور المعتصم بالله',
      textEn: replyText,
      textAr: replyText,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      unread: false,
      avatar: '👑'
    };

    setMessages([newMsg, ...messages]);
    setActiveMsgId(newMsg.id);
    setReplyText('');
  };

  const handleSimulateIncoming = () => {
    if (simulateActive) return;
    setSimulateActive(true);
    audioManager.playNavBeep();

    setTimeout(() => {
      const incoming: Message = {
        id: `m-${Date.now()}`,
        senderEn: 'Security Justice AI',
        senderAr: 'قاضي العدل الذكي الإمبراطوري',
        textEn: 'AL-MUIZZ alert: Sherlock OSINT has scanned 1,452 target accounts.',
        textAr: 'تنبيه المعتصم بالله: قام نظام Sherlock OSINT بفحص 1,452 حساباً مستهدفاً.',
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        unread: true,
        avatar: '⚖️'
      };
      setMessages(prev => [incoming, ...prev]);
      setActiveMsgId(incoming.id);
      setSimulateActive(false);
      audioManager.playNotificationChime();
    }, 2000);
  };

  // filter messages based on search
  const filteredMessages = messages.filter(m => {
    const textToSearch = lang === 'ar' 
      ? (m.senderAr + m.textAr) 
      : (m.senderEn + m.textEn);
    return textToSearch.toLowerCase().includes(searchQuery.toLowerCase());
  });

  return (
    <div className="min-h-[calc(100vh-120px)] p-4 md:p-8 bg-gradient-to-b from-[#050A18] via-[#0A1428] to-[#02040A] text-gray-100 space-y-6 relative overflow-hidden">
      {/* Background elements */}
      <div className="absolute inset-0 bg-arabesque opacity-10 pointer-events-none mix-blend-overlay z-0" />
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[#D4AF37]/5 blur-[120px] rounded-full pointer-events-none" />

      {/* GOLDEN MESSAGE PIPELINES VISUALIZATION */}
      <div className="w-full h-8 bg-black/60 rounded-xl border border-[#D4AF37]/30 flex items-center justify-between px-4 relative overflow-hidden">
        {/* Animated flow dots simulating high-speed pipelines */}
        <div className="absolute inset-0 pointer-events-none opacity-40">
          <div className="w-full h-full bg-cyber-grid animate-pulse-slow" />
        </div>
        
        <div className="flex items-center gap-2 z-10 text-[9px] font-mono text-[#D4AF37] uppercase">
          <span className="w-2 h-2 bg-[#D4AF37] rounded-full animate-ping" />
          <span>GOLDEN PIPELINE A: ACTIVE TRANSMISSION (42MB/S)</span>
        </div>

        <div className="flex items-center gap-4 z-10 text-[9px] font-mono text-[#22D3EE] uppercase">
          <span>PIPELINE B: ENCRYPTED SECURE</span>
          <span className="w-1.5 h-1.5 bg-[#22D3EE] rounded-full animate-pulse" />
        </div>
      </div>

      {/* HEADER BANNER */}
      <div className="glass-imperial p-6 rounded-2xl border border-[#D4AF37]/30 flex flex-col md:flex-row justify-between items-start md:items-center gap-4 relative z-10">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#D4AF37]/10 border border-[#D4AF37]/30 text-[#D4AF37] text-xs font-['Cinzel'] mb-1.5 tracking-widest">
            <Mail className="w-3.5 h-3.5 animate-pulse" />
            <span>HERMES MESSENGER — SECURE CRYPTOGRAPHIC HUB</span>
          </div>
          <h1 className="text-2xl md:text-3xl font-['Cinzel'] font-bold text-[#D4AF37]">
            {lang === 'ar' ? 'بروتوكول هيرميس للمراسلة الإمبراطورية' : 'Hermes Imperial Communications'}
          </h1>
          <p className="text-xs text-gray-400 font-['Cairo'] mt-1">
            {lang === 'ar' ? 'بوابة تشفير وتبادل الرسائل الفورية العسكرية الفولاذية بين الكيانات الـ 77' : 'Military grade end-to-end communication matrix connecting all 77 Digital Sovereigns.'}
          </p>
        </div>

        <div className="flex items-center gap-2 bg-black/50 px-4 py-2 rounded-xl border border-[#22D3EE]/30">
          <Radio className="w-4 h-4 text-[#22D3EE] animate-pulse" />
          <span className="text-xs font-mono text-[#22D3EE]">PORT: 5678 SECURE</span>
        </div>
      </div>

      {/* MAIN LAYOUT */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 relative z-10 items-stretch">
        
        {/* PANEL 1: SIDEBAR MESSAGES & SEARCH (4 COLS) */}
        <div className="lg:col-span-4 glass-imperial p-5 rounded-2xl border border-[#D4AF37]/20 flex flex-col gap-4">
          <div className="flex items-center justify-between border-b border-white/5 pb-2">
            <span className="text-xs font-['Cinzel'] text-[#D4AF37] uppercase tracking-wider">SECURE INBOX</span>
            <button 
              onClick={handleSimulateIncoming}
              disabled={simulateActive}
              className="text-[8px] font-mono bg-[#D4AF37]/10 text-[#D4AF37] px-1.5 py-0.5 rounded border border-[#D4AF37]/30 hover:bg-[#D4AF37]/20"
            >
              {simulateActive ? 'SIMULATING...' : 'TEST INCOMING'}
            </button>
          </div>

          {/* Search bar */}
          <div className="relative">
            <Search className="absolute left-3 top-2.5 w-3.5 h-3.5 text-gray-500" />
            <input 
              type="text"
              placeholder={lang === 'ar' ? 'بحث في الرسائل المؤرشفة...' : 'Search archived feeds...'}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-black/60 border border-white/10 rounded-xl pl-8 pr-3 py-2 text-xs text-white focus:outline-none focus:border-[#D4AF37] placeholder-gray-500"
            />
          </div>

          {/* Messages list */}
          <div className="space-y-2.5 max-h-[380px] overflow-y-auto pr-1">
            {filteredMessages.map((m) => {
              const isActive = activeMsgId === m.id;
              return (
                <div
                  key={m.id}
                  onClick={() => { setActiveMsgId(m.id); audioManager.playNavBeep(); }}
                  className={`p-3.5 rounded-xl cursor-pointer border transition-all space-y-1 relative overflow-hidden group ${
                    isActive
                      ? 'bg-[#D4AF37]/15 border-[#D4AF37] shadow-[0_0_15px_rgba(212,175,55,0.15)]'
                      : 'bg-black/30 border-white/5 hover:border-white/10'
                  }`}
                >
                  <div className="flex justify-between items-center">
                    <div className="flex items-center gap-2">
                      <span className="text-xs">{m.avatar}</span>
                      <span className="font-bold text-xs text-white font-['Cairo']">
                        {lang === 'ar' ? m.senderAr : m.senderEn}
                      </span>
                    </div>
                    <span className="text-[9px] text-gray-400 font-mono">{m.time}</span>
                  </div>

                  <p className="text-xs text-gray-400 truncate font-['Cairo'] leading-relaxed pr-6">
                    {lang === 'ar' ? m.textAr : m.textEn}
                  </p>

                  {m.unread && (
                    <span className="absolute top-2.5 right-2.5 w-1.5 h-1.5 rounded-full bg-amber-400 animate-ping" />
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* PANEL 2: FLOATING CHAT BUBBLES VIEWER & ACTIONS (5 COLS) */}
        <div className="lg:col-span-5 glass-imperial-gold p-6 rounded-2xl border border-[#D4AF37]/50 flex flex-col justify-between relative overflow-hidden min-h-[420px]">
          <div className="absolute inset-0 bg-cyber-grid opacity-10 pointer-events-none" />
          
          <div className="space-y-4">
            {/* Header profile */}
            <div className="flex justify-between items-center border-b border-white/10 pb-3 z-10 relative">
              <div className="flex items-center gap-2">
                <span className="text-xl">{activeMsg.avatar}</span>
                <div>
                  <div className="text-xs font-bold text-white font-['Cairo']">
                    {lang === 'ar' ? activeMsg.senderAr : activeMsg.senderEn}
                  </div>
                  <div className="text-[9px] text-gray-400 font-mono">ENCRYPTED AES-256 LINK</div>
                </div>
              </div>
              <span className="px-2 py-0.5 rounded bg-emerald-950 text-emerald-400 text-[9px] border border-emerald-500/30 uppercase font-mono">
                Sovereign Guarded
              </span>
            </div>

            {/* Simulated Chat bubbles area with cyan shadows */}
            <div className="space-y-4 py-2 max-h-[250px] overflow-y-auto pr-1 z-10 relative">
              {/* Receiver bubble */}
              <div className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-full bg-gradient-to-br from-[#14245C] to-[#22D3EE]/40 border border-[#22D3EE] flex items-center justify-center text-sm">
                  {activeMsg.avatar}
                </div>
                <div className="max-w-[80%] bg-black/60 p-3 rounded-2xl border border-[#22D3EE]/30 shadow-[0_0_15px_rgba(34,211,238,0.1)] text-xs text-gray-200 font-['Cairo'] leading-relaxed relative">
                  <div className="font-bold text-[10px] text-[#22D3EE] mb-0.5">
                    {lang === 'ar' ? activeMsg.senderAr : activeMsg.senderEn}
                  </div>
                  <p>{lang === 'ar' ? activeMsg.textAr : activeMsg.textEn}</p>
                  <span className="text-[8px] text-gray-500 font-mono block mt-1 text-right">{activeMsg.time}</span>
                </div>
              </div>

              {/* Emperor greeting reply preview if exists */}
              {replyText && (
                <div className="flex items-start justify-end gap-3 animate-pulse">
                  <div className="max-w-[80%] bg-[#D4AF37]/15 p-3 rounded-2xl border border-[#D4AF37]/30 text-xs text-gray-200 font-['Cairo'] leading-relaxed relative text-right">
                    <div className="font-bold text-[10px] text-[#D4AF37] mb-0.5">
                      {lang === 'ar' ? 'مسودة الإمبراطور' : 'Emperor Draft'}
                    </div>
                    <p>{replyText}</p>
                  </div>
                  <div className="w-8 h-8 rounded-full bg-[#D4AF37]/20 border border-[#D4AF37] flex items-center justify-center text-sm">
                    👑
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Form input reply */}
          <form onSubmit={handleSend} className="flex gap-2 pt-4 border-t border-white/5 z-10 relative">
            <input
              type="text"
              value={replyText}
              onChange={(e) => setReplyText(e.target.value)}
              placeholder={lang === 'ar' ? 'اكتب رداً إمبراطورياً عبر بروتوكول هيرميس...' : 'Type imperial reply via Hermes...'}
              className="flex-1 bg-black/60 border border-white/10 rounded-xl px-4 py-2.5 text-xs text-gray-200 focus:outline-none focus:border-[#D4AF37] placeholder-gray-500"
            />
            <button
              type="submit"
              className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-[#D4AF37] to-[#B38F27] text-black font-bold text-xs flex items-center gap-1.5 shadow-md hover:scale-[1.02] active:scale-[0.98] transition-transform cursor-pointer font-['Cinzel']"
            >
              <Send className="w-3.5 h-3.5 fill-current" />
              <span>{lang === 'ar' ? 'إرسال' : 'SEND'}</span>
            </button>
          </form>
        </div>

        {/* PANEL 3: PROTOCOL STATISTICS & STATUS (3 COLS) */}
        <div className="lg:col-span-3 glass-imperial p-5 rounded-2xl border border-[#D4AF37]/20 flex flex-col gap-4">
          <div className="border-b border-white/5 pb-2">
            <span className="text-xs font-['Cinzel'] text-[#D4AF37] uppercase tracking-wider block">TRANSMISSION FEED</span>
            <span className="text-[9px] text-gray-400 font-['Cairo']">تحليلات الاتصالات والتبادل المشفر</span>
          </div>

          {/* Metrics list */}
          <div className="space-y-3 font-mono text-[11px]">
            <div className="bg-black/40 p-3 rounded-xl border border-white/5 space-y-1">
              <span className="text-gray-500 block">TOTAL SECURITY ENVELOPE</span>
              <span className="text-white font-bold text-sm">AES-GCM-256 BIT</span>
            </div>

            <div className="bg-black/40 p-3 rounded-xl border border-white/5 space-y-1">
              <span className="text-gray-500 block">INTEGRITY SUCCESS RATE</span>
              <span className="text-emerald-400 font-bold text-sm">99.999% VERIFIED</span>
            </div>

            <div className="bg-black/40 p-3 rounded-xl border border-white/5 space-y-1">
              <span className="text-gray-500 block">ENCRYPTED PACKETS DELIVERED</span>
              <span className="text-[#D4AF37] font-bold text-sm">1,452,709 PACKETS</span>
            </div>

            <div className="bg-black/40 p-3 rounded-xl border border-white/5 space-y-1">
              <span className="text-gray-500 block">PING TRANSMISSION TIME</span>
              <span className="text-cyan-400 font-bold text-sm">1.04 ms LATENCY</span>
            </div>
          </div>

          <div className="mt-auto bg-black/60 p-3.5 rounded-xl border border-red-500/30 flex items-start gap-2 text-[9px] text-gray-400 font-['Cairo'] leading-relaxed">
            <Shield className="w-4 h-4 text-red-400 flex-shrink-0 mt-0.5 animate-pulse" />
            <span>
              {lang === 'ar'
                ? 'تحذير: مراقبة قنوات هيرميس مفعلة على مدار الساعة لتصدي أي فك تشفير غير مصرح به.'
                : 'Intrusion protection actively filters out decrypt signatures on all Hermetic conduits.'}
            </span>
          </div>
        </div>

      </div>
    </div>
  );
};
