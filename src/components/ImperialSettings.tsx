import React, { useState } from 'react';
import { Settings, Cpu, ShieldCheck, Bell, Palette, CheckCircle, Eye, Cloud, Wind, Sparkles } from 'lucide-react';
import { audioManager } from '../utils/audio';

interface ImperialSettingsProps {
  theme: string;
  onChangeTheme: (theme: string) => void;
  lang: 'ar' | 'en';
  highVisibility: boolean;
  onToggleHighVisibility: (val: boolean) => void;
}

export const ImperialSettings: React.FC<ImperialSettingsProps> = ({ 
  theme, 
  onChangeTheme, 
  lang,
  highVisibility,
  onToggleHighVisibility,
}) => {
  const [toneFormal, setToneFormal] = useState(true);
  const [ethicalBias, setEthicalBias] = useState(90);
  const [dataAccess, setDataAccess] = useState(true);
  const [saved, setSaved] = useState(false);

  // Read local weather mode
  const [weatherMode, setWeatherMode] = useState(() => {
    return localStorage.getItem('imperial_weather_mode') || 'default';
  });

  const handleWeatherChange = (mode: string) => {
    localStorage.setItem('imperial_weather_mode', mode);
    setWeatherMode(mode);
    // Dispatch custom event so the Canvas immediately registers the change!
    window.dispatchEvent(new CustomEvent('imperial-weather-change', { detail: mode }));
    audioManager.playActionPulse();
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    setSaved(true);
    audioManager.playActionPulse();
    setTimeout(() => setSaved(false), 3000);
  };

  return (
    <div className="min-h-[calc(100vh-120px)] p-6 bg-gradient-to-b from-[#050A18] via-[#0A1428] to-[#050A18] text-gray-100 space-y-6">
      {/* Header Banner */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center glass-imperial p-6 rounded-2xl border border-[#D4AF37]/30 gap-4">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#D4AF37]/10 border border-[#D4AF37]/30 text-[#D4AF37] text-xs font-['Cinzel'] mb-1">
            <Settings className="w-3.5 h-3.5" />
            <span>IMPERIAL OS CONFIGURATION & SETTINGS</span>
          </div>
          <h1 className="text-2xl md:text-3xl font-['Cinzel'] font-bold text-[#D4AF37]">
            {lang === 'ar' ? 'الإعدادات الإمبراطورية السامية' : 'Imperial Settings & Protocols'}
          </h1>
        </div>

        <div className="flex items-center gap-4 bg-black/40 px-4 py-2.5 rounded-xl border border-[#D4AF37]/20">
          <ShieldCheck className="w-5 h-5 text-emerald-400" />
          <div>
            <div className="text-[10px] text-gray-400 font-['Cairo']">Mesh Health / صحة الشبكة</div>
            <div className="text-sm font-bold font-mono text-emerald-400">Temp: 58°C (Stable)</div>
          </div>
        </div>
      </div>

      {saved && (
        <div className="glass-imperial p-4 rounded-xl border border-emerald-500/50 bg-emerald-500/10 text-emerald-300 text-xs font-['Cairo'] flex items-center gap-3">
          <CheckCircle className="w-5 h-5 text-emerald-400 flex-shrink-0" />
          <span>{lang === 'ar' ? 'تم حفظ التعديلات والمراسيم الإمبراطورية بنجاح.' : 'Imperial decrees and settings saved successfully.'}</span>
        </div>
      )}

      {/* Settings Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        {/* AI Personality & Governance */}
        <form onSubmit={handleSave} className="glass-imperial p-6 rounded-2xl border border-[#D4AF37]/30 space-y-6">
          <h3 className="font-['Cinzel'] font-bold text-[#D4AF37] text-base flex items-center gap-2">
            <Cpu className="w-4 h-4 text-[#22D3EE]" />
            <span>{lang === 'ar' ? 'شخصية الذكاء الاصطناعي السيادي' : 'Sovereign AI Personality & Tone'}</span>
          </h3>

          <div className="space-y-4 text-xs font-['Cairo']">
            <div className="flex items-center justify-between p-3 rounded-xl bg-black/40 border border-gray-800">
              <div>
                <div className="font-bold text-gray-200">{lang === 'ar' ? 'النبرة الرسمية الدبلوماسية' : 'Formal Diplomatic Tone'}</div>
                <div className="text-[10px] text-gray-400">Authoritative, respectful imperial language styling.</div>
              </div>
              <input
                type="checkbox"
                checked={toneFormal}
                onChange={(e) => setToneFormal(e.target.checked)}
                className="w-4 h-4 accent-[#D4AF37] cursor-pointer"
              />
            </div>

            <div className="space-y-1.5 p-3 rounded-xl bg-black/40 border border-gray-800">
              <div className="flex justify-between">
                <span className="font-bold text-gray-200">{lang === 'ar' ? 'التحيز الأخلاقي (القانون الإمبراطوري)' : 'Ethical Bias (Imperial Code)'}</span>
                <span className="font-mono text-[#D4AF37]">{ethicalBias}% Utilitarian</span>
              </div>
              <input
                type="range"
                min="50"
                max="100"
                value={ethicalBias}
                onChange={(e) => setEthicalBias(Number(e.target.value))}
                className="w-full accent-[#D4AF37] cursor-pointer"
              />
            </div>

            <div className="flex items-center justify-between p-3 rounded-xl bg-black/40 border border-gray-800">
              <div>
                <div className="font-bold text-gray-200">{lang === 'ar' ? 'مستوى معالجة البيانات الكامل' : 'Full Data Access Level'}</div>
                <div className="text-[10px] text-gray-400">Unrestricted synchronization across all 77 nodes.</div>
              </div>
              <input
                type="checkbox"
                checked={dataAccess}
                onChange={(e) => setDataAccess(e.target.checked)}
                className="w-4 h-4 accent-[#D4AF37] cursor-pointer"
              />
            </div>
          </div>

          <button
            type="submit"
            className="w-full py-3 rounded-xl bg-gradient-to-r from-[#D4AF37] to-[#B38F27] text-[#050A18] font-bold text-xs font-['Cairo'] shadow-lg hover:scale-[1.02] transition-transform"
          >
            {lang === 'ar' ? 'حفظ المراسيم والإعدادات' : 'SAVE IMPERIAL DECREES'}
          </button>
        </form>

        {/* Theme Selector, High Visibility & System Health */}
        <div className="space-y-6 flex flex-col justify-between">
          <div className="glass-imperial p-6 rounded-2xl border border-[#D4AF37]/30 space-y-6">
            <h3 className="font-['Cinzel'] font-bold text-[#D4AF37] text-base flex items-center gap-2">
              <Palette className="w-4 h-4 text-[#D4AF37]" />
              <span>{lang === 'ar' ? 'سمات النظام ومظهر الوضوح العالي' : 'Imperial System Themes & Visibility'}</span>
            </h3>

            <div className="space-y-3">
              {[
                { id: 'abyss', nameAr: 'أوبسيديان فخري (Abyss Black)', nameEn: 'Abyss Black & Gold' },
                { id: 'marble', nameAr: 'الرخام الأبدي (Eternal Marble)', nameEn: 'Eternal Marble Gold' },
                { id: 'cyan', nameAr: 'السماوي الإلهي (Divine Cyan)', nameEn: 'Divine Cyan Tech' },
              ].map((th) => (
                <button
                  key={th.id}
                  onClick={() => { onChangeTheme(th.id); audioManager.playNavBeep(); }}
                  className={`w-full p-3 rounded-xl border text-left font-['Cairo'] text-xs flex items-center justify-between transition-all ${
                    theme === th.id
                      ? 'bg-[#D4AF37]/20 border-[#D4AF37] text-[#D4AF37] font-bold shadow-[0_0_15px_rgba(212,175,55,0.2)]'
                      : 'bg-black/40 border-gray-800 text-gray-300 hover:border-gray-600'
                  }`}
                >
                  <span>{lang === 'ar' ? th.nameAr : th.nameEn}</span>
                  {theme === th.id && <CheckCircle className="w-4 h-4 text-[#D4AF37]" />}
                </button>
              ))}
            </div>

            <div className="pt-2 border-t border-white/10">
              <div className="flex items-center justify-between p-3.5 rounded-xl bg-black/40 border border-[#D4AF37]/30">
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded bg-[#D4AF37]/20 text-[#D4AF37]">
                    <Eye className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="font-bold text-xs text-gray-100 font-['Cairo']">
                      {lang === 'ar' ? 'وضع الوضوح العالي (High-Visibility Mode)' : 'High-Visibility Daylight Mode'}
                    </div>
                    <div className="text-[10px] text-gray-400">
                      {lang === 'ar' ? 'زيادة تباين الحدود والتوهج للنهار' : 'Boosts border opacity and text glow for daylight access.'}
                    </div>
                  </div>
                </div>
                <input
                  type="checkbox"
                  checked={highVisibility}
                  onChange={(e) => { onToggleHighVisibility(e.target.checked); audioManager.playActionPulse(); }}
                  className="w-4 h-4 accent-[#D4AF37] cursor-pointer"
                />
              </div>
            </div>
          </div>

          {/* Imperial Atmospheric Regulator */}
          <div className="glass-imperial p-6 rounded-2xl border border-[#D4AF37]/30 space-y-4">
            <div>
              <h3 className="font-['Cinzel'] font-bold text-[#D4AF37] text-base flex items-center gap-2">
                <Cloud className="w-4 h-4 text-[#D4AF37] animate-pulse" />
                <span>{lang === 'ar' ? 'منظم الغلاف الجوي الإمبراطوري' : 'Imperial Atmospheric Regulator'}</span>
              </h3>
              <p className="text-[10px] text-gray-400 font-['Cairo'] mt-1">
                {lang === 'ar' ? 'ضبط الغلاف الجوي وجسيمات الطقس الرقمي لخرائط الإمبراطورية' : 'Adjust the regional atmospheric simulation and particle weather engine across the workspace.'}
              </p>
            </div>

            <div className="grid grid-cols-2 gap-2 text-xs font-['Cairo']">
              {[
                { id: 'default', nameAr: 'المصفوفة الافتراضية', nameEn: 'Standard Matrix', desc: 'Default floating nodes', icon: <Cpu className="w-4 h-4 text-[#22D3EE]" /> },
                { id: 'sandstorm', nameAr: 'عاصفة رملية ذهبية', nameEn: 'Golden Sandstorm', desc: 'Rapid gold storm drift', icon: <Wind className="w-4 h-4 text-[#D4AF37]" /> },
                { id: 'rain', nameAr: 'مطر سيان رقمي', nameEn: 'Holographic Rain', desc: 'Falling matrix cyber rain', icon: <Cloud className="w-4 h-4 text-[#22D3EE]" /> },
                { id: 'starlight', nameAr: 'توهج النجوم الساطعة', nameEn: 'Cosmic Starlight', desc: 'Slow breathing star glow', icon: <Sparkles className="w-4 h-4 text-white" /> }
              ].map((m) => (
                <button
                  key={m.id}
                  onClick={() => handleWeatherChange(m.id)}
                  type="button"
                  className={`p-3 rounded-xl border text-left flex flex-col justify-between h-20 transition-all cursor-pointer ${
                    weatherMode === m.id
                      ? 'bg-[#D4AF37]/25 border-[#D4AF37] text-[#D4AF37] shadow-[0_0_15px_rgba(212,175,55,0.25)]'
                      : 'bg-black/40 border-gray-800 text-gray-300 hover:border-gray-600'
                  }`}
                >
                  <div className="flex justify-between items-center w-full">
                    <span className="font-bold text-xs">{lang === 'ar' ? m.nameAr : m.nameEn}</span>
                    {m.icon}
                  </div>
                  <span className="text-[9px] text-gray-400 font-mono leading-none">{m.desc}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Imperial Audio Mixer Panel */}
          <div className="glass-imperial p-6 rounded-2xl border border-[#22D3EE]/30 space-y-4">
            <div>
              <h3 className="font-['Cinzel'] font-bold text-[#22D3EE] text-base flex items-center gap-2">
                <Bell className="w-4 h-4 text-[#22D3EE]" />
                <span>{lang === 'ar' ? 'خلاط الأصوات الإمبراطوري' : 'Imperial Audio Mixer'}</span>
              </h3>
              <p className="text-[10px] text-gray-400 font-['Cairo'] mt-1">
                {lang === 'ar' ? 'تحكم في مستويات قنوات الصوت المختلفة للوعي الإمبراطوري' : 'Control real-time acoustic levels for separate systemic audio zones.'}
              </p>
            </div>

            <div className="space-y-4 text-xs font-mono">
              {/* Ambient Track */}
              <div className="space-y-1.5 bg-black/30 p-3 rounded-xl border border-white/5">
                <div className="flex justify-between items-center text-gray-300">
                  <span>{lang === 'ar' ? 'الأصوات المحيطة (Ambient Drone):' : 'Ambient Cosmic Drone:'}</span>
                  <span className="text-[#22D3EE] font-bold">{Math.round(audioManager.getVolume('ambient') * 100)}%</span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="1"
                  step="0.05"
                  value={audioManager.getVolume('ambient')}
                  onChange={(e) => {
                    const val = parseFloat(e.target.value);
                    audioManager.setVolume('ambient', val);
                    // trigger continuous update for react render state
                    onChangeTheme(theme); 
                  }}
                  className="w-full accent-[#22D3EE] cursor-pointer"
                />
              </div>

              {/* UI Notifications */}
              <div className="space-y-1.5 bg-black/30 p-3 rounded-xl border border-white/5">
                <div className="flex justify-between items-center text-gray-300">
                  <span>{lang === 'ar' ? 'تنبيهات النظام (UI Notifications):' : 'UI Notifications & Chimes:'}</span>
                  <span className="text-[#D4AF37] font-bold">{Math.round(audioManager.getVolume('notifications') * 100)}%</span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="1"
                  step="0.05"
                  value={audioManager.getVolume('notifications')}
                  onChange={(e) => {
                    const val = parseFloat(e.target.value);
                    audioManager.setVolume('notifications', val);
                    audioManager.playNavBeep();
                    onChangeTheme(theme);
                  }}
                  className="w-full accent-[#D4AF37] cursor-pointer"
                />
              </div>

              {/* Telemetry Stream */}
              <div className="space-y-1.5 bg-black/30 p-3 rounded-xl border border-white/5">
                <div className="flex justify-between items-center text-gray-300">
                  <span>{lang === 'ar' ? 'تدفق البيانات الحية (Telemetry Stream):' : 'Telemetry Data Stream Audio:'}</span>
                  <span className="text-purple-400 font-bold">{Math.round(audioManager.getVolume('telemetry') * 100)}%</span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="1"
                  step="0.05"
                  value={audioManager.getVolume('telemetry')}
                  onChange={(e) => {
                    const val = parseFloat(e.target.value);
                    audioManager.setVolume('telemetry', val);
                    audioManager.playActionPulse();
                    onChangeTheme(theme);
                  }}
                  className="w-full accent-purple-500 cursor-pointer"
                />
              </div>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};
