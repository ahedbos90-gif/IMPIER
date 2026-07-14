import React, { useState } from 'react';
import { ModuleId } from '../types';
import { Crown, Sparkles, Cpu, Activity, UserCheck, Database, DollarSign, Shield, Settings, ChevronUp, Layers, Terminal, MessageSquare } from 'lucide-react';
import { audioManager } from '../utils/audio';

interface FloatingNavDockProps {
  currentModule: ModuleId;
  onSelectModule: (mod: ModuleId) => void;
  lang: 'ar' | 'en';
}

export const FloatingNavDock: React.FC<FloatingNavDockProps> = ({ currentModule, onSelectModule, lang }) => {
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);

  const dockItems = [
    {
      id: 'entrance',
      labelAr: 'العرش الإمبراطوري',
      labelEn: 'Throne Room',
      icon: <Crown className="w-5 h-5" />,
      subModules: [
        { id: 'entrance', labelAr: 'البوابة الرئيسية', labelEn: 'Main Entrance' },
        { id: 'throne-room', labelAr: 'قاعة العرش v2', labelEn: 'Throne Hall v2' }
      ]
    },
    {
      id: 'nexus',
      labelAr: 'شبكة السيادة',
      labelEn: 'Sovereign Nexus',
      icon: <Sparkles className="w-5 h-5" />,
      subModules: [
        { id: 'nexus', labelAr: 'النواة المركزية', labelEn: 'Core Nexus' },
        { id: 'overview', labelAr: 'الاستراتيجية', labelEn: 'Strategic Overview' }
      ]
    },
    {
      id: 'control',
      labelAr: 'جناح التحكم',
      labelEn: 'Control Center',
      icon: <Cpu className="w-5 h-5" />,
      subModules: [
        { id: 'control', labelAr: 'إدارة الخدمات', labelEn: 'Services Mesh' },
        { id: 'integrations', labelAr: 'منظومة التكامل', labelEn: 'Integrations' },
        { id: 'drone', labelAr: 'المراقبة التكتيكية', labelEn: 'Tactical Drone View' },
        { id: 'admin', labelAr: 'أدوات الإدارة', labelEn: 'System Admin' }
      ]
    },
    {
      id: 'collective',
      labelAr: 'الـ 77 سيادياً',
      labelEn: '77 Sovereigns',
      icon: <UserCheck className="w-5 h-5" />,
      subModules: [
        { id: 'collective', labelAr: 'معرض الكيانات', labelEn: 'Entities Gallery' },
        { id: 'graph', labelAr: 'شبكة العلاقات', labelEn: 'Relationship Graph' }
      ]
    },
    {
      id: 'models',
      labelAr: 'النماذج الذكية',
      labelEn: 'AI Models',
      icon: <Database className="w-5 h-5" />,
      subModules: [
        { id: 'models', labelAr: 'مكتبة النماذج (270GB)', labelEn: 'Model Library' },
        { id: 'vector', labelAr: 'متجهات ChromaDB', labelEn: 'Vector DB' }
      ]
    },
    {
      id: 'forensics',
      labelAr: 'المرصاد الجنائي',
      labelEn: 'Almirsad Forensics',
      icon: <Shield className="w-5 h-5" />,
      subModules: [
        { id: 'forensics', labelAr: 'التحقيق والتحليل', labelEn: 'Forensic Suite' },
        { id: 'security', labelAr: 'العدالة الأمنية', labelEn: 'Security Justice' }
      ]
    },
    {
      id: 'wealth',
      labelAr: 'الخزينة والثروة',
      labelEn: 'Treasury',
      icon: <DollarSign className="w-5 h-5" />,
      subModules: [
        { id: 'wealth', labelAr: 'تتبع الأصول', labelEn: 'Assets Tracking' }
      ]
    },
    {
      id: 'chat',
      labelAr: 'المساعد الإمبراطوري',
      labelEn: 'AI Sovereign Chat',
      icon: <MessageSquare className="w-5 h-5" />,
      subModules: [
        { id: 'chat', labelAr: 'محادثة المساعد', labelEn: 'Chat Assistant' }
      ]
    },
    {
      id: 'settings',
      labelAr: 'الإعدادات',
      labelEn: 'Settings',
      icon: <Settings className="w-5 h-5" />,
      subModules: [
        { id: 'settings', labelAr: 'إعدادات النظام والوضوح', labelEn: 'Config & Visibility' }
      ]
    }
  ];

  return (
    <div className="fixed bottom-6 left-1/2 transform -translate-x-1/2 z-50 pointer-events-auto">
      <div className="relative">
        {/* Floating Dock Container with Glassmorphism & 3D shadow */}
        <div className="flex items-center gap-2 p-2 bg-[#050A18]/85 backdrop-blur-2xl rounded-2xl border border-[#D4AF37]/50 shadow-[0_20px_50px_rgba(0,0,0,0.8),inset_0_1px_2px_rgba(255,255,255,0.2)]">
          {dockItems.map((item) => {
            const isActive = currentModule === item.id || item.subModules.some((sub) => sub.id === currentModule);
            const isDropdownOpen = activeDropdown === item.id;

            return (
              <div
                key={item.id}
                className="relative"
                onMouseEnter={() => setActiveDropdown(item.id)}
                onMouseLeave={() => setActiveDropdown(null)}
              >
                <button
                  onClick={() => {
                    onSelectModule(item.id as ModuleId);
                    audioManager.playNavBeep();
                  }}
                  className={`w-12 h-12 rounded-xl flex items-center justify-center transition-all duration-300 transform-gpu relative group ${
                    isActive
                      ? 'bg-gradient-to-tr from-[#D4AF37] via-[#FFD700] to-[#D4AF37] text-[#050A18] shadow-[0_0_20px_rgba(212,175,55,0.7)] scale-110 -translate-y-2'
                      : 'bg-gradient-to-b from-[#14245C]/60 to-[#0A1228]/80 text-[#22D3EE] hover:text-[#D4AF37] hover:border-[#D4AF37] border border-white/10 hover:scale-105 hover:-translate-y-1'
                  }`}
                  title={lang === 'ar' ? item.labelAr : item.labelEn}
                >
                  {item.icon}
                  {/* Subtle active indicator dot */}
                  {isActive && (
                    <span className="absolute -bottom-1 w-1.5 h-1.5 bg-[#050A18] rounded-full" />
                  )}
                </button>

                {/* Sub-modules Dropdown Menu */}
                {isDropdownOpen && item.subModules.length > 0 && (
                  <div className="absolute bottom-16 left-1/2 transform -translate-x-1/2 w-48 p-2 rounded-xl bg-[#050A18]/95 backdrop-blur-xl border border-[#D4AF37]/40 shadow-[0_15px_40px_rgba(0,0,0,0.9)] animate-fade-in z-50">
                    <div className="text-[10px] font-['Cinzel'] text-[#D4AF37] px-2 py-1 border-b border-white/10 mb-1 flex items-center justify-between">
                      <span>{lang === 'ar' ? item.labelAr : item.labelEn}</span>
                      <ChevronUp className="w-3 h-3 text-[#D4AF37]" />
                    </div>
                    <div className="space-y-1">
                      {item.subModules.map((sub) => (
                        <button
                          key={sub.id}
                          onClick={() => {
                            onSelectModule(sub.id as ModuleId);
                            setActiveDropdown(null);
                            audioManager.playActionPulse();
                          }}
                          className={`w-full text-left px-2.5 py-1.5 rounded-lg text-xs font-['Cairo'] transition-all flex items-center justify-between ${
                            currentModule === sub.id
                              ? 'bg-[#D4AF37]/20 text-[#D4AF37] font-bold border border-[#D4AF37]/40'
                              : 'text-gray-300 hover:bg-white/10 hover:text-white'
                          }`}
                        >
                          <span>{lang === 'ar' ? sub.labelAr : sub.labelEn}</span>
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
