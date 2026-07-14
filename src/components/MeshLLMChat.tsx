import React, { useState, useRef, useEffect } from 'react';
import { Send, Cpu, Activity, User, Bot, Sparkles, Network } from 'lucide-react';
import { audioManager } from '../utils/audio';

export const MeshLLMChat: React.FC<{ lang: 'ar' | 'en' }> = ({ lang }) => {
  const [messages, setMessages] = useState<{ role: 'user' | 'assistant', content: string }[]>([
    { role: 'assistant', content: 'Mesh-LLM Grid initialized. Connected to 6 active compute nodes. Awaiting collaborative prompts.' }
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSend = () => {
    if (!input.trim() || isTyping) return;
    setMessages(prev => [...prev, { role: 'user', content: input }]);
    setInput('');
    setIsTyping(true);
    audioManager.playActionPulse();
    
    setTimeout(() => {
      setMessages(prev => [...prev, { role: 'assistant', content: `[Node 3 - Qwen3] Processing...\n[Node 5 - Gemma4] Cross-checking assertions...\n\nResult synthesized: The Imperial Grid operates at peak efficiency. Request "${input}" validated.` }]);
      setIsTyping(false);
      audioManager.playNotificationChime();
    }, 2000);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 h-[500px]">
      <div className="lg:col-span-3 glass-imperial rounded-2xl border border-[#D4AF37]/30 flex flex-col overflow-hidden relative">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(212,175,55,0.05)_0%,transparent_70%)] pointer-events-none" />
        
        <div className="p-4 border-b border-white/10 flex justify-between items-center bg-black/20 relative z-10">
          <div className="flex items-center gap-2">
            <Network className="w-5 h-5 text-[#D4AF37]" />
            <h2 className="font-['Cinzel'] font-bold text-white text-lg">Mesh-LLM MoA Console</h2>
          </div>
          <div className="flex items-center gap-2 px-3 py-1 bg-[#D4AF37]/10 rounded-full border border-[#D4AF37]/30">
            <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <span className="text-[10px] font-mono text-[#D4AF37]">6 NODES ACTIVE</span>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto p-4 space-y-4 relative z-10">
          {messages.map((msg, i) => (
            <div key={i} className={`flex gap-3 ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
              {msg.role === 'assistant' && (
                <div className="w-8 h-8 rounded-full bg-[#D4AF37]/20 border border-[#D4AF37]/50 flex items-center justify-center shrink-0">
                  <Bot className="w-4 h-4 text-[#D4AF37]" />
                </div>
              )}
              <div className={`max-w-[80%] rounded-2xl p-4 text-sm font-mono whitespace-pre-wrap ${
                msg.role === 'user' 
                  ? 'bg-[#22D3EE]/20 border border-[#22D3EE]/30 text-white' 
                  : 'bg-black/60 border border-white/10 text-gray-300'
              }`}>
                {msg.content}
              </div>
              {msg.role === 'user' && (
                <div className="w-8 h-8 rounded-full bg-[#22D3EE]/20 border border-[#22D3EE]/50 flex items-center justify-center shrink-0">
                  <User className="w-4 h-4 text-[#22D3EE]" />
                </div>
              )}
            </div>
          ))}
          {isTyping && (
            <div className="flex gap-3">
              <div className="w-8 h-8 rounded-full bg-[#D4AF37]/20 border border-[#D4AF37]/50 flex items-center justify-center shrink-0">
                <Bot className="w-4 h-4 text-[#D4AF37]" />
              </div>
              <div className="bg-black/60 border border-white/10 rounded-2xl p-4 flex gap-1 items-center h-12">
                <div className="w-2 h-2 rounded-full bg-[#D4AF37] animate-bounce" />
                <div className="w-2 h-2 rounded-full bg-[#D4AF37] animate-bounce" style={{ animationDelay: '0.2s' }} />
                <div className="w-2 h-2 rounded-full bg-[#D4AF37] animate-bounce" style={{ animationDelay: '0.4s' }} />
              </div>
            </div>
          )}
          <div ref={endRef} />
        </div>

        <div className="p-4 border-t border-white/10 bg-black/20 relative z-10">
          <div className="flex gap-2">
            <input 
              type="text" 
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSend()}
              placeholder="Enter distributed prompt..."
              className="flex-1 bg-black/40 border border-white/10 rounded-xl px-4 py-2 text-sm text-white focus:outline-none focus:border-[#D4AF37]/50 font-mono"
            />
            <button 
              onClick={handleSend}
              className="bg-[#D4AF37]/20 hover:bg-[#D4AF37]/40 border border-[#D4AF37]/50 text-white px-4 rounded-xl transition-colors flex items-center justify-center"
            >
              <Send className="w-4 h-4 text-[#D4AF37]" />
            </button>
          </div>
        </div>
      </div>

      <div className="space-y-4">
        <div className="glass-imperial p-5 rounded-2xl border border-emerald-500/30">
          <div className="flex justify-between items-center mb-4">
            <div className="text-xs font-mono text-emerald-400">CLUSTER LOAD</div>
            <Activity className="w-4 h-4 text-emerald-400" />
          </div>
          <div className="text-3xl font-bold font-mono text-white mb-2">42%</div>
          <div className="h-1.5 w-full bg-black rounded-full overflow-hidden">
            <div className="h-full bg-emerald-500 w-[42%]" />
          </div>
        </div>

        <div className="glass-imperial p-4 rounded-2xl border border-white/10 space-y-3 max-h-[300px] overflow-y-auto">
          <div className="text-[10px] font-mono text-gray-400 uppercase tracking-widest border-b border-white/10 pb-2">Active Nodes</div>
          {[
            { id: 'Node 1', model: 'Qwen3:30b', status: 'Routing' },
            { id: 'Node 2', model: 'Gemma4:26b', status: 'Generating' },
            { id: 'Node 3', model: 'DeepSeek:V2', status: 'Idle' },
            { id: 'Node 4', model: 'Llama3.2', status: 'Analyzing' },
            { id: 'Node 5', model: 'Mythos:9b', status: 'Idle' },
            { id: 'Node 6', model: 'Ollama-Proxy', status: 'Load Balancer' },
          ].map((n, i) => (
            <div key={i} className="flex justify-between items-center text-xs p-2 rounded bg-black/40 border border-white/5">
              <div>
                <div className="text-white font-bold">{n.id}</div>
                <div className="text-[9px] text-gray-500 font-mono">{n.model}</div>
              </div>
              <div className={`text-[9px] px-2 py-0.5 rounded uppercase font-bold ${
                n.status === 'Idle' ? 'text-gray-400 bg-gray-500/20' : 
                n.status === 'Load Balancer' ? 'text-[#22D3EE] bg-[#22D3EE]/20' : 
                'text-[#D4AF37] bg-[#D4AF37]/20 animate-pulse'
              }`}>
                {n.status}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
