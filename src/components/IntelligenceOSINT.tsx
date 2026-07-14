import React, { useState } from 'react';
import { Search, Cpu, Globe, Radio, ShieldAlert, CheckCircle, Terminal } from 'lucide-react';

interface IntelligenceOSINTProps {
  lang: 'ar' | 'en';
}

export const IntelligenceOSINT: React.FC<IntelligenceOSINTProps> = ({ lang }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [scraping, setScraping] = useState(false);
  const [osintLogs, setOsintLogs] = useState<string[]>([
    '[18:45:22] Scraping Twitter: #OperationSandstorm',
    '[18:45:25] Analyzing forum: DarkWeb_Market_01',
    '[18:45:22] Scraping Telegram: Sovereign_Intel_Feed',
    '[18:45:28] Scraping forum: Underground_Arms_Network',
  ]);

  const handleRunOsint = (e: React.FormEvent) => {
    e.preventDefault();
    if (!searchQuery.trim()) return;
    setScraping(true);
    setOsintLogs((prev) => [`[${new Date().toLocaleTimeString()}] Initiating deep Sherlock scan for: "${searchQuery}"`, ...prev]);
    setTimeout(() => {
      setScraping(false);
      setOsintLogs((prev) => [`[${new Date().toLocaleTimeString()}] Scan complete. 14 intelligence vectors extracted.`, ...prev]);
    }, 1500);
  };

  return (
    <div className="min-h-[calc(100vh-120px)] p-6 bg-gradient-to-b from-[#050A18] via-[#0A1428] to-[#050A18] text-gray-100 space-y-6">
      {/* Header Banner */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center glass-imperial p-6 rounded-2xl border border-[#22D3EE]/30 gap-4">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#22D3EE]/10 border border-[#22D3EE]/30 text-[#22D3EE] text-xs font-['Cinzel'] mb-1">
            <Cpu className="w-3.5 h-3.5" />
            <span>IMPERIAL INTELLIGENCE & SHERLOCK OSINT</span>
          </div>
          <h1 className="text-2xl md:text-3xl font-['Cinzel'] font-bold text-[#22D3EE]">
            {lang === 'ar' ? 'مرصد الاستخبارات الإمبراطوري' : 'Imperial Intelligence & OSINT'}
          </h1>
        </div>

        <form onSubmit={handleRunOsint} className="flex gap-2 w-full md:w-auto">
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder={lang === 'ar' ? 'ابحث في الكود الإمبراطوري والمصادر...' : 'Search imperial code or darkweb...'}
            className="bg-black/60 border border-[#22D3EE]/40 rounded-xl px-4 py-2 text-xs text-gray-200 focus:outline-none focus:border-[#22D3EE] w-full md:w-64"
          />
          <button
            type="submit"
            disabled={scraping}
            className="px-4 py-2 rounded-xl bg-[#22D3EE] text-[#050A18] font-bold text-xs hover:bg-[#38BDF8] transition-all flex items-center gap-1.5 shadow-[0_0_15px_rgba(34,211,238,0.3)]"
          >
            <Search className="w-4 h-4" />
            <span>{scraping ? (lang === 'ar' ? 'جاري الفحص...' : 'SCANNING...') : (lang === 'ar' ? 'بحث' : 'SHERLOCK')}</span>
          </button>
        </form>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Left Box: Targets */}
        <div className="glass-imperial p-6 rounded-2xl border border-[#D4AF37]/30 space-y-4">
          <h3 className="font-['Cinzel'] font-bold text-[#D4AF37] text-base">
            {lang === 'ar' ? 'تحديد الأهداف الاستخباراتية' : 'Target Identification'}
          </h3>
          <div className="space-y-3">
            {[
              { name: 'Black Briar', threat: 'High', status: 'Active Surveillance' },
              { name: 'Desert Falcon', threat: 'Medium', status: 'Monitored' },
              { name: 'Silent Echo', threat: 'Low', status: 'Contained' },
            ].map((t, i) => (
              <div key={i} className="p-3 rounded-xl bg-black/50 border border-gray-800 flex justify-between items-center">
                <div>
                  <div className="font-bold text-sm text-gray-100 font-['Cairo']">{t.name}</div>
                  <div className="text-[10px] text-gray-400 font-mono">Status: {t.status}</div>
                </div>
                <span className={`px-2.5 py-0.5 rounded text-[10px] font-bold font-mono ${t.threat === 'High' ? 'bg-red-500/20 text-red-400 border border-red-500/30' : 'bg-amber-500/20 text-amber-400 border border-amber-500/30'}`}>
                  {t.threat}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Center Box: Global Connections Map */}
        <div className="glass-imperial p-6 rounded-2xl border border-[#22D3EE]/30 flex flex-col justify-between">
          <div className="flex justify-between items-center mb-4">
            <h3 className="font-['Cinzel'] font-bold text-[#22D3EE] text-base">
              {lang === 'ar' ? 'خريطة الاتصالات العالمية' : 'Global Connections Map'}
            </h3>
            <span className="text-xs text-emerald-400 font-mono flex items-center gap-1">
              <Radio className="w-3 h-3 animate-pulse" /> LIVE STREAM
            </span>
          </div>

          <div className="relative w-full h-48 bg-black/60 rounded-xl border border-[#22D3EE]/30 flex items-center justify-center p-4">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(34,211,238,0.1)_0%,transparent_80%)]" />
            <div className="text-center z-10 space-y-1">
              <div className="font-['Cinzel'] text-sm text-[#22D3EE]">TRIPOLI ⇄ LONDON, DAMASCUS, DUBAI, CAIRO</div>
              <div className="text-xs text-gray-400 font-mono">Quantum Encrypted Nodes: 14,500 Active</div>
            </div>
          </div>
        </div>

        {/* Right Box: Sherlock OSINT Engine logs */}
        <div className="glass-imperial p-6 rounded-2xl border border-[#D4AF37]/30 space-y-4">
          <div className="flex items-center gap-2 text-xs font-['Cinzel'] text-[#D4AF37]">
            <Terminal className="w-4 h-4 text-[#D4AF37]" />
            <span>SHERLOCK OSINT ENGINE LOGS</span>
          </div>
          <div className="bg-black/70 p-3 rounded-xl border border-gray-800 font-mono text-[11px] text-[#22D3EE] space-y-2 max-h-48 overflow-y-auto">
            {osintLogs.map((log, i) => (
              <div key={i} className="border-b border-gray-800/50 pb-1">
                {log}
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
};
