import React, { useState, useEffect, useRef } from 'react';
import { ModuleId } from '../types';
import { Crown, Shield, Globe, Cpu, Database, DollarSign, Activity, Settings, UserCheck, Bell, Search, Mic, MicOff, Radio, Sparkles, Zap, Lock, Unlock, Key } from 'lucide-react';
import { audioManager } from '../utils/audio';

interface TopNavBarProps {
  currentModule: ModuleId;
  onSelectModule: (module: ModuleId) => void;
  lang: 'ar' | 'en';
  onToggleLang: () => void;
  theme: string;
  onOpenCommandPalette?: () => void;
}

export const TopNavBar: React.FC<TopNavBarProps> = ({
  currentModule,
  onSelectModule,
  lang,
  onToggleLang,
  theme,
  onOpenCommandPalette,
}) => {
  const [libyaTime, setLibyaTime] = useState<string>('');
  const [isListening, setIsListening] = useState(false);
  const [voiceTranscript, setVoiceTranscript] = useState<string>('');
  const [voiceFeedback, setVoiceFeedback] = useState<string | null>(null);
  const [sovereignEnergy, setSovereignEnergy] = useState<number>(94);

  const [loyaltyToken, setLoyaltyToken] = useState(() => {
    return localStorage.getItem('imperial_loyalty_token') || 'ABSOLUTE_UNBREAKABLE_ETERNAL';
  });
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [tempToken, setTempToken] = useState(loyaltyToken);

  const handleSaveToken = () => {
    localStorage.setItem('imperial_loyalty_token', tempToken);
    setLoyaltyToken(tempToken);
    setShowAuthModal(false);
    audioManager.playNotificationChime();
    window.location.reload();
  };

  const navRef = useRef<HTMLElement>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [startX, setStartX] = useState(0);
  const [scrollLeft, setScrollLeft] = useState(0);
  const [hasDragged, setHasDragged] = useState(false);

  const handleMouseDown = (e: React.MouseEvent) => {
    if (!navRef.current) return;
    setIsDragging(true);
    setHasDragged(false);
    setStartX(e.pageX - navRef.current.offsetLeft);
    setScrollLeft(navRef.current.scrollLeft);
  };

  const handleMouseLeave = () => {
    setIsDragging(false);
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDragging || !navRef.current) return;
    e.preventDefault();
    const x = e.pageX - navRef.current.offsetLeft;
    const walk = (x - startX) * 2;
    if (Math.abs(walk) > 10) setHasDragged(true);
    navRef.current.scrollLeft = scrollLeft - walk;
  };

  const handleNavClick = (e: React.MouseEvent, moduleId: ModuleId) => {
    if (hasDragged) {
      e.preventDefault();
      e.stopPropagation();
      return;
    }
    onSelectModule(moduleId);
    audioManager.playNavBeep();
  };

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      const options: Intl.DateTimeFormatOptions = {
        timeZone: 'Africa/Tripoli',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: false,
      };
      setLibyaTime(new Intl.DateTimeFormat('en-GB', options).format(now));
    };
    updateTime();
    const interval = setInterval(updateTime, 1000);

    // Fluctuate Sovereign Energy
    const energyInterval = setInterval(() => {
      setSovereignEnergy((prev) => Math.max(88, Math.min(99, +(prev + (Math.random() * 4 - 2)).toFixed(0))));
    }, 4000);

    return () => {
      clearInterval(interval);
      clearInterval(energyInterval);
    };
  }, []);

  const toggleVoiceListening = () => {
    if (isListening) {
      setIsListening(false);
      setVoiceTranscript('');
    } else {
      setIsListening(true);
      setVoiceTranscript(lang === 'ar' ? 'جاري الاستماع للأمر الصوتي الإمبراطوري...' : 'Listening for imperial voice command...');
      
      const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
      if (SpeechRecognition) {
        try {
          const recognition = new SpeechRecognition();
          recognition.lang = lang === 'ar' ? 'ar-LY' : 'en-US';
          recognition.interimResults = false;
          recognition.maxAlternatives = 1;

          recognition.onresult = (event: any) => {
            const transcript = event.results[0][0].transcript;
            setVoiceTranscript(transcript);
            processVoiceCommand(transcript);
          };

          recognition.onerror = (e: any) => {
            console.warn('Speech recognition error, using backup controller:', e);
            simulateVoiceCommandFallback();
          };

          recognition.onend = () => {
            // Keep active for a moment if we are processing, otherwise close
          };

          recognition.start();
        } catch (err) {
          console.error(err);
          simulateVoiceCommandFallback();
        }
      } else {
        simulateVoiceCommandFallback();
      }
    }
  };

  const simulateVoiceCommandFallback = () => {
    setTimeout(() => {
      const sampleCommandsAr = ['افتح جناح التحكم', 'الكيانات السبعين', 'النماذج الذكية', 'الاستراتيجية الإمبراطورية', 'خلاط الأصوات', 'السيادة'];
      const sampleCommandsEn = ['open control', 'show sovereigns', 'open settings', 'strategic overview', 'nexus core'];
      const list = lang === 'ar' ? sampleCommandsAr : sampleCommandsEn;
      const chosen = list[Math.floor(Math.random() * list.length)];
      setVoiceTranscript(chosen);
      processVoiceCommand(chosen);
    }, 2000);
  };

  const processVoiceCommand = (cmd: string) => {
    const text = cmd.toLowerCase().trim();
    let targetModule: ModuleId | null = null;
    let feedback = '';

    // Advanced modular matching engine
    if (text.includes('تحكم') || text.includes('control') || text.includes('جناح التحكم')) {
      targetModule = 'control';
      feedback = lang === 'ar' ? 'تم تنفيذ الأمر: الانتقال لجناح التحكم' : 'Executing: Opening Control Center';
    } else if (text.includes('نماذج') || text.includes('model') || text.includes('ذكاء')) {
      targetModule = 'models';
      feedback = lang === 'ar' ? 'تم تنفيذ الأمر: فتح نماذج الذكاء الاصطناعي' : 'Executing: Opening AI Models Hub';
    } else if (text.includes('مرصاد') || text.includes('forensic') || text.includes('تحقيق') || text.includes('جنائي')) {
      targetModule = 'forensics';
      feedback = lang === 'ar' ? 'تم تنفيذ الأمر: فتح المرصاد الجنائي' : 'Executing: Opening Almirsad Forensics';
    } else if (text.includes('عرش') || text.includes('throne') || text.includes('البوابة') || text.includes('الرئيسية')) {
      targetModule = 'entrance';
      feedback = lang === 'ar' ? 'تم تنفيذ الأمر: قاعة العرش الإمبراطوري' : 'Executing: Returning to Imperial Throne';
    } else if (text.includes('سيادة') || text.includes('nexus') || text.includes('رابط') || text.includes('نظام')) {
      targetModule = 'nexus';
      feedback = lang === 'ar' ? 'تم تنفيذ الأمر: صرح السيادة المشترك' : 'Executing: Accessing Sovereign Nexus';
    } else if (text.includes('استراتيج') || text.includes('overview') || text.includes('مخطط') || text.includes('تحليل')) {
      targetModule = 'overview';
      feedback = lang === 'ar' ? 'تم تنفيذ الأمر: لوحة التحكم الاستراتيجية' : 'Executing: Accessing Strategic Overview';
    } else if (text.includes('كيان') || text.includes('entities') || text.includes('سفر') || text.includes('سبعين') || text.includes('collective')) {
      targetModule = 'collective';
      feedback = lang === 'ar' ? 'تم تنفيذ الأمر: استعراض مصفوفة الـ 77 سيادياً' : 'Executing: Opening 77 Sovereign Entities';
    } else if (text.includes('ثروة') || text.includes('wealth') || text.includes('خزينة') || text.includes('المال')) {
      targetModule = 'wealth';
      feedback = lang === 'ar' ? 'تم تنفيذ الأمر: خزينة الثروة الإمبراطورية' : 'Executing: Opening Imperial Treasury';
    } else if (text.includes('إعداد') || text.includes('setting') || text.includes('أصوات') || text.includes('mixer')) {
      targetModule = 'settings';
      feedback = lang === 'ar' ? 'تم تنفيذ الأمر: الإعدادات وخلاط الصوت الإمبراطوري' : 'Executing: Loading Imperial Settings';
    } else if (text.includes('أرشيف') || text.includes('archive') || text.includes('سجلات')) {
      targetModule = 'archive';
      feedback = lang === 'ar' ? 'تم تنفيذ الأمر: أرشيف السجلات الإمبراطورية' : 'Executing: Loading Imperial Archive Vault';
    } else if (text.includes('دردش') || text.includes('chat') || text.includes('الوزير')) {
      targetModule = 'chat';
      feedback = lang === 'ar' ? 'تم تنفيذ الأمر: الاتصال المباشر مع الوزير الرقمي' : 'Executing: Calling Digital Vizier';
    } else {
      feedback = lang === 'ar' ? `تم استيعاب الأمر الصوتي: "${cmd}"` : `Direct voice input captured: "${cmd}"`;
    }

    setVoiceFeedback(feedback);
    audioManager.playActionPulse();
    setTimeout(() => {
      setIsListening(false);
      setVoiceFeedback(null);
      if (targetModule) {
        onSelectModule(targetModule);
      }
    }, 1800);
  };

  const navItems = [
    { id: 'entrance', labelAr: 'العرش', labelEn: 'Throne', icon: <Crown className="w-4 h-4" /> },
    { id: 'nexus', labelAr: 'السيادة', labelEn: 'Nexus', icon: <Sparkles className="w-4 h-4" /> },
    { id: 'control', labelAr: 'التحكم', labelEn: 'Control', icon: <Cpu className="w-4 h-4" /> },
    { id: 'integrations', labelAr: 'التكامل', labelEn: 'Integrations', icon: <Zap className="w-4 h-4" /> },
    { id: 'overview', labelAr: 'الاستراتيجية', labelEn: 'Overview', icon: <Activity className="w-4 h-4" /> },
    { id: 'collective', labelAr: 'الـ 77', labelEn: '77 Sovereigns', icon: <UserCheck className="w-4 h-4" /> },
    { id: 'models', labelAr: 'النماذج', labelEn: 'Models', icon: <Database className="w-4 h-4" /> },
    { id: 'wealth', labelAr: 'الثروة', labelEn: 'Treasury', icon: <DollarSign className="w-4 h-4" /> },
    { id: 'forensics', labelAr: 'المرصاد', labelEn: 'Almirsad', icon: <Shield className="w-4 h-4" /> },
    { id: 'settings', labelAr: 'الإعدادات', labelEn: 'Settings', icon: <Settings className="w-4 h-4" /> },
  ];

  // SVG Gauge calculations
  const radius = 16;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (sovereignEnergy / 100) * circumference;

  return (
    <header className="sticky top-0 z-40 bg-[#050A18]/90 backdrop-blur-xl border-b border-[#D4AF37]/30 px-4 py-2.5 flex flex-col md:flex-row items-center justify-between gap-4 shadow-[0_4px_30px_rgba(0,0,0,0.8)]">
      {/* Left Brand & Module Navigator */}
      <div className="flex items-center gap-3 overflow-x-auto w-full md:w-auto pb-2 md:pb-0 scrollbar-none">
        <div className="flex items-center gap-2.5 px-3 py-1.5 rounded-xl bg-gradient-to-r from-[#D4AF37]/20 to-[#14245C]/40 border border-[#D4AF37]/40 shadow-[0_0_15px_rgba(212,175,55,0.2)] flex-shrink-0">
          <Crown className="w-5 h-5 text-[#D4AF37] animate-pulse" />
          <div>
            <h1 className="font-['Cinzel'] font-bold text-xs text-[#D4AF37] tracking-wider">AL-MUIZZ</h1>
            <p className="text-[9px] text-[#22D3EE] font-mono">EMPIRE v7.0</p>
          </div>
        </div>

        {/* Sovereign Energy Circular Gauge Indicator */}
        <div className="hidden xl:flex items-center gap-2 px-2.5 py-1 rounded-xl bg-black/50 border border-white/10" title="Sovereign Energy Grid Level">
          <div className="relative w-9 h-9 flex items-center justify-center">
            <svg className="w-full h-full transform -rotate-90">
              <circle
                cx="18"
                cy="18"
                r={radius}
                stroke="currentColor"
                strokeWidth="3"
                className="text-gray-800"
                fill="transparent"
              />
              <circle
                cx="18"
                cy="18"
                r={radius}
                stroke="currentColor"
                strokeWidth="3"
                className="text-[#D4AF37] transition-all duration-1000 ease-out"
                fill="transparent"
                strokeDasharray={circumference}
                strokeDashoffset={strokeDashoffset}
                strokeLinecap="round"
              />
            </svg>
            <span className="absolute text-[9px] font-mono font-bold text-[#D4AF37]">{sovereignEnergy}%</span>
          </div>
          <div className="flex flex-col">
            <span className="text-[9px] text-gray-400 font-['Cairo']">طاقة السيادة</span>
            <span className="text-[10px] font-mono text-emerald-400 font-bold">OPTIMAL</span>
          </div>
        </div>

        {/* Nav Tabs - 3D Imperial Buttons */}
        <nav
          ref={navRef}
          onMouseDown={handleMouseDown}
          onMouseLeave={handleMouseLeave}
          onMouseUp={handleMouseUp}
          onMouseMove={handleMouseMove}
          className="perspective-1000 transform-gpu flex items-center gap-1.5 bg-gradient-to-b from-[#0A1228] via-[#070E22] to-[#040814] p-1.5 rounded-xl border border-[#D4AF37]/40 shadow-[0_10px_30px_rgba(0,0,0,0.8),inset_0_1px_2px_rgba(255,255,255,0.2)] transition-all duration-300 overflow-x-auto hide-scrollbar touch-pan-x cursor-grab active:cursor-grabbing max-w-full"
        >
          {navItems.map((item) => {
            const isActive = currentModule === item.id;
            return (
              <button
                key={item.id}
                onClick={(e) => handleNavClick(e, item.id as ModuleId)}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-['Cairo'] transition-all transform-gpu whitespace-nowrap ${
                  isActive
                    ? 'bg-gradient-to-r from-[#D4AF37] via-[#FFD700] to-[#D4AF37] text-[#050A18] font-bold shadow-[0_4px_15px_rgba(212,175,55,0.6),inset_0_1px_1px_rgba(255,255,255,0.8)] scale-105 -translate-y-0.5'
                    : 'text-gray-300 hover:text-white hover:bg-white/10 hover:shadow-[0_4px_12px_rgba(0,0,0,0.5),inset_0_1px_1px_rgba(255,255,255,0.1)] hover:-translate-y-0.2'
                }`}
              >
                {item.icon}
                <span className="hidden sm:inline">{lang === 'ar' ? item.labelAr : item.labelEn}</span>
              </button>
            );
          })}
        </nav>
      </div>

      {/* Right Controls: Voice Assistant, Time, Sovereign Access, Language */}
      <div className="flex items-center gap-3">
        {/* Unified Auth Loyalty Token status */}
        <button
          onClick={() => { setShowAuthModal(true); setTempToken(loyaltyToken); audioManager.playActionPulse(); }}
          className={`p-2 rounded-xl transition-all flex items-center gap-1.5 relative overflow-hidden glass-imperial imperial-corners border text-xs font-mono font-semibold ${
            loyaltyToken === 'ABSOLUTE_UNBREAKABLE_ETERNAL'
              ? 'border-emerald-500/50 text-emerald-400 hover:border-emerald-500'
              : 'border-red-500/50 text-red-400 hover:border-red-500 animate-pulse shadow-[0_0_10px_rgba(239,68,68,0.4)]'
          }`}
          title="Imperial Loyalty Token / رمز الولاء الإمبراطوري"
        >
          <div className="absolute inset-0 bg-noise opacity-10"></div>
          {loyaltyToken === 'ABSOLUTE_UNBREAKABLE_ETERNAL' ? (
            <>
              <Unlock className="w-3.5 h-3.5 relative z-10" />
              <span className="hidden lg:inline relative z-10 text-[9px]">SECURE</span>
            </>
          ) : (
            <>
              <Lock className="w-3.5 h-3.5 relative z-10" />
              <span className="hidden lg:inline relative z-10 text-[9px] animate-pulse">UNSECURED</span>
            </>
          )}
        </button>

        {/* Voice Command Button */}
        <button
          onClick={toggleVoiceListening}
          className={`p-2 rounded-xl transition-all flex items-center gap-2 relative overflow-hidden glass-imperial imperial-corners ${
            isListening
              ? 'border-red-500 text-red-400 shadow-[0_0_20px_rgba(244,63,94,0.5)] animate-pulse'
              : 'border-[#22D3EE]/40 text-[#22D3EE] hover:border-[#22D3EE]'
          }`}
          title="Sovereign Voice Command / الأوامر الصوتية"
        >
          <div className="absolute inset-0 bg-noise opacity-10"></div>
          {isListening ? <MicOff className="w-4 h-4 relative z-10" /> : <Mic className="w-4 h-4 relative z-10" />}
        </button>

        {/* Libya Imperial Time */}
        <div className="hidden sm:flex flex-col items-end px-3 py-1 rounded-xl bg-black/60 border border-white/5 backdrop-blur-md shadow-inner">
          <div className="text-[9px] text-gray-500 font-['Cairo'] uppercase tracking-widest">توقيت ليبيا الرسمي</div>
          <div className="text-xs font-mono font-bold text-[#D4AF37] tracking-wider">{libyaTime || '14:35:22'} UTC+2</div>
        </div>

        {/* Sovereign Access Button */}
        <button
          onClick={() => { onSelectModule('entrance'); audioManager.playNavBeep(); }}
          className="relative group px-4 py-1.5 rounded-xl bg-gradient-to-r from-[#D4AF37] via-[#FFD700] to-[#D4AF37] text-[#050A18] font-bold text-xs font-['Cinzel'] shadow-[0_0_20px_rgba(212,175,55,0.4)] hover:shadow-[0_0_30px_rgba(212,175,55,0.7)] transition-all transform hover:-translate-y-0.5 flex items-center gap-2 overflow-hidden"
        >
          <div className="absolute inset-0 bg-[linear-gradient(45deg,transparent_25%,rgba(255,255,255,0.4)_50%,transparent_75%)] bg-[length:250%_250%,100%_100%] animate-[shimmer_2s_infinite] pointer-events-none" />
          <Crown className="w-3.5 h-3.5 text-[#050A18] relative z-10" />
          <span className="relative z-10 tracking-wider">SOVEREIGN</span>
        </button>

        {/* Command Palette Trigger */}
        <button
          onClick={() => { if (onOpenCommandPalette) onOpenCommandPalette(); audioManager.playActionPulse(); }}
          className="p-2 rounded-xl glass-imperial imperial-corners text-[#D4AF37] hover:text-white transition-all flex items-center gap-1.5 text-xs font-mono relative overflow-hidden"
          title="Command Palette (Ctrl+K)"
        >
          <div className="absolute inset-0 bg-noise opacity-10"></div>
          <Search className="w-3.5 h-3.5 relative z-10" />
          <span className="hidden md:inline relative z-10 text-[10px] bg-black/40 px-1.5 py-0.5 rounded border border-white/10">⌘K</span>
        </button>

        {/* Language Toggle */}
        <button
          onClick={onToggleLang}
          className="px-2.5 py-1.5 rounded-xl glass-imperial imperial-corners text-[#22D3EE] text-xs font-bold transition-all relative overflow-hidden"
          title="Switch Language / تبديل اللغة"
        >
           <div className="absolute inset-0 bg-noise opacity-10"></div>
          <span className="relative z-10">{lang === 'ar' ? 'EN' : 'عربي'}</span>
        </button>
      </div>

      {/* Voice Assistant Waveform Overlay Modal */}
      {isListening && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-6 animate-fade-in">
          <div className="relative max-w-md w-full glass-imperial p-8 rounded-3xl border-2 border-[#22D3EE]/60 shadow-[0_0_50px_rgba(34,211,238,0.4)] text-center space-y-6">
            <div className="w-20 h-20 rounded-full bg-[#22D3EE]/20 border-2 border-[#22D3EE] mx-auto flex items-center justify-center text-[#22D3EE] animate-pulse shadow-[0_0_30px_rgba(34,211,238,0.6)]">
              <Mic className="w-10 h-10 animate-bounce" />
            </div>

            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#22D3EE]/10 border border-[#22D3EE]/30 text-[#22D3EE] text-xs font-['Cinzel'] mb-2">
                <Radio className="w-3 h-3 animate-ping" />
                <span>VOICE COMMAND LISTENER ACTIVE</span>
              </div>
              <h2 className="text-xl font-['Cinzel'] font-bold text-[#22D3EE]">
                {lang === 'ar' ? 'استماع للأمر الصوتي الإمبراطوري' : 'Listening for Voice Directive'}
              </h2>
              <p className="text-xs text-gray-400 font-['Cairo'] mt-1">
                {lang === 'ar' ? 'قل أمراً مثل: (التحكم)، (النماذج)، (المرصاد)، أو (العرش)' : 'Speak a command like: (Control), (Models), (Forensics), or (Throne)'}
              </p>
            </div>

            <div className="flex items-center justify-center gap-1.5 h-12 my-4">
              {[40, 70, 100, 60, 85, 45, 90, 75, 50, 95, 60, 80].map((h, i) => (
                <div
                  key={i}
                  className="w-1.5 bg-gradient-to-t from-[#22D3EE] to-[#D4AF37] rounded-full animate-pulse"
                  style={{
                    height: `${h}%`,
                    animationDelay: `${i * 0.1}s`,
                    animationDuration: '0.8s',
                  }}
                />
              ))}
            </div>

            <div className="bg-black/60 p-4 rounded-xl border border-[#22D3EE]/30 text-xs font-mono text-[#22D3EE] min-h-[50px] flex items-center justify-center">
              {voiceFeedback || voiceTranscript}
            </div>

            <button
              onClick={() => setIsListening(false)}
              className="w-full py-3 rounded-xl bg-gradient-to-r from-[#22D3EE] to-[#06B6D4] text-[#050A18] font-bold text-xs font-['Cinzel'] shadow-lg hover:scale-105 transition-transform"
            >
              {lang === 'ar' ? 'إنهاء الاستماع' : 'DISMISS LISTENER'}
            </button>
          </div>
        </div>
      )}

      {/* Unified Auth Configuration Modal */}
      {showAuthModal && (
        <div className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-4 animate-fade-in">
          <div className="relative max-w-md w-full glass-imperial p-6 md:p-8 rounded-3xl border-2 border-[#D4AF37]/50 shadow-[0_0_50px_rgba(212,175,55,0.3)] text-left space-y-6">
            <div className="flex items-center justify-between border-b border-white/10 pb-4">
              <div className="flex items-center gap-2.5">
                <Key className="w-5 h-5 text-[#D4AF37] animate-pulse" />
                <h2 className="text-lg font-['Cinzel'] font-bold text-white tracking-wide">
                  {lang === 'ar' ? 'بوابة التحقق الإمبراطورية' : 'Sovereign Auth Lock'}
                </h2>
              </div>
              <button
                onClick={() => setShowAuthModal(false)}
                className="text-gray-400 hover:text-white transition-colors text-sm font-mono"
              >
                ✕
              </button>
            </div>

            <div className="space-y-4">
              <p className="text-xs text-gray-300 font-['Cairo'] leading-relaxed">
                {lang === 'ar'
                  ? 'يجب توفير مفتاح الولاء الإمبراطوري للوصول الكامل إلى بوابات Odysseus و JCode Terminal. بدون هذا الرمز، سيتم حظر جميع واجهات برمجة التطبيقات لأسباب أمنية.'
                  : 'You must provide the Imperial Loyalty Token to unlock full system capabilities. Without this valid token, all API calls are strictly restricted and fallback systems will be engaged.'}
              </p>

              <div className="space-y-2">
                <label className="text-[10px] text-[#22D3EE] font-mono tracking-wider block uppercase">
                  {lang === 'ar' ? 'رمز الولاء الحالي (X-Loyalty-Token)' : 'Loyalty Token Key'}
                </label>
                <div className="relative">
                  <input
                    type="password"
                    value={tempToken}
                    onChange={(e) => setTempToken(e.target.value)}
                    placeholder="Enter Token..."
                    className="w-full bg-black/60 border border-[#D4AF37]/40 rounded-xl px-4 py-3 text-xs font-mono text-[#D4AF37] focus:outline-none focus:border-[#22D3EE] transition-all"
                  />
                </div>
              </div>

              <div className="bg-black/50 p-3 rounded-xl border border-white/5 space-y-1">
                <div className="flex justify-between text-[10px] font-mono">
                  <span className="text-gray-400">Required Key:</span>
                  <span className="text-[#D4AF37] font-bold select-all">ABSOLUTE_UNBREAKABLE_ETERNAL</span>
                </div>
                <div className="flex justify-between text-[10px] font-mono">
                  <span className="text-gray-400">System Gateway:</span>
                  <span className="text-emerald-400">Active (Port 7000)</span>
                </div>
              </div>
            </div>

            <div className="flex gap-3">
              <button
                onClick={() => setTempToken('ABSOLUTE_UNBREAKABLE_ETERNAL')}
                className="flex-1 py-2.5 rounded-xl bg-white/5 hover:bg-white/10 text-white font-semibold text-xs transition-colors border border-white/10"
              >
                {lang === 'ar' ? 'ملء تلقائي' : 'AUTO-FILL'}
              </button>
              <button
                onClick={handleSaveToken}
                className="flex-1 py-2.5 rounded-xl bg-gradient-to-r from-[#D4AF37] via-[#FFD700] to-[#D4AF37] text-[#050A18] font-bold text-xs font-['Cinzel'] shadow-lg hover:scale-[1.02] transition-all"
              >
                {lang === 'ar' ? 'تطبيق وحفظ' : 'SAVE & APPLY'}
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
