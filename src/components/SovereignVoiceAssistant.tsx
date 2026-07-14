import React, { useState, useEffect, useRef } from 'react';
import { Mic, MicOff, Volume2, Navigation, Search, AlertCircle, X, Check } from 'lucide-react';
import { audioManager } from '../utils/audio';

interface SovereignVoiceAssistantProps {
  currentModule: string;
  onNavigate: (module: string) => void;
  lang: 'ar' | 'en';
}

export const SovereignVoiceAssistant: React.FC<SovereignVoiceAssistantProps> = ({
  currentModule,
  onNavigate,
  lang,
}) => {
  const [isListening, setIsListening] = useState(false);
  const [transcript, setTranscript] = useState('');
  const [statusMessage, setStatusMessage] = useState('');
  const [isSupported, setIsSupported] = useState(true);
  const [waveHeights, setWaveHeights] = useState<number[]>([10, 10, 10, 10, 10, 10, 10, 10]);
  const [lastCommand, setLastCommand] = useState<string | null>(null);
  const [isOpen, setIsOpen] = useState(false);

  const recognitionRef = useRef<any>(null);
  const waveTimerRef = useRef<number | null>(null);

  // Initialize Speech Recognition
  useEffect(() => {
    const SpeechRecognition =
      (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;

    if (!SpeechRecognition) {
      setIsSupported(false);
      return;
    }

    const rec = new SpeechRecognition();
    rec.continuous = false;
    rec.interimResults = false;
    rec.lang = lang === 'ar' ? 'ar-SA' : 'en-US';

    rec.onstart = () => {
      setIsListening(true);
      setStatusMessage(lang === 'ar' ? 'جاري الاستماع...' : 'Listening...');
      audioManager.playNavBeep();
      // Start dynamic wave animation
      animateWave();
    };

    rec.onresult = (event: any) => {
      const resultText = event.results[0][0].transcript;
      setTranscript(resultText);
      handleVoiceCommand(resultText);
    };

    rec.onerror = (event: any) => {
      console.error('Speech recognition error:', event.error);
      setIsListening(false);
      setStatusMessage(
        lang === 'ar' ? 'خطأ في التعرف على الصوت' : `Error: ${event.error}`
      );
      stopWave();
    };

    rec.onend = () => {
      setIsListening(false);
      stopWave();
    };

    recognitionRef.current = rec;

    return () => {
      if (recognitionRef.current) {
        recognitionRef.current.abort();
      }
      stopWave();
    };
  }, [lang]);

  // Handle Voice Commands
  const handleVoiceCommand = (command: string) => {
    const normCommand = command.toLowerCase().trim();
    setLastCommand(command);

    // English Navigation Rules
    if (
      normCommand.includes('entrance') ||
      normCommand.includes('portal') ||
      normCommand.includes('home') ||
      normCommand.includes('الرئيسية') ||
      normCommand.includes('بوابة الدخول')
    ) {
      onNavigate('entrance');
      notifyCommandSuccess(lang === 'ar' ? 'تم الانتقال إلى البوابة الرئيسية' : 'Navigating to Entrance Portal');
    } else if (
      normCommand.includes('nexus') ||
      normCommand.includes('sovereign nexus') ||
      normCommand.includes('المركز') ||
      normCommand.includes('النفوذ')
    ) {
      onNavigate('nexus');
      notifyCommandSuccess(lang === 'ar' ? 'تم الانتقال إلى مركز النفوذ' : 'Navigating to Sovereign Nexus');
    } else if (
      normCommand.includes('collective') ||
      normCommand.includes('sovereigns') ||
      normCommand.includes('entities') ||
      normCommand.includes('الوعي') ||
      normCommand.includes('الكيانات')
    ) {
      onNavigate('collective');
      notifyCommandSuccess(lang === 'ar' ? 'تم الانتقال إلى الوعي الجماعي' : 'Navigating to Collective Sovereigns');
    } else if (
      normCommand.includes('drone') ||
      normCommand.includes('aerial') ||
      normCommand.includes('tactical') ||
      normCommand.includes('طائرات') ||
      normCommand.includes('المراقبة')
    ) {
      onNavigate('drone');
      notifyCommandSuccess(lang === 'ar' ? 'تم الانتقال إلى منظومة المراقبة التكتيكية' : 'Navigating to Tactical Drone View');
    } else if (
      normCommand.includes('graph') ||
      normCommand.includes('neural') ||
      normCommand.includes('relations') ||
      normCommand.includes('العلاقات') ||
      normCommand.includes('الشبكة')
    ) {
      onNavigate('graph');
      notifyCommandSuccess(lang === 'ar' ? 'تم الانتقال إلى شبكة العلاقات السيادية' : 'Navigating to Graph View');
    } else if (
      normCommand.includes('overview') ||
      normCommand.includes('strategic') ||
      normCommand.includes('نظرة عامة') ||
      normCommand.includes('التحليل')
    ) {
      onNavigate('overview');
      notifyCommandSuccess(lang === 'ar' ? 'تم الانتقال إلى التحليل الاستراتيجي' : 'Navigating to Strategic Overview');
    } else if (
      normCommand.includes('chat') ||
      normCommand.includes('vizier') ||
      normCommand.includes('الوزير') ||
      normCommand.includes('مساعد')
    ) {
      onNavigate('chat');
      notifyCommandSuccess(lang === 'ar' ? 'تم الانتقال إلى مساعد الوزير الرقمي' : 'Navigating to Digital Vizier');
    } else if (
      normCommand.includes('settings') ||
      normCommand.includes('config') ||
      normCommand.includes('إعدادات') ||
      normCommand.includes('النظام')
    ) {
      onNavigate('settings');
      notifyCommandSuccess(lang === 'ar' ? 'تم الانتقال إلى إعدادات النظام' : 'Navigating to Imperial Settings');
    } else if (
      normCommand.includes('truth') ||
      normCommand.includes('judge') ||
      normCommand.includes('قاضي') ||
      normCommand.includes('الحقيقة')
    ) {
      onNavigate('truth-judge');
      notifyCommandSuccess(lang === 'ar' ? 'تم الانتقال إلى محكمة الحقيقة الرقمية' : 'Navigating to Truth Judge');
    } else if (
      normCommand.includes('search') ||
      normCommand.includes('query') ||
      normCommand.includes('بحث') ||
      normCommand.includes('استعلام')
    ) {
      // Run queries or show notification
      audioManager.playNotificationChime();
      setStatusMessage(lang === 'ar' ? `جاري البحث عن: ${command}` : `Query executed: "${command}"`);
    } else {
      setStatusMessage(
        lang === 'ar' 
          ? `الأمر غير معروف: "${command}"` 
          : `Command unrecognized: "${command}"`
      );
      audioManager.playActionPulse();
    }
  };

  const notifyCommandSuccess = (msg: string) => {
    setStatusMessage(msg);
    audioManager.playNotificationChime();
    setTimeout(() => {
      setStatusMessage('');
      setTranscript('');
    }, 4000);
  };

  // Simulate audio input wave
  const animateWave = () => {
    waveTimerRef.current = window.setInterval(() => {
      setWaveHeights(
        Array.from({ length: 8 }, () => Math.floor(Math.random() * 32) + 6)
      );
    }, 100);
  };

  const stopWave = () => {
    if (waveTimerRef.current) {
      clearInterval(waveTimerRef.current);
      waveTimerRef.current = null;
    }
    setWaveHeights([10, 10, 10, 10, 10, 10, 10, 10]);
  };

  const toggleListening = () => {
    if (!isSupported) return;

    if (isListening) {
      recognitionRef.current.stop();
    } else {
      setTranscript('');
      setStatusMessage('');
      recognitionRef.current.start();
    }
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-3 font-mono">
      {/* Floating control trigger node */}
      <button
        id="voice-assistant-orb"
        onClick={() => {
          setIsOpen(!isOpen);
          audioManager.playActionPulse();
        }}
        className={`w-12 h-12 rounded-full flex items-center justify-center border transition-all cursor-pointer shadow-[0_0_20px_rgba(34,211,238,0.3)] hover:scale-105 active:scale-95 ${
          isOpen
            ? 'bg-[#D4AF37]/20 border-[#D4AF37] text-[#D4AF37]'
            : 'bg-black/80 border-[#22D3EE]/50 text-[#22D3EE]'
        }`}
      >
        <Mic className={`w-5 h-5 ${isListening ? 'animate-pulse text-[#D4AF37]' : ''}`} />
      </button>

      {/* Assistant expanded panel */}
      {isOpen && (
        <div className="w-80 glass-imperial border border-[#22D3EE]/40 rounded-2xl p-4 shadow-[0_0_30px_rgba(34,211,238,0.25)] relative overflow-hidden flex flex-col gap-3 animate-fade-in text-[11px]">
          {/* Cybernetic header decoration */}
          <div className="absolute top-0 inset-x-0 h-[2px] bg-gradient-to-r from-transparent via-[#22D3EE] to-transparent" />
          
          <div className="flex justify-between items-center border-b border-[#22D3EE]/20 pb-2">
            <span className="text-[10px] tracking-widest text-[#22D3EE] font-bold">SOVEREIGN VOICE LINK</span>
            <button
              onClick={() => setIsOpen(false)}
              className="text-gray-400 hover:text-white"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {!isSupported ? (
            <div className="p-3 bg-red-950/40 border border-red-500/30 rounded-xl text-red-400 flex items-start gap-2">
              <AlertCircle className="w-4 h-4 flex-shrink-0 mt-0.5" />
              <span>
                {lang === 'ar'
                  ? 'متصفحك لا يدعم التعرف على الكلام. يرجى استخدام متصفح حديث.'
                  : 'Web Speech API is not supported in this browser. Please try Chrome/Edge.'}
              </span>
            </div>
          ) : (
            <>
              {/* Mic state and visual sound wave representation */}
              <div className="flex flex-col items-center py-4 bg-black/40 rounded-xl border border-white/5 gap-3">
                <button
                  onClick={toggleListening}
                  className={`w-14 h-14 rounded-full flex items-center justify-center border-2 transition-all duration-300 relative group cursor-pointer ${
                    isListening
                      ? 'bg-red-500/20 border-red-500 text-red-500 shadow-[0_0_20px_rgba(239,68,68,0.4)]'
                      : 'bg-cyan-500/10 border-cyan-500 text-cyan-400 shadow-[0_0_15px_rgba(34,211,238,0.2)]'
                  }`}
                >
                  {isListening ? (
                    <MicOff className="w-6 h-6 animate-pulse" />
                  ) : (
                    <Mic className="w-6 h-6 group-hover:scale-110 transition-transform" />
                  )}
                  {isListening && (
                    <span className="absolute inset-0 rounded-full border border-red-500 animate-ping opacity-75" />
                  )}
                </button>

                {/* Animated wave representation */}
                <div className="flex items-end justify-center gap-[3px] h-10 px-4 w-full">
                  {waveHeights.map((h, i) => (
                    <div
                      key={i}
                      style={{ height: `${h}px` }}
                      className={`w-1 rounded-full transition-all duration-75 ${
                        isListening ? 'bg-[#D4AF37]' : 'bg-[#22D3EE]/30'
                      }`}
                    />
                  ))}
                </div>

                <span className="text-[9px] text-gray-400">
                  {isListening
                    ? (lang === 'ar' ? 'اضغط للإيقاف' : 'Click to disable')
                    : (lang === 'ar' ? 'اضغط للتحدث والاستعلام' : 'Click to authorize microphone')}
                </span>
              </div>

              {/* Live Output */}
              {(transcript || statusMessage) && (
                <div className="bg-black/60 border border-[#22D3EE]/25 p-3 rounded-xl flex flex-col gap-1.5 font-sans">
                  {transcript && (
                    <div className="flex flex-col">
                      <span className="text-[8px] font-mono text-gray-500 uppercase tracking-widest">
                        {lang === 'ar' ? 'تم التقاط الصوت' : 'SPEECH INPUT'}
                      </span>
                      <p className="text-gray-200 font-semibold">{transcript}</p>
                    </div>
                  )}
                  {statusMessage && (
                    <div className="flex items-center gap-1.5 text-[#D4AF37] border-t border-white/5 pt-1.5 mt-1 text-[11px] font-['Cairo']">
                      <Volume2 className="w-3.5 h-3.5 flex-shrink-0" />
                      <span>{statusMessage}</span>
                    </div>
                  )}
                </div>
              )}

              {/* Supported Command List Overlay Toggle */}
              <div className="p-2.5 bg-[#050A18]/80 border border-[#22D3EE]/15 rounded-xl text-[10px] space-y-1">
                <div className="text-[9px] text-gray-500 font-bold uppercase tracking-wider mb-1">
                  {lang === 'ar' ? 'أوامر الملاحة المدعومة' : 'SUPPORTED DIRECTIVES'}
                </div>
                <div className="grid grid-cols-2 gap-1 text-[9px] text-gray-400">
                  <div>• "go home" / الرئيسية</div>
                  <div>• "go nexus" / المركز</div>
                  <div>• "go sovereigns" / الوعي</div>
                  <div>• "go drone" / المراقبة</div>
                  <div>• "go graph" / الشبكة</div>
                  <div>• "go strategic" / التحليل</div>
                </div>
              </div>
            </>
          )}
        </div>
      )}
    </div>
  );
};
