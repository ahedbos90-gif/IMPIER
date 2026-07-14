import React, { useState } from 'react';
import { 
  Shield, Flame, Lock, Zap, AlertTriangle, CheckCircle, Terminal, 
  Play, Radio, Volume2, ShieldAlert, Cpu, Crosshair, HelpCircle, Sparkles
} from 'lucide-react';
import { audioManager } from '../utils/audio';

interface FinalArsenalProps {
  lang: 'ar' | 'en';
}

interface ArsenalTool {
  id: string;
  nameEn: string;
  nameAr: string;
  descEn: string;
  descAr: string;
  category: string;
  energyLevel: number; // 0 to 100
  status: 'Ready' | 'Active' | 'Lockdown';
  color: string; // cyan, gold, red, emerald
}

export const FinalArsenal: React.FC<FinalArsenalProps> = ({ lang }) => {
  const [lockdownActive, setLockdownActive] = useState(false);
  const [incinerating, setIncinerating] = useState(false);
  const [selectedToolId, setSelectedToolId] = useState<string>('1');
  
  const [arsenalLogs, setArsenalLogs] = useState<string[]>([
    '[09:45:32] PERIMETER BREACH DETECTED / اختراق محيط مكتشف - Threat level stable',
    '[09:46:01] FIREWALL ENGAGED / جدار الحماية مفعّل - Port 5678 secure',
    '[09:47:15] THREAT NEUTRALIZED / تم تحييد التهديد بفضل المعتصم بالله',
    '[09:48:20] SYSTEM INTEGRITY VERIFIED / تم التحقق من سلامة مصفوفات الـ 77',
  ]);

  // 12 Tactical Tools of the Sovereign Arsenal
  const [tools, setTools] = useState<ArsenalTool[]>([
    { id: '1', nameEn: 'ECC', nameAr: 'وكيل تحسين الأداء', descEn: 'AI agent consciousness tuner & network optimizer.', descAr: 'تحسين وعي وكيل الذكاء الاصطناعي وموازنة أداء الشبكة الإمبراطورية.', category: 'AI AGENTS', energyLevel: 98, status: 'Active', color: 'text-[#D4AF37] border-[#D4AF37]/40 bg-[#D4AF37]/5' },
    { id: '2', nameEn: 'Ste.gg', nameAr: 'التمويه وإخفاء هيرميس', descEn: 'Digital steganography & communication camouflager.', descAr: 'التمويه الرقمي وإخفاء معلومات مراسلات هيرميس المتقدمة.', category: 'STEGANOGRAPHY', energyLevel: 85, status: 'Ready', color: 'text-[#22D3EE] border-[#22D3EE]/40 bg-[#22D3EE]/5' },
    { id: '3', nameEn: 'Social Analyzer', nameAr: 'مستكشف المنصات الاجتماعية', descEn: 'Analyzes user interactions across 1000+ social networks.', descAr: 'تحليل المنصات والبحث التلقائي لأكثر من 1000 موقع تواصل.', category: 'OSINT', energyLevel: 92, status: 'Active', color: 'text-emerald-400 border-emerald-500/40 bg-emerald-500/5' },
    { id: '4', nameEn: 'Refloow-Geo', nameAr: 'مستخرج الإحداثيات الجغرافية', descEn: 'GPS extraction & geographic forensic database system.', descAr: 'استخراج وتحديد المواقع الجغرافية GPS وتحليل الأدلة الرقمية.', category: 'FORENSICS', energyLevel: 78, status: 'Ready', color: 'text-purple-400 border-purple-500/40 bg-purple-500/5' },
    { id: '5', nameEn: 'Sherlock', nameAr: 'متقصي هويات الحسابات', descEn: 'Cross-platform username reconnaissance in 400+ hubs.', descAr: 'البحث عن أسماء المستخدمين وتقصي الهويات الرقمية عبر المنصات.', category: 'OSINT', energyLevel: 100, status: 'Active', color: 'text-[#D4AF37] border-[#D4AF37]/40 bg-[#D4AF37]/5' },
    { id: '6', nameEn: 'JailbreakBench', nameAr: 'تأمين حواجز النماذج', descEn: 'LLM guardrail auditing & jailbreak vulnerability defense.', descAr: 'اختبار وتأمين سلامة النماذج اللغوية وحمايتها من الثغرات.', category: 'SECURITY', energyLevel: 94, status: 'Active', color: 'text-red-400 border-red-500/40 bg-red-500/5' },
    { id: '7', nameEn: 'Hermes Cipher', nameAr: 'مشفر الاتصالات الفولاذي', descEn: 'AES-256 GCM quantum secure message pipeline sealer.', descAr: 'تشفير الرسائل والمراسلات بنظام AES-256 الفولاذي المقاوم للفك.', category: 'SECURITY', energyLevel: 100, status: 'Active', color: 'text-[#22D3EE] border-[#22D3EE]/40 bg-[#22D3EE]/5' },
    { id: '8', nameEn: 'Vanguard Vault', nameAr: 'مكثف متجهات ChromaDB', descEn: 'Compresses and structures RAG embeddings for 77 units.', descAr: 'ضغط وتنظيم قواعد متجهات المعرفة الـ 77 في ChromaDB.', category: 'DATABASE', energyLevel: 89, status: 'Ready', color: 'text-emerald-400 border-emerald-500/40 bg-emerald-500/5' },
    { id: '9', nameEn: 'Mercury Rail', nameAr: 'معالج تدفق الشبكات', descEn: 'Monitors real-time package injection on Hermes gateway.', descAr: 'مراقبة واعتراض الحزم وحركة المرور في بوابة هيرميس.', category: 'NETWORK', energyLevel: 72, status: 'Ready', color: 'text-purple-400 border-purple-500/40 bg-purple-500/5' },
    { id: '10', nameEn: 'Sovereign Guard', nameAr: 'بوابة مصادقة البصمة', descEn: 'Electro-biometric sovereign identity authenticator.', descAr: 'التحقق من بصمات الهوية وتفعيل مستويات ميثاق المعتصم بالله.', category: 'SECURITY', energyLevel: 95, status: 'Active', color: 'text-[#D4AF37] border-[#D4AF37]/40 bg-[#D4AF37]/5' },
    { id: '11', nameEn: 'Oasis Flow', nameAr: 'منسق نماذج Ollama', descEn: 'Orchestrates regional 18GB offline neural networks.', descAr: 'إدارة وتوجيه نماذج الذكاء الاصطناعي المحلية والموزعة.', category: 'AI AGENTS', energyLevel: 91, status: 'Active', color: 'text-[#22D3EE] border-[#22D3EE]/40 bg-[#22D3EE]/5' },
    { id: '12', nameEn: 'Odysseus Gateway', nameAr: 'مجدول المهام التلقائي', descEn: 'System-wide automated audit and background daemon.', descAr: 'مجدول المهام المتكررة والتدقيق التلقائي للأنظمة.', category: 'SYSTEM', energyLevel: 97, status: 'Active', color: 'text-emerald-400 border-emerald-500/40 bg-emerald-500/5' },
  ]);

  const selectedTool = tools.find(t => t.id === selectedToolId) || tools[0];

  const handleSystemLockdown = () => {
    setLockdownActive(true);
    audioManager.playActionPulse();
    const timestamp = new Date().toLocaleTimeString();
    setArsenalLogs((prev) => [`[${timestamp}] CRITICAL: LOCKDOWN INITIATED ACROSS ALL 12 WINGS`, ...prev]);
    
    // Set all tools to lockdown state
    setTools(prev => prev.map(t => ({ ...t, status: 'Lockdown' })));
    
    setTimeout(() => {
      setLockdownActive(false);
      setTools(prev => prev.map((t, idx) => ({ ...t, status: idx % 2 === 0 ? 'Active' : 'Ready' })));
      setArsenalLogs(prev => [`[${new Date().toLocaleTimeString()}] LOCKDOWN MUTED • RE-ESTABLISHING SECURE GATEWAY`, ...prev]);
    }, 5000);
  };

  const handleIncineration = () => {
    setIncinerating(true);
    audioManager.playActionPulse();
    const timestamp = new Date().toLocaleTimeString();
    setArsenalLogs((prev) => [`[${timestamp}] CRITICAL: DATA INCINERATION SEQUENCE ENGAGED • CACHE PURGED`, ...prev]);
    
    setTimeout(() => {
      setIncinerating(false);
      setArsenalLogs(prev => [`[${new Date().toLocaleTimeString()}] CACHE PURGE SUCCESSFUL • ZERO VULNERABILITIES REMAINING`, ...prev]);
    }, 4000);
  };

  const handleDeployTool = (id: string, name: string) => {
    audioManager.playNotificationChime();
    const timestamp = new Date().toLocaleTimeString();
    setArsenalLogs(prev => [`[${timestamp}] DEPLOYED: Sovereign tactical asset "${name}" triggered successfully.`, ...prev]);
    
    // Pulse selected tool energy level
    setTools(prev => prev.map(t => {
      if (t.id === id) {
        return { ...t, energyLevel: Math.min(100, t.energyLevel + 5) };
      }
      return t;
    }));
  };

  return (
    <div className="min-h-[calc(100vh-120px)] p-4 md:p-8 bg-[#050A18] text-gray-100 space-y-6 relative overflow-hidden">
      {/* Background Overlays */}
      <div className="absolute inset-0 bg-arabesque opacity-10 pointer-events-none mix-blend-overlay z-0" />
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[#F43F5E]/5 blur-[120px] rounded-full pointer-events-none" />

      {/* HEADER BANNER */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center glass-imperial p-6 rounded-2xl border border-[#F43F5E]/40 gap-4 relative overflow-hidden z-10">
        <div className="absolute inset-0 bg-noise opacity-10 pointer-events-none"></div>
        <div className="absolute -inset-0.5 bg-gradient-to-br from-[#F43F5E]/20 to-transparent opacity-50 rounded-2xl pointer-events-none"></div>
        
        <div className="relative z-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#F43F5E]/10 border border-[#F43F5E]/30 text-[#F43F5E] text-xs font-['Cinzel'] mb-1.5 tracking-widest animate-pulse">
            <Shield className="w-3.5 h-3.5" />
            <span>SOVEREIGN ARSENAL & 12 EMERGENCY PROTOCOLS</span>
          </div>
          <h1 className="text-2xl md:text-3xl font-['Cinzel'] font-black gold-gradient-text">
            {lang === 'ar' ? 'ترسانة الأسلحة الـ 12 السيادية النهائية' : 'The 12-Asset Final Sovereign Arsenal'}
          </h1>
          <p className="text-xs text-gray-400 font-['Cairo'] mt-1">
            {lang === 'ar' ? 'لوحة التحكم والتحميل الفوري للترسانة التكتيكية وحماية الثغرات تحت سلطة المعتصم بالله' : 'Manage tactical cybernetic utilities, deploy counter-payloads, and govern emergency self-defense measures.'}
          </p>
        </div>

        <div className="flex items-center gap-4 glass-imperial px-4 py-2.5 rounded-xl border border-[#F43F5E]/30 relative z-10">
          <div className="w-3 h-3 rounded-full bg-[#F43F5E] shadow-[0_0_10px_#F43F5E] animate-pulse" />
          <div>
            <div className="text-[9px] text-gray-500 font-mono uppercase">DEFENSE STATUS</div>
            <div className="text-sm font-bold font-mono text-[#F43F5E] tracking-wider">SECURED SHIELD ACTIVE</div>
          </div>
        </div>
      </div>

      {lockdownActive && (
        <div className="glass-imperial p-4 rounded-xl border border-red-500 bg-red-500/20 text-red-300 text-xs font-['Cairo'] flex items-center gap-3 animate-pulse relative z-10">
          <AlertTriangle className="w-5 h-5 text-red-400 flex-shrink-0 animate-bounce" />
          <span>{lang === 'ar' ? 'تنبيه طوارئ: تم تفعيل الإغلاق التام للحدود والأنظمة الإقليمية.' : 'EMERGENCY ALERT: Total regional lockdown in progress.'}</span>
        </div>
      )}

      {/* CORE 12 WEAPONS GRID & INSPECTOR LAYOUT */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 relative z-10 items-stretch">
        
        {/* PANEL 1: the 12 HEXAGONAL WEAPONS displays (8 COLS) */}
        <div className="lg:col-span-8 glass-imperial p-6 rounded-2xl border border-[#D4AF37]/30 space-y-4">
          <div className="flex justify-between items-center border-b border-white/5 pb-2">
            <h3 className="font-['Cinzel'] font-bold text-white text-base">
              {lang === 'ar' ? 'ترسانة الأسلحة الـ 12 السيادية' : '12-Asset Sovereign Armory Grid'}
            </h3>
            <span className="text-[10px] font-mono text-[#D4AF37] bg-[#D4AF37]/10 px-2 py-0.5 rounded border border-[#D4AF37]/30">
              TACTICAL ASSETS READY
            </span>
          </div>

          {/* 12 Grid Displays */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 max-h-[460px] overflow-y-auto pr-1">
            {tools.map((item) => {
              const isSelected = selectedToolId === item.id;
              const isLocked = item.status === 'Lockdown';
              return (
                <div
                  key={item.id}
                  onClick={() => { setSelectedToolId(item.id); audioManager.playNavBeep(); }}
                  className={`relative p-4 rounded-2xl border cursor-pointer transition-all flex flex-col justify-between h-32 overflow-hidden group ${
                    isSelected 
                      ? 'border-[#D4AF37] bg-[#D4AF37]/15 shadow-[0_0_20px_rgba(212,175,55,0.2)] scale-[1.02]' 
                      : 'bg-black/40 border-white/5 hover:border-[#22D3EE]/40'
                  }`}
                >
                  {/* Subtle vector grid details */}
                  <div className="absolute top-0 right-0 w-16 h-16 bg-white/5 blur-lg rounded-full pointer-events-none group-hover:scale-110 transition-transform" />
                  
                  <div className="flex justify-between items-start z-10">
                    <span className="text-[8px] font-mono text-[#22D3EE] bg-[#22D3EE]/10 px-1.5 py-0.2 rounded border border-[#22D3EE]/30">
                      {item.category}
                    </span>
                    <span className={`w-2 h-2 rounded-full ${
                      isLocked ? 'bg-red-500 animate-ping' : item.status === 'Active' ? 'bg-emerald-400 animate-pulse' : 'bg-blue-400'
                    }`} />
                  </div>

                  <div className="z-10 mt-2">
                    <div className="font-bold text-sm text-white font-mono group-hover:text-[#D4AF37] transition-colors">
                      {item.nameEn}
                    </div>
                    <div className="text-[10px] text-gray-400 font-['Cairo'] truncate mt-0.5">
                      {lang === 'ar' ? item.nameAr : item.nameEn}
                    </div>
                  </div>

                  {/* Energy level micro bar */}
                  <div className="w-full bg-gray-900 h-1 rounded-full overflow-hidden mt-2 z-10 relative">
                    <div className="bg-gradient-to-r from-[#22D3EE] to-[#D4AF37] h-full" style={{ width: `${item.energyLevel}%` }} />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* PANEL 2: TACTICAL TOOL INSPECTOR & LAUNCH ACTIONS (4 COLS) */}
        <div className="lg:col-span-4 flex flex-col gap-6">
          
          {/* Tool Inspector */}
          <div className="glass-imperial-gold p-6 rounded-2xl border border-[#D4AF37]/50 flex flex-col justify-between flex-1 space-y-6">
            <div>
              <div className="flex justify-between items-center border-b border-white/10 pb-3">
                <span className="text-[10px] font-mono text-[#D4AF37] uppercase tracking-widest">TACTICAL INSPECTOR</span>
                <span className="text-[9px] font-mono text-gray-400">ID: #{selectedTool.id}</span>
              </div>

              {/* Avatar description */}
              <div className="py-5 text-center flex flex-col items-center">
                <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-[#14245C] to-[#D4AF37]/20 border border-[#D4AF37] flex items-center justify-center mb-3">
                  <Cpu className="w-8 h-8 text-[#D4AF37]" />
                </div>
                <h3 className="text-base font-bold text-white font-mono">{selectedTool.nameEn}</h3>
                <span className="text-[10px] text-[#22D3EE] uppercase font-['Cairo'] mt-0.5 font-bold block">
                  {lang === 'ar' ? selectedTool.nameAr : selectedTool.nameEn}
                </span>
              </div>

              {/* Holographic Tool Description */}
              <p className="text-xs text-gray-300 font-['Cairo'] bg-black/60 p-4 rounded-xl border border-white/5 leading-relaxed">
                {lang === 'ar' ? selectedTool.descAr : selectedTool.descEn}
              </p>

              {/* Metrics */}
              <div className="space-y-2 mt-4 font-mono text-[10px] text-gray-400">
                <div className="flex justify-between">
                  <span>ENERGY SIGNATURE:</span>
                  <span className="text-[#D4AF37] font-bold">{selectedTool.energyLevel}% CAPACITY</span>
                </div>
                <div className="flex justify-between">
                  <span>DEPLOYMENT STATUS:</span>
                  <span className="text-emerald-400 font-bold uppercase">{selectedTool.status}</span>
                </div>
              </div>
            </div>

            <button
              onClick={() => handleDeployTool(selectedTool.id, selectedTool.nameEn)}
              disabled={selectedTool.status === 'Lockdown'}
              className="w-full py-3 rounded-xl bg-gradient-to-r from-[#D4AF37] to-[#B38F27] text-black font-bold text-xs font-['Cinzel'] tracking-widest shadow-lg hover:scale-[1.01] active:scale-[0.99] disabled:opacity-40 cursor-pointer"
            >
              LAUNCH TACTICAL PAYLOAD
            </button>
          </div>

          {/* Emergency triggers panel */}
          <div className="glass-imperial p-5 rounded-2xl border border-red-500/40 space-y-3">
            <span className="text-[10px] font-mono text-red-400 uppercase tracking-widest block border-b border-white/5 pb-1">EMERGENCY PROTOCOLS</span>
            <div className="grid grid-cols-2 gap-2">
              <button 
                onClick={handleSystemLockdown}
                className="py-2.5 rounded-xl bg-red-950/40 text-red-400 border border-red-500/50 font-bold text-[10px] font-['Cinzel'] hover:bg-red-500 hover:text-white transition-colors cursor-pointer"
              >
                LOCKDOWN
              </button>
              <button 
                onClick={handleIncineration}
                disabled={incinerating}
                className="py-2.5 rounded-xl bg-red-600 hover:bg-red-700 text-white font-bold text-[10px] font-['Cinzel'] transition-colors cursor-pointer disabled:opacity-55"
              >
                {incinerating ? 'INCINERATING...' : 'INCINERATE'}
              </button>
            </div>
          </div>

        </div>

      </div>

      {/* TACTICAL LOGS TERMINAL FEED */}
      <div className="glass-imperial p-5 rounded-2xl border border-[#D4AF37]/30 relative overflow-hidden">
        <div className="absolute inset-0 bg-noise opacity-10 pointer-events-none"></div>
        <div className="flex items-center gap-2 mb-3 text-xs font-['Cinzel'] text-[#D4AF37] relative z-10">
          <Terminal className="w-4 h-4 text-[#D4AF37] animate-pulse" />
          <span>IMPERIAL ARSENAL REAL-TIME AUDIT LOGS</span>
        </div>
        <div className="bg-black/90 p-4 rounded-xl border border-white/5 font-mono text-[11px] text-gray-300 space-y-2 max-h-32 overflow-y-auto relative z-10 shadow-inner">
          {arsenalLogs.map((log, i) => (
            <div key={i} className={`${log.includes('CRITICAL') || log.includes('INCINERATION') ? 'text-red-400 font-bold' : 'text-emerald-400'} border-b border-gray-800/30 pb-1.5 last:border-0`}>
              {log}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
