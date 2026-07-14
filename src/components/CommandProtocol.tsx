import React, { useState } from 'react';
import { Play, Square, Save, RotateCcw, Terminal } from 'lucide-react';

interface CommandProtocolProps {
  lang: 'ar' | 'en';
}

interface CommandSequence {
  id: string;
  command: string;
  timestamp: string;
}

export const CommandProtocol: React.FC<CommandProtocolProps> = ({ lang }) => {
  const [isRecording, setIsRecording] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [sequence, setSequence] = useState<CommandSequence[]>([]);
  const [currentCommand, setCurrentCommand] = useState('');

  const toggleRecording = () => {
    setIsRecording(!isRecording);
    if (!isRecording) {
      setSequence([]);
    }
  };

  const addCommand = (e: React.FormEvent) => {
    e.preventDefault();
    if (!currentCommand.trim() || !isRecording) return;
    
    setSequence(prev => [...prev, {
      id: Math.random().toString(36).substring(7),
      command: currentCommand,
      timestamp: new Date().toLocaleTimeString()
    }]);
    setCurrentCommand('');
  };

  const playbackSequence = async () => {
    if (sequence.length === 0) return;
    setIsPlaying(true);
    
    for (let i = 0; i < sequence.length; i++) {
      // Simulate command execution delay
      await new Promise(resolve => setTimeout(resolve, 800));
      // In a real app, this would execute the command
    }
    
    setIsPlaying(false);
  };

  return (
    <div className="glass-imperial p-6 rounded-2xl border border-[#22D3EE]/30 mt-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-[#22D3EE] font-bold text-xl flex items-center gap-2 font-['Cinzel'] tracking-wide">
            <Terminal className="w-5 h-5 text-[#22D3EE]" /> 
            {lang === 'ar' ? 'بروتوكول الأوامر الآلي' : 'AUTOMATED COMMAND PROTOCOL'}
          </h3>
          <p className="text-gray-400 text-xs mt-1 font-['Cairo']">
            {lang === 'ar' ? 'تسجيل وتشغيل تسلسلات الأوامر الإمبراطورية' : 'Record and playback imperial command sequences'}
          </p>
        </div>
        
        <div className="flex gap-2">
          <button 
            onClick={toggleRecording}
            className={`px-3 py-1.5 rounded-lg border flex items-center gap-2 text-xs font-bold transition-colors
              ${isRecording 
                ? 'bg-red-900/30 border-red-500 text-red-400 animate-pulse' 
                : 'bg-black/50 border-gray-600 text-gray-400 hover:text-white'}`}
          >
            {isRecording ? <Square className="w-4 h-4" /> : <div className="w-3 h-3 rounded-full bg-red-500" />}
            {isRecording ? (lang === 'ar' ? 'إيقاف التسجيل' : 'STOP RECORDING') : (lang === 'ar' ? 'تسجيل إجراء' : 'RECORD SEQUENCE')}
          </button>
          
          <button 
            onClick={playbackSequence}
            disabled={isRecording || isPlaying || sequence.length === 0}
            className={`px-3 py-1.5 rounded-lg border flex items-center gap-2 text-xs font-bold transition-colors
              ${isPlaying 
                ? 'bg-[#22D3EE]/20 border-[#22D3EE] text-[#22D3EE] animate-pulse' 
                : sequence.length > 0 && !isRecording
                  ? 'bg-emerald-900/30 border-emerald-500 text-emerald-400 hover:bg-emerald-900/50'
                  : 'bg-black/50 border-gray-700 text-gray-600 cursor-not-allowed'}`}
          >
            <Play className="w-4 h-4" />
            {isPlaying ? (lang === 'ar' ? 'جاري التشغيل...' : 'PLAYING...') : (lang === 'ar' ? 'تشغيل التسلسل' : 'PLAY SEQUENCE')}
          </button>
        </div>
      </div>

      <div className="bg-[#050A18] rounded-xl border border-white/10 overflow-hidden">
        <div className="h-48 overflow-y-auto p-4 font-mono text-sm space-y-2">
          {sequence.length === 0 ? (
            <div className="h-full flex items-center justify-center text-gray-600 italic">
              {lang === 'ar' ? 'لا يوجد أوامر مسجلة حالياً.' : 'No commands recorded yet. Start recording.'}
            </div>
          ) : (
            sequence.map((item, idx) => (
              <div key={item.id} className="flex items-center gap-3 text-gray-300">
                <span className="text-[#22D3EE] text-xs">[{item.timestamp}]</span>
                <span className="text-gray-500">{idx + 1}.</span>
                <span className={isPlaying ? 'text-[#D4AF37] animate-pulse' : ''}>{item.command}</span>
              </div>
            ))
          )}
        </div>
        
        <form onSubmit={addCommand} className="border-t border-white/10 p-2 flex gap-2 bg-black/40">
          <span className="p-2 text-[#D4AF37] font-bold">{'>'}</span>
          <input
            type="text"
            value={currentCommand}
            onChange={(e) => setCurrentCommand(e.target.value)}
            disabled={!isRecording}
            placeholder={isRecording ? (lang === 'ar' ? 'أدخل الأمر...' : 'Enter command...') : (lang === 'ar' ? 'يجب بدء التسجيل أولاً' : 'Start recording to enter commands')}
            className="flex-1 bg-transparent text-white focus:outline-none font-mono text-sm placeholder:text-gray-600 disabled:opacity-50"
          />
        </form>
      </div>
    </div>
  );
};
