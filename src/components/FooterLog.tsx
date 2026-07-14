import React, { useState, useEffect, useRef } from 'react';
import { TerminalLog } from '../types';
import { ShieldCheck, Activity, Terminal, Radio, Send, CheckCircle2, ShieldAlert, Zap, Flame, X, Command, Database } from 'lucide-react';

interface FooterLogProps {
  logs: TerminalLog[];
  lang: 'ar' | 'en';
}

export const FooterLog: React.FC<FooterLogProps> = ({ logs, lang }) => {
  const [currentLogIndex, setCurrentLogIndex] = useState(0);
  const [isTerminalOpen, setIsTerminalOpen] = useState(false);
  const [commandInput, setCommandInput] = useState('');
  const [commandOutput, setCommandOutput] = useState<string | null>(null);
  const [terminalHistory, setTerminalHistory] = useState<{ cmd: string, res: string }[]>([]);
  const inputRef = useRef<HTMLInputElement>(null);
  const [activeOverlay, setActiveOverlay] = useState<{
    type: 'emergency' | 'purge' | 'lockdown' | 'backup';
    title: string;
    message: string;
  } | null>(null);

  useEffect(() => {
    if (logs.length === 0) return;
    const timer = setInterval(() => {
      setCurrentLogIndex((prev) => (prev + 1) % logs.length);
    }, 4000);
    return () => clearInterval(timer);
  }, [logs]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
        e.preventDefault();
        setIsTerminalOpen(prev => !prev);
      } else if (e.key === 'Escape' && isTerminalOpen) {
        setIsTerminalOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isTerminalOpen]);

  useEffect(() => {
    if (isTerminalOpen && inputRef.current) {
      inputRef.current.focus();
    }
  }, [isTerminalOpen]);

  const activeLog = logs[currentLogIndex] || logs[0];

  const handleCommandSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cmd = commandInput.trim().toLowerCase();
    if (!cmd) return;

    let response = '';
    switch (cmd) {
      case 'system_status':
        response = 'SUCCESS: All 77 entities active, 42 microservices online, 34 AI models loaded (~270GB).';
        break;
      case 'clear_cache':
        response = 'SUCCESS: Redis cache and ChromaDB vector temporary buffers cleared.';
        break;
      case 'backup_db':
        response = 'SUCCESS: Imperial database backup initiated to cold storage.';
        setActiveOverlay({
          type: 'backup',
          title: '💾 IMPERIAL DATABASE BACKUP',
          message: 'Executing full database backup across all instances. Securing data...'
        });
        break;
      case 'emergency_alert':
      case 'alert':
        response = 'CRITICAL: Emergency Alert visual system overlay triggered across empire.';
        setActiveOverlay({
          type: 'emergency',
          title: '🚨 IMPERIAL EMERGENCY ALERT OVERLAY',
          message: 'All perimeter sensors activated. Supreme Commander Al-Muizz notified.'
        });
        break;
      case 'database_purge':
      case 'purge':
        response = 'SUCCESS: Database vector & cache tables purged and re-indexed.';
        setActiveOverlay({
          type: 'purge',
          title: '⚡ CHROMA & REDIS DATABASE PURGE',
          message: 'Temporary buffers flushed. Memory integrity restored to 100%.'
        });
        break;
      case 'lockdown':
        response = 'WARNING: Sovereign security lockdown protocol armed. Perimeter defense active.';
        setActiveOverlay({
          type: 'lockdown',
          title: '🔒 SOVEREIGN SECURITY LOCKDOWN',
          message: 'All gates and Odysseus ports sealed against external intrusion.'
        });
        break;
      case 'help':
        response = 'AVAILABLE CLI COMMANDS: system_status, clear_cache, backup_db, emergency_alert, database_purge, lockdown, restart_services, entities_count, verify_token';
        break;
      case 'restart_services':
        response = 'SUCCESS: Restarting 42 imperial microservices via Odysseus gateway...';
        break;
      case 'entities_count':
        response = 'SOVEREIGN REGISTER: Exactly 77 entities synchronized under Emperor Al-Muizz.';
        break;
      case 'verify_token':
        response = 'TOKEN AUTHENTICATION: X-Loyalty-Token = ABSOLUTE_UNBREAKABLE_ETERNAL (VALID).';
        break;
      default:
        response = `UNKNOWN COMMAND "${cmd}". Type "help" for valid administrative directives.`;
        break;
    }

    setCommandOutput(response);
    setTerminalHistory(prev => [...prev, { cmd, res: response }]);
    setCommandInput('');
    
    if (activeOverlay) {
      setTimeout(() => {
        setActiveOverlay(null);
      }, 5000);
    }
  };

  return (
    <>
      {activeOverlay && (
        <div className="fixed inset-0 z-[60] bg-black/85 backdrop-blur-lg flex items-center justify-center p-6 animate-fade-in pointer-events-auto">
          <div className={`relative max-w-xl w-full p-8 rounded-3xl border-2 shadow-2xl text-center space-y-6 ${
            activeOverlay.type === 'emergency' 
              ? 'bg-red-950/90 border-red-500 shadow-[0_0_80px_rgba(239,68,68,0.6)] animate-pulse'
              : activeOverlay.type === 'purge'
              ? 'bg-emerald-950/90 border-emerald-400 shadow-[0_0_80px_rgba(52,211,153,0.6)]'
              : activeOverlay.type === 'backup'
              ? 'bg-blue-950/90 border-blue-500 shadow-[0_0_80px_rgba(59,130,246,0.6)] animate-pulse'
              : 'bg-amber-950/90 border-amber-500 shadow-[0_0_80px_rgba(245,158,11,0.6)]'
          }`}>
            <div className="w-20 h-20 rounded-full mx-auto flex items-center justify-center border-2 border-white/40 shadow-lg bg-black/40">
              {activeOverlay.type === 'emergency' ? (
                <ShieldAlert className="w-10 h-10 text-red-400 animate-bounce" />
              ) : activeOverlay.type === 'purge' ? (
                <Zap className="w-10 h-10 text-emerald-400 animate-spin" />
              ) : activeOverlay.type === 'backup' ? (
                <Database className="w-10 h-10 text-blue-400 animate-bounce" />
              ) : (
                <Flame className="w-10 h-10 text-amber-400 animate-pulse" />
              )}
            </div>

            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 text-white text-xs font-['Cinzel'] mb-3 tracking-widest border border-white/20">
                <Radio className="w-3.5 h-3.5 animate-ping" />
                <span>CLI SYSTEM OVERLAY ACTIVE</span>
              </div>
              <h2 className="text-2xl font-['Cinzel'] font-bold text-white mb-2">
                {activeOverlay.title}
              </h2>
              <p className="text-sm text-gray-200 font-['Cairo'] max-w-md mx-auto">
                {activeOverlay.message}
              </p>
            </div>

            <button
              onClick={() => setActiveOverlay(null)}
              className="px-6 py-2.5 rounded-xl bg-white text-black font-bold text-xs tracking-wider font-['Cinzel'] hover:bg-gray-200 transition-all shadow-lg"
            >
              DISMISS OVERLAY / إغلاق
            </button>
          </div>
        </div>
      )}

      {isTerminalOpen && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-[#050A18] border border-[#22D3EE]/40 rounded-xl shadow-[0_0_40px_rgba(34,211,238,0.2)] w-full max-w-3xl flex flex-col overflow-hidden animate-fade-in">
            <div className="flex items-center justify-between bg-[#0A1228] px-4 py-3 border-b border-[#22D3EE]/20">
              <div className="flex items-center gap-2 text-[#22D3EE]">
                <Terminal className="w-4 h-4" />
                <span className="font-['Cinzel'] font-bold text-sm tracking-wider">IMPERIAL COMMAND TERMINAL</span>
              </div>
              <button onClick={() => setIsTerminalOpen(false)} className="text-gray-400 hover:text-white transition-colors">
                <X className="w-5 h-5" />
              </button>
            </div>
            
            <div className="p-4 h-96 overflow-y-auto font-mono text-xs space-y-2 flex flex-col">
              <div className="text-[#D4AF37] mb-4">
                [SYSTEM] Imperial Nexus v2.0 <br />
                [SYSTEM] Type "help" for available commands.
              </div>
              
              {terminalHistory.map((entry, idx) => (
                <div key={idx} className="space-y-1">
                  <div className="flex items-center gap-2 text-gray-300">
                    <span className="text-[#22D3EE]">root@nexus:~$</span>
                    <span>{entry.cmd}</span>
                  </div>
                  <div className="text-emerald-400 opacity-90 pl-4 pb-2 border-b border-gray-800/50">
                    {entry.res}
                  </div>
                </div>
              ))}
              
              <form onSubmit={handleCommandSubmit} className="flex items-center gap-2 mt-2 pt-2">
                <span className="text-[#22D3EE]">root@nexus:~$</span>
                <input
                  ref={inputRef}
                  type="text"
                  value={commandInput}
                  onChange={(e) => setCommandInput(e.target.value)}
                  className="flex-1 bg-transparent border-none text-white focus:outline-none"
                  autoFocus
                />
              </form>
            </div>
          </div>
        </div>
      )}

      {/* Footer CLI Bar */}
      <footer className="fixed bottom-0 left-0 right-0 z-40 bg-[#050A18]/95 backdrop-blur-md border-t border-[#D4AF37]/30 px-4 py-2 flex flex-col md:flex-row items-center justify-between text-xs font-mono gap-2">
        <div className="flex items-center gap-3 w-full md:w-auto">
          <div className="flex items-center gap-1.5 text-[#D4AF37]">
            <Terminal className="w-3.5 h-3.5 text-[#22D3EE] animate-pulse" />
            <span className="font-bold tracking-wider text-[11px]">ADMIN CLI:</span>
          </div>
          
          <button 
            onClick={() => setIsTerminalOpen(true)}
            className="flex items-center gap-2 bg-black/60 border border-[#D4AF37]/30 rounded px-3 py-1.5 text-xs text-gray-400 hover:text-[#22D3EE] hover:border-[#22D3EE]/50 transition-colors w-72 md:w-96 text-left"
          >
            <span className="flex-1">Open Terminal...</span>
            <kbd className="hidden sm:flex items-center gap-1 px-1.5 py-0.5 rounded bg-white/10 text-[10px] font-sans">
              <Command className="w-3 h-3" /> K
            </kbd>
          </button>
        </div>

        {commandOutput ? (
          <div className="text-emerald-400 font-mono text-[11px] truncate max-w-xl animate-fade-in">
            {commandOutput}
          </div>
        ) : (
          <div className="hidden lg:flex items-center gap-2 text-gray-300 truncate max-w-md">
            <span className="text-[#22D3EE]">[{activeLog?.timestamp}]</span>
            <span>{lang === 'ar' ? activeLog?.messageAr : activeLog?.messageEn}</span>
          </div>
        )}

        <div className="hidden md:flex items-center gap-4 text-[11px] text-gray-400">
          <div className="flex items-center gap-1">
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
            <strong className="text-emerald-400">99.8%</strong>
          </div>
          <div className="flex items-center gap-1">
            <Activity className="w-3.5 h-3.5 text-[#22D3EE]" />
            <strong className="text-[#22D3EE]">77 Nodes</strong>
          </div>
          <div className="text-[#D4AF37] font-['Cinzel']">
            AL-MUIZZ © 2026
          </div>
        </div>
      </footer>
    </>
  );
};


