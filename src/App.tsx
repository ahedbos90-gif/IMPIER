import React, { useState, useEffect } from 'react';
import { ModuleId } from './types';
import { INITIAL_ENTITIES, INITIAL_LOGS, TARGET_DOSSIERS } from './data/imperialData';
import { TopNavBar } from './components/TopNavBar';
import { FooterLog } from './components/FooterLog';
import { SovereignNotificationToast, SovereignNotification } from './components/SovereignNotificationToast';
import { EntrancePortal } from './components/EntrancePortal';
import { SovereignNexus } from './components/SovereignNexus';
import { SecurityJustice } from './components/SecurityJustice';
import { WealthInfluence } from './components/WealthInfluence';
import { FinalArsenal } from './components/FinalArsenal';
import { IntelligenceOSINT } from './components/IntelligenceOSINT';
import { CollectiveEntities } from './components/CollectiveEntities';
import { ImperialSettings } from './components/ImperialSettings';
import { TruthJudgeView } from './components/TruthJudgeView';
import { HermesView } from './components/HermesView';
import { ControlCenterView } from './components/ControlCenterView';
import { ForensicsView } from './components/ForensicsView';
import { GraphView } from './components/GraphView';
import { ModelsView } from './components/ModelsView';
import { VectorView } from './components/VectorView';
import { WantedView } from './components/WantedView';
import { ThroneRoomView } from './components/ThroneRoomView';
import { ChatView } from './components/ChatView';
import { SystemAdminView } from './components/SystemAdminView';
import { AdvancedIntegrationsView } from './components/AdvancedIntegrationsView';
import { ArchiveVault } from './components/ArchiveVault';
import { StrategicOverview } from './components/StrategicOverview';
import { LiveTelemetry } from './components/LiveTelemetry';
import { CommandPalette } from './components/CommandPalette';
import { BootSequence } from './components/BootSequence';
import { ImperialParticleCanvas } from './components/ImperialParticleCanvas';
import { FloatingNavDock } from './components/FloatingNavDock';
import { NeuralLinkSidebar } from './components/NeuralLinkSidebar';
import { TacticalDroneView } from './components/TacticalDroneView';
import { BiometricVerificationModal } from './components/BiometricVerificationModal';
import { MacroPlaybackOverlay, Macro, MacroStep } from './components/MacroPlaybackOverlay';
import { SovereignVoiceAssistant } from './components/SovereignVoiceAssistant';
import { audioManager } from './utils/audio';

export default function App() {
  const [loyaltyToken, setLoyaltyToken] = useState(() => {
    return localStorage.getItem('imperial_loyalty_token') || 'ABSOLUTE_UNBREAKABLE_ETERNAL';
  });
  const [showBootSequence, setShowBootSequence] = useState(true);
  const [currentModule, setCurrentModule] = useState<ModuleId>('entrance');
  
  const [lang, setLang] = useState<'ar' | 'en'>(() => {
    const cached = localStorage.getItem('imperial_lang');
    return (cached === 'ar' || cached === 'en') ? cached : 'ar';
  });

  const [theme, setTheme] = useState<string>(() => {
    return localStorage.getItem('imperial_theme') || 'abyss';
  });

  const [highVisibility, setHighVisibility] = useState<boolean>(() => {
    return localStorage.getItem('imperial_high_visibility') === 'true';
  });

  const [entities, setEntities] = useState(() => {
    const cached = localStorage.getItem('imperial_entities');
    return cached ? JSON.parse(cached) : INITIAL_ENTITIES;
  });

  const [logs, setLogs] = useState(() => {
    const cached = localStorage.getItem('imperial_logs');
    return cached ? JSON.parse(cached) : INITIAL_LOGS;
  });

  const [dossiers, setDossiers] = useState(() => {
    const cached = localStorage.getItem('imperial_dossiers');
    return cached ? JSON.parse(cached) : TARGET_DOSSIERS;
  });

  const [isCommandPaletteOpen, setIsCommandPaletteOpen] = useState(false);
  const [activeMacro, setActiveMacro] = useState<Macro | null>(null);

  // Biometric Verification list of sensitive modules
  const SENSITIVE_MODULES: ModuleId[] = ['arsenal', 'security', 'drone', 'settings'];
  const [unlockedSensitiveModules, setUnlockedSensitiveModules] = useState<Record<string, boolean>>({});
  const [pendingModule, setPendingModule] = useState<ModuleId | null>(null);

  // Sync to localStorage
  useEffect(() => {
    localStorage.setItem('imperial_lang', lang);
  }, [lang]);

  useEffect(() => {
    localStorage.setItem('imperial_theme', theme);
  }, [theme]);

  useEffect(() => {
    localStorage.setItem('imperial_high_visibility', String(highVisibility));
  }, [highVisibility]);

  useEffect(() => {
    localStorage.setItem('imperial_entities', JSON.stringify(entities));
  }, [entities]);

  useEffect(() => {
    localStorage.setItem('imperial_logs', JSON.stringify(logs));
  }, [logs]);

  useEffect(() => {
    localStorage.setItem('imperial_dossiers', JSON.stringify(dossiers));
  }, [dossiers]);

  const [notifications, setNotifications] = useState<SovereignNotification[]>([
    {
      id: 'notif-1',
      titleAr: 'تنبيه إمبراطوري سيادي',
      titleEn: 'Sovereign Imperial Alert',
      messageAr: 'تم بنجاح تأمين كافة قنوات الاتصال والشبكات المركزية لـ 77 كِيَانًا نَشِطًا.',
      messageEn: 'All communication channels and central networks for 77 active entities secured successfully.',
      type: 'sovereign',
      timestamp: '14:35 UTC',
      progress: 100
    }
  ]);

  // Update background ambience audio loop based on active module
  useEffect(() => {
    if (!showBootSequence) {
      audioManager.updateAmbience(currentModule);
    }
  }, [currentModule, showBootSequence]);

  const handleSelectModule = (mod: ModuleId) => {
    if (SENSITIVE_MODULES.includes(mod) && !unlockedSensitiveModules[mod]) {
      setPendingModule(mod);
      audioManager.playNavBeep();
    } else {
      setCurrentModule(mod);
      audioManager.playNavBeep();
    }
  };

  const handleStepExecute = (step: MacroStep) => {
    if (step.type === 'NAVIGATE') {
      handleSelectModule(step.payload as ModuleId);
    } else if (step.type === 'ACTION') {
      if (step.payload === 'lang') {
        toggleLang();
      } else if (step.payload === 'logs') {
        setLogs([]);
      }
    } else if (step.type === 'QUERY') {
      setLogs((prev: any) => [
        {
          id: 'log-' + Math.random().toString(36).substr(2, 9),
          timestamp: new Date().toLocaleTimeString(),
          messageAr: `[استعلام تلقائي] تشغيل البحث عن: "${step.payload}"`,
          messageEn: `[Auto Query] Initiating search query for: "${step.payload}"`,
          type: 'info'
        },
        ...prev
      ]);
    }
  };

  const dismissNotification = (id: string) => {
    setNotifications((prev) => prev.filter((n) => n.id !== id));
  };

  const toggleLang = () => {
    setLang((prev) => (prev === 'ar' ? 'en' : 'ar'));
    audioManager.playActionPulse();
  };

  // Global Keyboard Shortcuts & Ctrl+K Command Palette
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setIsCommandPaletteOpen((prev) => !prev);
        audioManager.playActionPulse();
        return;
      }

      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) {
        return;
      }
      
      if (e.altKey) {
        switch (e.key) {
          case '1': handleSelectModule('entrance'); break;
          case '2': handleSelectModule('nexus'); break;
          case '3': handleSelectModule('control'); break;
          case '4': handleSelectModule('overview'); break;
          case '5': handleSelectModule('archive'); break;
          case 'c': handleSelectModule('chat'); break;
          case 's': handleSelectModule('settings'); break;
          case 't': handleSelectModule('tasks'); break;
        }
      }
    };

    const handleMouseMove = (e: MouseEvent) => {
      const cards = document.querySelectorAll('.glass-imperial, .glass-imperial-gold');
      cards.forEach((card) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        (card as HTMLElement).style.setProperty('--mouse-x', `${x}px`);
        (card as HTMLElement).style.setProperty('--mouse-y', `${y}px`);
      });
    };

    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('mousemove', handleMouseMove);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, []);

  if (showBootSequence) {
    return <BootSequence onComplete={() => { setShowBootSequence(false); audioManager.updateAmbience('entrance'); }} lang={lang} />;
  }

  // Unified Security Auth Check
  const isAuthorized = loyaltyToken === 'ABSOLUTE_UNBREAKABLE_ETERNAL';

  if (!isAuthorized) {
    return (
      <div className={`min-h-screen bg-[#050A18] text-gray-100 flex flex-col items-center justify-center font-sans selection:bg-[#D4AF37]/30 selection:text-[#D4AF37] relative overflow-hidden bg-noise ${lang === 'ar' ? 'rtl' : 'ltr'}`} dir={lang === 'ar' ? 'rtl' : 'ltr'}>
        <div className="crt-scanline"></div>
        <div className="absolute inset-0 bg-cyber-grid pointer-events-none opacity-40 z-0"></div>
        <div className="absolute inset-0 bg-arabesque opacity-10 pointer-events-none z-0"></div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-red-500/10 blur-[120px] rounded-full pointer-events-none z-0"></div>

        <div className="relative z-10 max-w-md w-full mx-4 p-8 rounded-3xl glass-imperial border-2 border-red-500/40 shadow-[0_0_50px_rgba(239,68,68,0.25)] text-center space-y-6">
          <div className="w-20 h-20 rounded-full bg-red-500/10 border-2 border-red-500 mx-auto flex items-center justify-center text-red-500 animate-pulse shadow-[0_0_20px_rgba(239,68,68,0.4)]">
            <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"></path>
            </svg>
          </div>

          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-red-500/15 border border-red-500/30 text-red-400 text-[10px] font-mono tracking-widest uppercase">
              SECURITY ACCESS RESTRICTED
            </div>
            <h1 className="text-2xl font-['Cinzel'] font-bold text-white">
              {lang === 'ar' ? 'حظر الاتصال الإمبراطوري' : 'Imperial Access Restricted'}
            </h1>
            <p className="text-xs text-gray-400 font-['Cairo']">
              {lang === 'ar'
                ? 'خطأ 401: رمز الولاء غير مصرح به أو تم إلغاؤه! يرجى تقديم رمز الولاء الصحيح لفك تشفير البوابات والخدمات الـ 42.'
                : 'Error 401: Unauthorized Loyalty Token key. Please provide the required token code to establish secure handshake with Odysseus API.'}
            </p>
          </div>

          <div className="space-y-4">
            <div className="space-y-2 text-left">
              <label className="text-[10px] text-[#D4AF37] font-mono block uppercase text-center">
                {lang === 'ar' ? 'أدخل الرمز الصالح (X-Loyalty-Token)' : 'Enter Valid X-Loyalty-Token'}
              </label>
              <input
                type="password"
                placeholder="Token key..."
                id="unauthorized-token-input"
                className="w-full bg-black/80 border border-red-500/40 rounded-xl px-4 py-3 text-sm font-mono text-red-400 focus:outline-none focus:border-[#D4AF37] transition-all text-center"
                onKeyDown={(e) => {
                  if (e.key === 'Enter') {
                    const val = (e.target as HTMLInputElement).value;
                    localStorage.setItem('imperial_loyalty_token', val);
                    window.location.reload();
                  }
                }}
              />
            </div>

            <button
              onClick={() => {
                const el = document.getElementById('unauthorized-token-input') as HTMLInputElement;
                if (el) {
                  localStorage.setItem('imperial_loyalty_token', el.value);
                  window.location.reload();
                }
              }}
              className="w-full py-3 rounded-xl bg-gradient-to-r from-red-600 via-[#D4AF37] to-red-600 text-white font-bold text-xs font-['Cinzel'] tracking-wider shadow-[0_4px_15px_rgba(212,175,55,0.2)] hover:scale-[1.01] transition-transform"
            >
              {lang === 'ar' ? 'تفعيل مصفوفة السيادة' : 'AUTHORIZE ACCESS'}
            </button>
          </div>

          <div className="pt-4 border-t border-red-500/10 text-[10px] font-mono text-gray-500 flex justify-between">
            <span>ODYSSEUS API HANDSHAKE</span>
            <span className="text-red-500 animate-pulse">401 UNAUTHORIZED</span>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={`min-h-screen bg-empire text-gray-100 flex flex-col font-sans selection:bg-[#D4AF37]/30 selection:text-[#D4AF37] relative overflow-hidden bg-noise ${lang === 'ar' ? 'rtl' : 'ltr'} ${highVisibility ? 'high-visibility-mode' : ''}`} dir={lang === 'ar' ? 'rtl' : 'ltr'}>
      {/* CRT Scanline Overlay */}
      <div className="crt-scanline"></div>

      {/* 3D Particle Field Canvas */}
      <ImperialParticleCanvas />

      {/* Dynamic Cyber Grid Background */}
      <div className="absolute inset-0 bg-cyber-grid pointer-events-none opacity-50 z-0"></div>
      
      {/* Arabesque Pattern Overlay */}
      <div className="absolute inset-0 bg-arabesque opacity-30 pointer-events-none z-0"></div>

      {/* Ambient Glows */}
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-[#D4AF37]/5 blur-[120px] rounded-full pointer-events-none z-0"></div>
      <div className="absolute bottom-0 left-0 w-[800px] h-[800px] bg-[#22D3EE]/5 blur-[150px] rounded-full pointer-events-none z-0"></div>

      <div className="relative z-10 flex flex-col min-h-screen">
        {/* Sovereign Notification Toast System */}
      <SovereignNotificationToast
        notifications={notifications}
        onDismiss={dismissNotification}
        lang={lang}
      />

      {/* Imperial Top Navigation Bar */}
      <TopNavBar
        currentModule={currentModule}
        onSelectModule={handleSelectModule}
        lang={lang}
        onToggleLang={toggleLang}
        theme={theme}
        onOpenCommandPalette={() => setIsCommandPaletteOpen(true)}
      />

      {/* Floating Navigation Dock with Sub-module Dropdowns */}
      <FloatingNavDock
        currentModule={currentModule}
        onSelectModule={handleSelectModule}
        lang={lang}
      />

      {/* Live System Telemetry Overlay */}
      <LiveTelemetry lang={lang} />

      {/* Neural Link Status Sidebar Overlay */}
      <NeuralLinkSidebar lang={lang} />

      {/* Command Palette Modal */}
      <CommandPalette
        isOpen={isCommandPaletteOpen}
        onClose={() => setIsCommandPaletteOpen(false)}
        lang={lang}
        onToggleLang={toggleLang}
        setActiveTab={handleSelectModule}
        onClearLogs={() => setLogs([])}
        onRunMacro={(macro) => setActiveMacro(macro)}
      />

      {/* Main Workspace Stage */}
      <main className="flex-1 pb-24 transform-gpu">
        {currentModule === 'entrance' && (
          <EntrancePortal
            onEnterNexus={() => setCurrentModule('nexus')}
            entities={entities}
            lang={lang}
          />
        )}
        {currentModule === 'nexus' && (
          <SovereignNexus
            onNavigate={(mod) => setCurrentModule(mod)}
            lang={lang}
          />
        )}
        {currentModule === 'collective' && (
          <CollectiveEntities
            entities={entities}
            lang={lang}
          />
        )}
        {currentModule === 'truth-judge' && (
          <TruthJudgeView
            lang={lang}
          />
        )}
        {currentModule === 'hermes' && (
          <HermesView
            lang={lang}
          />
        )}
        {currentModule === 'control' && (
          <ControlCenterView
            lang={lang}
          />
        )}
        {currentModule === 'integrations' && (
          <AdvancedIntegrationsView
            lang={lang}
          />
        )}
        {currentModule === 'drone' && (
          <TacticalDroneView
            entities={entities}
            lang={lang}
          />
        )}
        {currentModule === 'forensics' && (
          <ForensicsView
            lang={lang}
          />
        )}
        {currentModule === 'graph' && (
          <GraphView
            entities={entities}
            lang={lang}
          />
        )}
        {currentModule === 'models' && (
          <ModelsView
            lang={lang}
          />
        )}
        {currentModule === 'security' && (
          <SecurityJustice
            dossiers={dossiers}
            lang={lang}
          />
        )}
        {currentModule === 'vector' && (
          <VectorView
            lang={lang}
          />
        )}
        {currentModule === 'wanted' && (
          <WantedView
            lang={lang}
          />
        )}
        {currentModule === 'throne-room' && (
          <ThroneRoomView
            lang={lang}
          />
        )}
        {currentModule === 'wealth' && (
          <WealthInfluence
            lang={lang}
          />
        )}
        {currentModule === 'intelligence' && (
          <IntelligenceOSINT
            lang={lang}
          />
        )}
        {currentModule === 'arsenal' && (
          <FinalArsenal
            lang={lang}
          />
        )}
        {currentModule === 'settings' && (
          <ImperialSettings
            theme={theme}
            onChangeTheme={setTheme}
            lang={lang}
            highVisibility={highVisibility}
            onToggleHighVisibility={setHighVisibility}
          />
        )}
        {currentModule === 'chat' && (
          <ChatView lang={lang} />
        )}
        {currentModule === 'archive' && (
          <ArchiveVault lang={lang} logs={logs} />
        )}
        {currentModule === 'overview' && (
          <StrategicOverview lang={lang} />
        )}
        {['upload', 'media-gen', 'youtube', 'tasks', 'mcp', 'ai-tools', 'obsidian', 'admin', 'backgrounds', 'skills', 'auth', 'jcode', 'jcode-terminal', 'mesh', 'mesh-llm'].includes(currentModule) && (
          <SystemAdminView lang={lang} activeSubModule={currentModule} />
        )}
      </main>

      {/* Biometric Verification Security Gate */}
      {pendingModule && (
        <BiometricVerificationModal
          lang={lang}
          onSuccess={() => {
            setUnlockedSensitiveModules(prev => ({ ...prev, [pendingModule]: true }));
            setCurrentModule(pendingModule);
            setPendingModule(null);
          }}
          onCancel={() => {
            setPendingModule(null);
          }}
        />
      )}

      {/* Macro Playback Overlay */}
      {activeMacro && (
        <MacroPlaybackOverlay
          macro={activeMacro}
          lang={lang}
          onStepExecute={handleStepExecute}
          onComplete={() => setActiveMacro(null)}
        />
      )}

      {/* Persistent Voice Assistant with Web Speech API */}
      <SovereignVoiceAssistant
        currentModule={currentModule}
        onNavigate={handleSelectModule}
        lang={lang}
      />

      {/* Persistent Imperial Protocol Footer */}
      <FooterLog logs={logs} lang={lang} />
      </div>
    </div>
  );
}
