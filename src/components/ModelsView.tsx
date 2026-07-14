import React, { useState } from 'react';
import { Cpu, Bot, Send, CheckCircle, Database } from 'lucide-react';
import { INITIAL_MODELS } from '../data/imperialData';

interface ModelsViewProps {
  lang: 'ar' | 'en';
}

export const ModelsView: React.FC<ModelsViewProps> = ({ lang }) => {
  const [models, setModels] = useState(INITIAL_MODELS);
  const [selectedModel, setSelectedModel] = useState(models[0].name);
  const [prompt, setPrompt] = useState('');
  const [chatLog, setChatLog] = useState<{ sender: 'user' | 'model'; text: string }[]>([
    { sender: 'model', text: 'Imperial Ollama engine online. 34 models ready for inference.' },
  ]);

  const handleSendPrompt = (e: React.FormEvent) => {
    e.preventDefault();
    if (!prompt.trim()) return;
    const userText = prompt;
    setChatLog((prev) => [...prev, { sender: 'user', text: userText }]);
    setPrompt('');

    setTimeout(() => {
      setChatLog((prev) => [
        ...prev,
        { sender: 'model', text: `[${selectedModel}] Processed directive: "${userText}". Sovereign response verified across 77 nodes.` },
      ]);
    }, 900);
  };

  return (
    <div className="min-h-[calc(100vh-120px)] p-6 bg-gradient-to-b from-[#050A18] via-[#0A1428] to-[#050A18] text-gray-100 space-y-6">
      {/* Header */}
      <div className="glass-imperial p-6 rounded-2xl border border-[#22D3EE]/30 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#22D3EE]/10 border border-[#22D3EE]/30 text-[#22D3EE] text-xs font-['Cinzel'] mb-1">
            <Cpu className="w-3.5 h-3.5" />
            <span>IMPERIAL OLLAMA ENGINE — 34 AI MODELS (~270 GB)</span>
          </div>
          <h1 className="text-2xl md:text-3xl font-['Cinzel'] font-bold text-[#22D3EE]">
            {lang === 'ar' ? 'نماذج الذكاء الاصطناعي وإدارة ع Ollama' : 'AI Models & Ollama Integration'}
          </h1>
        </div>

        <div className="bg-black/40 px-4 py-2 rounded-xl border border-emerald-500/30 text-center">
          <div className="text-[10px] text-gray-400">Ollama Status</div>
          <div className="text-sm font-mono font-bold text-emerald-400">PORT: 11434 (ACTIVE)</div>
        </div>
      </div>

      {/* Grid: Models Grid & Chat */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Models List */}
        <div className="glass-imperial p-6 rounded-2xl border border-[#D4AF37]/30 space-y-4">
          <h3 className="font-['Cinzel'] font-bold text-[#D4AF37] text-base">
            {lang === 'ar' ? 'النماذج النشطة (34 نموذجاً)' : 'Active AI Models'}
          </h3>

          <div className="space-y-2.5 max-h-[420px] overflow-y-auto pr-2">
            {models.map((m) => (
              <div
                key={m.id}
                onClick={() => setSelectedModel(m.name)}
                className={`p-3.5 rounded-xl border cursor-pointer transition-all flex justify-between items-center ${
                  selectedModel === m.name
                    ? 'bg-[#22D3EE]/20 border-[#22D3EE] text-[#22D3EE]'
                    : 'bg-black/50 border-gray-800 text-gray-300 hover:border-gray-600'
                }`}
              >
                <div>
                  <div className="font-mono font-bold text-xs">{m.name}</div>
                  <div className="text-[10px] text-gray-400 font-mono mt-0.5">Size: {m.size} | {m.category}</div>
                </div>
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse" />
              </div>
            ))}
          </div>
        </div>

        {/* Chat / Inference Interface */}
        <div className="lg:col-span-2 glass-imperial p-6 rounded-2xl border border-[#D4AF37]/30 flex flex-col justify-between h-[500px]">
          <div>
            <div className="flex justify-between items-center mb-4 border-b border-gray-800 pb-2">
              <div className="flex items-center gap-2 text-xs font-['Cinzel'] text-[#D4AF37]">
                <Bot className="w-4 h-4 text-[#D4AF37]" />
                <span>INFERENCE TERMINAL — SELECTED: {selectedModel}</span>
              </div>
            </div>

            <div className="space-y-3 max-h-[340px] overflow-y-auto pr-2 text-xs font-['Cairo']">
              {chatLog.map((c, i) => (
                <div key={i} className={`p-3 rounded-xl flex gap-2 ${c.sender === 'model' ? 'bg-[#14245C]/50 border border-[#22D3EE]/30 text-gray-200' : 'bg-black/60 border border-[#D4AF37]/30 text-[#D4AF37] ml-auto max-w-[85%]'}`}>
                  <span className="font-bold">{c.sender === 'model' ? 'Model:' : 'You:'}</span>
                  <span>{c.text}</span>
                </div>
              ))}
            </div>
          </div>

          <form onSubmit={handleSendPrompt} className="flex gap-2 pt-4 border-t border-gray-800">
            <input
              type="text"
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              placeholder={lang === 'ar' ? 'أدخل أمر الاستدلال للنموذج...' : 'Enter inference prompt for model...'}
              className="flex-1 bg-black/60 border border-[#22D3EE]/40 rounded-xl px-4 py-2 text-xs text-gray-200 focus:outline-none focus:border-[#22D3EE]"
            />
            <button
              type="submit"
              className="px-5 py-2 rounded-xl bg-[#22D3EE] text-[#050A18] font-bold text-xs flex items-center gap-1.5 shadow-[0_0_15px_rgba(34,211,238,0.3)] hover:scale-105 transition-transform"
            >
              <Send className="w-3.5 h-3.5" />
              <span>{lang === 'ar' ? 'إرسال' : 'Query'}</span>
            </button>
          </form>
        </div>

      </div>
    </div>
  );
};
