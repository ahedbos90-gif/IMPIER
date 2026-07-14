import React, { useState, useEffect } from 'react';
import { Search, Command, Globe, Shield, Terminal, ArrowRight, X, Cpu, Play, Square, Trash2, Plus, Sparkles, AlertCircle } from 'lucide-react';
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

interface CommandPaletteProps {
  isOpen: boolean;
  onClose: () => void;
  lang: 'ar' | 'en';
  onToggleLang: () => void;
  setActiveTab: (tab: any) => void;
  onClearLogs?: () => void;
  onRunMacro?: (macro: Macro) => void;
}

export const CommandPalette: React.FC<CommandPaletteProps> = ({
  isOpen,
  onClose,
  lang,
  onToggleLang,
  setActiveTab,
  onClearLogs,
  onRunMacro,
}) => {
  const [query, setQuery] = useState('');
  
  // Custom Macro State
  const [macros, setMacros] = useState<Macro[]>(() => {
    const cached = localStorage.getItem('imperial_macros');
    return cached ? JSON.parse(cached) : [];
  });
  const [isRecording, setIsRecording] = useState(false);
  const [macroName, setMacroName] = useState('');
  const [recordedSteps, setRecordedSteps] = useState<MacroStep[]>([]);
  const [customQueryText, setCustomQueryText] = useState('');

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  // Append a step during recording
  const appendStep = (step: MacroStep) => {
    setRecordedSteps(prev => [...prev, step]);
    audioManager.playActionPulse();
  };

  const handleStartRecording = () => {
    setIsRecording(true);
    setMacroName(lang === 'ar' ? 'ماكرو إمبراطوري مخصص' : 'Custom Imperial Macro');
    setRecordedSteps([]);
    setCustomQueryText('');
    audioManager.playActionPulse();
  };

  const handleSaveMacro = () => {
    if (recordedSteps.length === 0) {
      alert(lang === 'ar' ? 'الرجاء تسجيل خطوة واحدة على الأقل في الماكرو!' : 'Please record at least one step in the macro!');
      return;
    }
    const newMacro: Macro = {
      id: 'macro-' + Math.random().toString(36).substr(2, 9),
      name: macroName.trim() || (lang === 'ar' ? 'ماكرو غير مسمى' : 'Unnamed Macro'),
      steps: recordedSteps,
    };
    const updated = [...macros, newMacro];
    setMacros(updated);
    localStorage.setItem('imperial_macros', JSON.stringify(updated));
    setIsRecording(false);
    audioManager.playActionPulse();
  };

  const handleDeleteMacro = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    const updated = macros.filter(m => m.id !== id);
    setMacros(updated);
    localStorage.setItem('imperial_macros', JSON.stringify(updated));
    audioManager.playNavBeep();
  };

  const handleAddCustomQuery = () => {
    if (!customQueryText.trim()) return;
    appendStep({
      type: 'QUERY',
      payload: customQueryText.trim(),
      label: lang === 'ar' ? `استعلام: ${customQueryText}` : `Query: ${customQueryText}`,
    });
    setCustomQueryText('');
  };

  const actions = [
    {
      id: 'throne',
      titleAr: 'قاعة العرش الإمبراطوري',
      titleEn: 'Imperial Throne Room',
      category: 'Navigation',
      icon: <Shield className="w-4 h-4 text-[#D4AF37]" />,
      run: () => {
        if (isRecording) {
          appendStep({
            type: 'NAVIGATE',
            payload: 'throne',
            label: lang === 'ar' ? 'الانتقال إلى قاعة العرش' : 'Navigate to Throne Room',
          });
        } else {
          setActiveTab('throne');
          onClose();
          audioManager.playNavBeep();
        }
      }
    },
    {
      id: 'collective',
      titleAr: 'الوعي الجماعي (77 كياناً)',
      titleEn: 'Collective Mind (77 Entities)',
      category: 'Navigation',
      icon: <Cpu className="w-4 h-4 text-[#22D3EE]" />,
      run: () => {
        if (isRecording) {
          appendStep({
            type: 'NAVIGATE',
            payload: 'collective',
            label: lang === 'ar' ? 'الانتقال إلى الوعي الجماعي' : 'Navigate to Collective Mind',
          });
        } else {
          setActiveTab('collective');
          onClose();
          audioManager.playNavBeep();
        }
      }
    },
    {
      id: 'arsenal',
      titleAr: 'الترسانة النهائية الاستراتيجية',
      titleEn: 'Final Arsenal Wing',
      category: 'Navigation',
      icon: <Terminal className="w-4 h-4 text-emerald-400" />,
      run: () => {
        if (isRecording) {
          appendStep({
            type: 'NAVIGATE',
            payload: 'arsenal',
            label: lang === 'ar' ? 'الانتقال إلى الترسانة النهائية' : 'Navigate to Final Arsenal Wing',
          });
        } else {
          setActiveTab('arsenal');
          onClose();
          audioManager.playNavBeep();
        }
      }
    },
    {
      id: 'drone',
      titleAr: 'المراقبة التكتيكية واستطلاع الأجواء',
      titleEn: 'Tactical Drone View',
      category: 'Navigation',
      icon: <Terminal className="w-4 h-4 text-[#D4AF37]" />,
      run: () => {
        if (isRecording) {
          appendStep({
            type: 'NAVIGATE',
            payload: 'drone',
            label: lang === 'ar' ? 'الانتقال إلى منظومة الاستطلاع تكتيكي' : 'Navigate to Tactical Drone View',
          });
        } else {
          setActiveTab('drone');
          onClose();
          audioManager.playNavBeep();
        }
      }
    },
    {
      id: 'control',
      titleAr: 'إدارة الخدمات والتحكم المركزي',
      titleEn: 'Central Services Mesh',
      category: 'Navigation',
      icon: <Cpu className="w-4 h-4 text-[#22D3EE]" />,
      run: () => {
        if (isRecording) {
          appendStep({
            type: 'NAVIGATE',
            payload: 'control',
            label: lang === 'ar' ? 'الانتقال إلى جناح التحكم المركزي' : 'Navigate to Central Control Room',
          });
        } else {
          setActiveTab('control');
          onClose();
          audioManager.playNavBeep();
        }
      }
    },
    {
      id: 'strategic',
      titleAr: 'التحليل الاستراتيجي والرسوم',
      titleEn: 'Strategic Overview & Metrics',
      category: 'Analytics',
      icon: <Search className="w-4 h-4 text-purple-400" />,
      run: () => {
        if (isRecording) {
          appendStep({
            type: 'NAVIGATE',
            payload: 'strategic',
            label: lang === 'ar' ? 'الانتقال إلى الرسوم الإحصائية' : 'Navigate to Strategic Metrics',
          });
        } else {
          setActiveTab('strategic');
          onClose();
          audioManager.playNavBeep();
        }
      }
    },
    {
      id: 'lang',
      titleAr: 'تبديل اللغة (عربي / English)',
      titleEn: 'Toggle Language (Ar / En)',
      category: 'Preferences',
      icon: <Globe className="w-4 h-4 text-[#D4AF37]" />,
      run: () => {
        if (isRecording) {
          appendStep({
            type: 'ACTION',
            payload: 'lang',
            label: lang === 'ar' ? 'تبديل لغة الواجهة' : 'Toggle System Language',
          });
        } else {
          onToggleLang();
          onClose();
          audioManager.playActionPulse();
        }
      }
    },
    {
      id: 'logs',
      titleAr: 'مسح السجلات والتشخيص',
      titleEn: 'Clear System Logs',
      category: 'System',
      icon: <Command className="w-4 h-4 text-rose-400" />,
      run: () => {
        if (isRecording) {
          appendStep({
            type: 'ACTION',
            payload: 'logs',
            label: lang === 'ar' ? 'مسح كافة سجلات النظام' : 'Clear All System Logs',
          });
        } else {
          if (onClearLogs) onClearLogs();
          onClose();
          audioManager.playActionPulse();
        }
      }
    }
  ];

  const filteredActions = actions.filter(act => 
    act.titleAr.toLowerCase().includes(query.toLowerCase()) ||
    act.titleEn.toLowerCase().includes(query.toLowerCase()) ||
    act.category.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-16 px-4 bg-black/80 backdrop-blur-md animate-fade-in">
      <div className="absolute inset-0" onClick={onClose} />
      
      <div className="relative w-full max-w-2xl glass-imperial imperial-corners rounded-2xl border border-[#D4AF37]/50 shadow-[0_20px_60px_rgba(0,0,0,0.9)] overflow-hidden z-10">
        
        {/* Macro Recording Status Bar Overlay */}
        {isRecording && (
          <div className="bg-red-500/10 border-b border-red-500/30 px-4 py-2.5 flex items-center justify-between text-xs animate-pulse text-red-400 font-mono">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 bg-red-500 rounded-full animate-ping" />
              <span className="font-bold">{lang === 'ar' ? 'قيد تسجيل ماكرو مخصص جديد...' : 'LIVE MACRO RECORDING ACTIVE...'}</span>
            </div>
            <span>{recordedSteps.length} {lang === 'ar' ? 'خطوات مسجلة' : 'Steps recorded'}</span>
          </div>
        )}

        {/* Input Bar */}
        <div className="flex items-center px-4 py-3.5 border-b border-white/10 bg-[#050A18]/60">
          <Search className="w-5 h-5 text-[#D4AF37] mr-3" />
          <input
            type="text"
            placeholder={lang === 'ar' ? 'اكتب أمراً أو ابحث في الأنظمة...' : 'Type a command or search systems...'}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            autoFocus
            className="w-full bg-transparent text-gray-100 placeholder-gray-500 font-['Cairo'] focus:outline-none text-base"
          />
          <button onClick={onClose} className="p-1 rounded-lg text-gray-400 hover:text-white hover:bg-white/10 transition-colors cursor-pointer">
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-white/10 max-h-[420px] overflow-hidden">
          {/* Main Actions Column */}
          <div className="md:col-span-2 p-2 overflow-y-auto space-y-1 custom-scrollbar">
            <div className="text-[10px] font-mono text-[#D4AF37] tracking-widest uppercase px-3 py-1 bg-[#D4AF37]/5 rounded border border-[#D4AF37]/10 mb-2">
              {lang === 'ar' ? 'أوامر النظام التكتيكية' : 'IMPERIAL ACTION GRID'}
            </div>
            {filteredActions.length === 0 ? (
              <div className="text-center py-8 text-gray-400 font-['Cairo']">
                {lang === 'ar' ? 'لا توجد أوامر مطابقة للبحث' : 'No matching commands found'}
              </div>
            ) : (
              filteredActions.map((act) => (
                <button
                  key={act.id}
                  onClick={act.run}
                  className="w-full flex items-center justify-between p-2.5 rounded-xl hover:bg-white/10 text-left transition-all group cursor-pointer"
                >
                  <div className="flex items-center gap-3">
                    <div className="p-1.5 rounded-lg bg-black/40 border border-white/10 group-hover:border-[#D4AF37]/40 transition-colors">
                      {act.icon}
                    </div>
                    <div>
                      <div className="font-['Cairo'] text-xs font-semibold text-gray-200 group-hover:text-[#D4AF37] transition-colors">
                        {lang === 'ar' ? act.titleAr : act.titleEn}
                      </div>
                      <div className="text-[9px] font-mono text-gray-500 uppercase tracking-widest">
                        {act.category}
                      </div>
                    </div>
                  </div>
                  <ArrowRight className="w-3.5 h-3.5 text-gray-500 group-hover:text-[#22D3EE] group-hover:translate-x-1 transition-all" />
                </button>
              ))
            )}
          </div>

          {/* Macro Management Panel Column */}
          <div className="p-3 bg-black/30 overflow-y-auto flex flex-col justify-between space-y-4 custom-scrollbar">
            {/* If Recording UI */}
            {isRecording ? (
              <div className="space-y-4 flex-1 flex flex-col justify-between">
                <div className="space-y-3">
                  <div className="flex items-center gap-1 text-[10px] font-mono text-[#D4AF37] tracking-wider uppercase font-bold">
                    <Sparkles className="w-3 h-3 text-[#D4AF37]" />
                    <span>{lang === 'ar' ? 'تسمية الماكرو المسجل' : 'MACRO PARAMETERS'}</span>
                  </div>

                  <input
                    type="text"
                    value={macroName}
                    onChange={(e) => setMacroName(e.target.value)}
                    placeholder={lang === 'ar' ? 'اسم الماكرو...' : 'Macro name...'}
                    className="w-full bg-black/60 border border-red-500/30 text-xs rounded-lg p-2 focus:outline-none text-white focus:border-red-500/70"
                  />

                  {/* Add Custom Query Step */}
                  <div className="space-y-1 bg-black/40 p-2 rounded-lg border border-white/5">
                    <label className="text-[9px] font-mono text-gray-400 block uppercase">{lang === 'ar' ? 'إضافة استعلام بيانات مخصص:' : 'Record custom query:'}</label>
                    <div className="flex gap-1.5">
                      <input
                        type="text"
                        value={customQueryText}
                        onChange={(e) => setCustomQueryText(e.target.value)}
                        placeholder="e.g. Sentry Active..."
                        className="flex-1 bg-black/80 border border-white/10 text-[10px] rounded p-1.5 focus:outline-none text-white"
                      />
                      <button
                        onClick={handleAddCustomQuery}
                        className="px-2 bg-[#D4AF37] text-black hover:bg-[#F5D061] rounded font-bold text-[10px] transition-all cursor-pointer"
                      >
                        +
                      </button>
                    </div>
                  </div>

                  {/* Steps Live Preview */}
                  <div className="space-y-1 max-h-32 overflow-y-auto pr-1">
                    <span className="text-[9px] font-mono text-gray-500 block uppercase">{lang === 'ar' ? 'الخطوات المسجلة حالياً:' : 'Active steps preview:'}</span>
                    {recordedSteps.length === 0 ? (
                      <span className="text-[9px] text-gray-600 block italic">{lang === 'ar' ? '(انقر فوق عناصر القائمة لتسجيل الخطوات)' : '(Click list actions above to log steps)'}</span>
                    ) : (
                      recordedSteps.map((step, index) => (
                        <div key={index} className="flex justify-between items-center text-[9px] font-mono text-cyan-400 bg-white/5 p-1 rounded mb-1">
                          <span className="truncate flex-1">
                            <strong className="text-red-400">[{step.type}]</strong> {step.label}
                          </span>
                          <button
                            onClick={() => {
                              setRecordedSteps(prev => prev.filter((_, i) => i !== index));
                              audioManager.playNavBeep();
                            }}
                            className="text-gray-500 hover:text-red-400 ml-1.5"
                          >
                            ×
                          </button>
                        </div>
                      ))
                    )}
                  </div>
                </div>

                <div className="flex gap-2 text-xs pt-2">
                  <button
                    onClick={handleSaveMacro}
                    className="flex-1 py-1.5 bg-emerald-600 hover:bg-emerald-500 text-white font-bold rounded-lg text-center transition-all cursor-pointer"
                  >
                    {lang === 'ar' ? 'حفظ وإيقاف' : 'Save & Stop'}
                  </button>
                  <button
                    onClick={() => { setIsRecording(false); audioManager.playNavBeep(); }}
                    className="px-2 py-1.5 bg-white/5 hover:bg-white/10 text-gray-400 rounded-lg text-center transition-all cursor-pointer"
                  >
                    {lang === 'ar' ? 'إلغاء' : 'Cancel'}
                  </button>
                </div>
              </div>
            ) : (
              /* Saved Macros & Record Initial Trigger */
              <div className="space-y-4 flex-1 flex flex-col justify-between">
                <div className="space-y-2">
                  <div className="text-[10px] font-mono text-[#22D3EE] tracking-widest uppercase font-bold pb-1 border-b border-white/5">
                    {lang === 'ar' ? 'الماكرو المخصص المحفوظ' : 'SAVED CUSTOM MACROS'}
                  </div>

                  {macros.length === 0 ? (
                    <div className="text-center py-6 text-[11px] text-gray-500 font-['Cairo'] italic">
                      {lang === 'ar' ? 'لا يوجد ماكرو مسجل بعد' : 'No custom macros recorded yet.'}
                    </div>
                  ) : (
                    <div className="space-y-1.5 max-h-48 overflow-y-auto pr-1">
                      {macros.map((mac) => (
                        <div
                          key={mac.id}
                          onClick={() => {
                            if (onRunMacro) {
                              onRunMacro(mac);
                              onClose();
                            }
                          }}
                          className="flex items-center justify-between p-2 rounded-xl bg-white/5 hover:bg-white/10 cursor-pointer group text-left transition-all border border-transparent hover:border-[#D4AF37]/30"
                        >
                          <div className="truncate flex-1 mr-2">
                            <span className="font-['Cairo'] text-[11px] font-semibold text-gray-200 group-hover:text-[#D4AF37] block truncate">
                              {mac.name}
                            </span>
                            <span className="text-[8px] font-mono text-gray-500 uppercase">
                              {mac.steps.length} {lang === 'ar' ? 'خطوات' : 'Steps'}
                            </span>
                          </div>
                          <div className="flex items-center gap-1">
                            <button className="p-1 rounded hover:bg-black/40 text-emerald-400">
                              <Play className="w-3 h-3" />
                            </button>
                            <button
                              onClick={(e) => handleDeleteMacro(mac.id, e)}
                              className="p-1 rounded hover:bg-black/40 text-red-400 opacity-60 hover:opacity-100"
                            >
                              <Trash2 className="w-3 h-3" />
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                <button
                  onClick={handleStartRecording}
                  className="w-full py-2 bg-red-600/20 border border-red-500/40 hover:bg-red-600/30 text-red-300 font-bold text-xs rounded-xl flex items-center justify-center gap-1.5 transition-all cursor-pointer shadow-[0_0_10px_rgba(239,68,68,0.1)]"
                >
                  <span className="w-2 h-2 bg-red-500 rounded-full animate-pulse" />
                  <span>{lang === 'ar' ? 'تسجيل ماكرو جديد' : 'Record Custom Macro'}</span>
                </button>
              </div>
            )}
          </div>
        </div>

        <div className="px-4 py-2 bg-black/40 border-t border-white/10 flex items-center justify-between text-[10px] text-gray-400 font-mono">
          <span>{lang === 'ar' ? 'نظام الاوامر السريعة والماكرو الإمبراطوري' : 'Imperial Quick Command & Macro Nexus'}</span>
          <span className="flex items-center gap-1">ESC <span className="text-gray-500">to close</span></span>
        </div>
      </div>
    </div>
  );
};

