import React, { useState, useRef, useEffect } from 'react';
import { Send, Cpu, Activity, User, Bot, Sparkles, Network, ArrowRight, CheckCircle2, Zap, Hourglass } from 'lucide-react';
import { audioManager } from '../utils/audio';
import { sendMeshChat, sendMeshMoa, MeshResponse } from '../utils/api';
import { motion, AnimatePresence } from 'motion/react';

export const MeshLLMMoAConsole: React.FC<{ lang: 'ar' | 'en' }> = ({ lang }) => {
  const [prompt, setPrompt] = useState('Verify structural alignment of the 77 collective entities');
  const [messages, setMessages] = useState<{ role: 'user' | 'assistant', content: string, latency?: number, tps?: number }[]>([
    { 
      role: 'assistant', 
      content: lang === 'ar' 
        ? 'شبكة Mesh-LLM الموزعة نشطة وبكامل طاقتها. متصل بـ 6 عقد حوسبة مدمجة. أدخل موجهك لبدء المحاكاة التشاركية (MoA).'
        : 'Distributed Mesh-LLM cluster operational. Linked with 6 collaborative compute nodes. Enter your prompt to begin Mixture-of-Agents (MoA) synthesis.' 
    }
  ]);
  const [isSynthesizing, setIsSynthesizing] = useState(false);
  const [clusterLoad, setClusterLoad] = useState(42);
  const [activeNodes, setActiveNodes] = useState([
    { id: 'node-1', name: 'Node-1 (Qwen3:30b)', role: 'Proposer / Algorithmist', status: 'Idle', load: 12 },
    { id: 'node-2', name: 'Node-2 (Gemma4:26b)', role: 'Proposer / Reviewer', status: 'Idle', load: 15 },
    { id: 'node-3', name: 'Node-3 (DeepSeek-R1)', role: 'Reasoning Engine', status: 'Idle', load: 8 },
    { id: 'node-4', name: 'Node-4 (Llama3.2)', role: 'Context Aggregator', status: 'Idle', load: 22 },
    { id: 'node-5', name: 'Node-5 (Ollama-Proxy)', role: 'Load Balancer', status: 'Active', load: 5 },
    { id: 'node-6', name: 'Node-6 (Emperor-LLM)', role: 'Synthesizer / Chief', status: 'Idle', load: 4 },
  ]);

  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  // Dynamic load fluctuations
  useEffect(() => {
    const timer = setInterval(() => {
      setClusterLoad(prev => {
        const delta = Math.floor(Math.random() * 11) - 5; // -5 to +5
        const next = Math.max(10, Math.min(prev + delta, 95));
        
        // Randomly update individual node loads based on aggregate
        setActiveNodes(nodes => nodes.map(n => ({
          ...n,
          load: Math.max(2, Math.min(Math.floor(n.load + (Math.random() * 5 - 2)), 90))
        })));

        return next;
      });
    }, 4000);
    return () => clearInterval(timer);
  }, []);

  const handleMoaRun = async () => {
    if (!prompt.trim() || isSynthesizing) return;

    setIsSynthesizing(true);
    audioManager.playActionPulse();

    // 1. Add user prompt to screen
    setMessages(prev => [...prev, { role: 'user', content: prompt }]);
    const currentPrompt = prompt;
    setPrompt('');

    // Update active node statuses to indicate collaborative parallel processing
    setActiveNodes(prev => prev.map(n => ({
      ...n,
      status: n.id === 'node-6' ? 'Synthesizing' : 'Routing'
    })));

    try {
      // Execute the Mixture-of-Agents API
      const result: MeshResponse = await sendMeshMoa(currentPrompt);

      // Node sequence visual delays
      setTimeout(() => {
        setActiveNodes(prev => prev.map(n => {
          if (n.id === 'node-1' || n.id === 'node-2' || n.id === 'node-3') {
            return { ...n, status: 'Completed' };
          }
          return { ...n, status: 'Active' };
        }));
      }, 700);

      setTimeout(() => {
        setActiveNodes(prev => prev.map(n => {
          if (n.id === 'node-4' || n.id === 'node-5') {
            return { ...n, status: 'Completed' };
          }
          return { ...n, status: 'Synthesizing' };
        }));
      }, 1400);

      setTimeout(() => {
        setMessages(prev => [
          ...prev, 
          { 
            role: 'assistant', 
            content: result.answer,
            latency: result.performance.latencyMs,
            tps: result.performance.tokensPerSecond
          }
        ]);
        setIsSynthesizing(false);
        setActiveNodes(prev => prev.map(n => ({ ...n, status: 'Idle' })));
        audioManager.playNotificationChime();
      }, 2100);

    } catch (err) {
      setTimeout(() => {
        setMessages(prev => [...prev, { role: 'assistant', content: '[ERROR] Mesh Cluster failed to coordinate Mixture-of-Agents orchestration.' }]);
        setIsSynthesizing(false);
        setActiveNodes(prev => prev.map(n => ({ ...n, status: 'Idle' })));
      }, 1500);
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 min-h-[520px]">
      {/* Console Section */}
      <div className="lg:col-span-3 glass-imperial rounded-2xl border border-[#D4AF37]/30 flex flex-col overflow-hidden relative">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(212,175,55,0.03)_0%,transparent_70%)] pointer-events-none" />
        
        {/* Header bar */}
        <div className="p-4 border-b border-white/10 flex justify-between items-center bg-black/20 relative z-10">
          <div className="flex items-center gap-2">
            <Network className="w-5 h-5 text-[#D4AF37] animate-pulse" />
            <h2 className="font-['Cinzel'] font-bold text-white text-base tracking-widest uppercase">
              {lang === 'ar' ? 'وحدة التحكم الائتلافية Mesh-LLM' : 'Mesh-LLM Collaborative MoA Grid'}
            </h2>
          </div>
          <div className="flex items-center gap-2 px-3 py-1 bg-[#D4AF37]/10 rounded-full border border-[#D4AF37]/30">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
            <span className="text-[9px] font-mono text-[#D4AF37] font-semibold">6 ACTIVE CLUSTER NODES</span>
          </div>
        </div>

        {/* Dynamic message logs */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4 relative z-10 max-h-[360px] min-h-[300px]">
          {messages.map((msg, i) => (
            <div key={i} className={`flex gap-3 ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
              {msg.role === 'assistant' && (
                <div className="w-8 h-8 rounded-full bg-[#D4AF37]/10 border border-[#D4AF37]/30 flex items-center justify-center shrink-0">
                  <Bot className="w-4 h-4 text-[#D4AF37]" />
                </div>
              )}
              <div className="flex flex-col gap-1 max-w-[85%]">
                <div className={`rounded-2xl p-4 text-xs font-mono whitespace-pre-wrap leading-relaxed ${
                  msg.role === 'user' 
                    ? 'bg-[#22D3EE]/10 border border-[#22D3EE]/30 text-white' 
                    : 'bg-black/70 border border-white/5 text-gray-200 shadow-md'
                }`}>
                  {msg.content}
                </div>
                {msg.latency && (
                  <div className="flex items-center gap-3 text-[9px] text-gray-500 font-mono px-2">
                    <span className="flex items-center gap-1">
                      <Hourglass className="w-3 h-3 text-[#D4AF37]" />
                      Latency: {msg.latency}ms
                    </span>
                    <span className="flex items-center gap-1">
                      <Zap className="w-3 h-3 text-[#22D3EE]" />
                      Speed: {msg.tps} t/s
                    </span>
                  </div>
                )}
              </div>
              {msg.role === 'user' && (
                <div className="w-8 h-8 rounded-full bg-[#22D3EE]/10 border border-[#22D3EE]/30 flex items-center justify-center shrink-0">
                  <User className="w-4 h-4 text-[#22D3EE]" />
                </div>
              )}
            </div>
          ))}
          {isSynthesizing && (
            <div className="flex gap-3">
              <div className="w-8 h-8 rounded-full bg-[#D4AF37]/10 border border-[#D4AF37]/30 flex items-center justify-center shrink-0">
                <Bot className="w-4 h-4 text-[#D4AF37]" />
              </div>
              <div className="bg-black/70 border border-white/5 rounded-2xl p-4 flex flex-col gap-2 min-w-[200px]">
                <div className="flex gap-1 items-center">
                  <div className="w-2 h-2 rounded-full bg-[#D4AF37] animate-bounce" />
                  <div className="w-2 h-2 rounded-full bg-[#D4AF37] animate-bounce" style={{ animationDelay: '0.2s' }} />
                  <div className="w-2 h-2 rounded-full bg-[#D4AF37] animate-bounce" style={{ animationDelay: '0.4s' }} />
                  <span className="text-[10px] font-mono text-gray-400 ml-2">MoA Grid Synthesis...</span>
                </div>
                <div className="h-1 bg-white/5 w-full rounded-full overflow-hidden">
                  <div className="h-full bg-gradient-to-r from-[#D4AF37] to-[#22D3EE] w-full animate-progress" />
                </div>
              </div>
            </div>
          )}
          <div ref={endRef} />
        </div>

        {/* Input prompt bar */}
        <div className="p-4 border-t border-white/10 bg-black/20 relative z-10">
          <div className="flex gap-2">
            <input 
              type="text" 
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleMoaRun()}
              placeholder={lang === 'ar' ? "أدخل موجه الحوسبة الموزع الائتلافي..." : "Enter collaborative cluster prompt..."}
              className="flex-1 bg-black/40 border border-white/10 rounded-xl px-4 py-3 text-xs text-white focus:outline-none focus:border-[#D4AF37]/50 font-mono"
              disabled={isSynthesizing}
            />
            <button 
              onClick={handleMoaRun}
              disabled={isSynthesizing || !prompt.trim()}
              className="bg-[#D4AF37]/10 hover:bg-[#D4AF37]/20 border border-[#D4AF37]/40 text-[#D4AF37] px-6 rounded-xl transition-all font-bold text-xs font-mono uppercase tracking-wider flex items-center justify-center gap-2 disabled:opacity-40"
            >
              <Sparkles className="w-4 h-4 text-[#D4AF37]" />
              <span>{lang === 'ar' ? 'تخليق' : 'MoA SYNTH'}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Side Telemetry and Nodes */}
      <div className="space-y-4">
        {/* Dynamic load status */}
        <div className="glass-imperial p-4 rounded-2xl border border-emerald-500/30 bg-emerald-500/5 space-y-2">
          <div className="flex justify-between items-center">
            <span className="text-[10px] font-mono text-emerald-400 uppercase tracking-widest">CLUSTER OVERLOAD</span>
            <Activity className="w-4 h-4 text-emerald-400" />
          </div>
          <div className="text-3xl font-bold font-mono text-white tracking-tight">{clusterLoad}%</div>
          <div className="h-1.5 w-full bg-black/50 rounded-full overflow-hidden">
            <div 
              className="h-full bg-emerald-500 shadow-[0_0_10px_rgba(16,185,129,0.8)] transition-all duration-500" 
              style={{ width: `${clusterLoad}%` }}
            />
          </div>
          <div className="text-[9px] text-gray-500 font-mono">Parallel AST consensus routing active.</div>
        </div>

        {/* Nodes Grid */}
        <div className="glass-imperial p-4 rounded-2xl border border-white/10 space-y-3">
          <span className="text-[10px] font-mono text-gray-400 uppercase tracking-widest block border-b border-white/10 pb-2">
            Active Compute Nodes
          </span>
          
          <div className="space-y-2.5 max-h-[260px] overflow-y-auto">
            {activeNodes.map((node) => (
              <div key={node.id} className="bg-black/40 p-2.5 rounded-xl border border-white/5 space-y-1.5 hover:border-white/10 transition-colors">
                <div className="flex justify-between items-center">
                  <div className="flex items-center gap-1.5">
                    <Cpu className={`w-3.5 h-3.5 ${
                      node.status === 'Routing' ? 'text-[#22D3EE] animate-spin' :
                      node.status === 'Synthesizing' ? 'text-[#D4AF37] animate-pulse' :
                      node.status === 'Completed' ? 'text-emerald-400' : 'text-gray-400'
                    }`} />
                    <span className="text-xs text-white font-mono font-medium">{node.name}</span>
                  </div>
                  <span className={`text-[8px] font-mono px-2 py-0.5 rounded font-bold uppercase ${
                    node.status === 'Idle' ? 'text-gray-400 bg-white/5' :
                    node.status === 'Completed' ? 'text-emerald-400 bg-emerald-500/10' :
                    node.status === 'Routing' ? 'text-[#22D3EE] bg-[#22D3EE]/10' :
                    'text-[#D4AF37] bg-[#D4AF37]/10 animate-pulse'
                  }`}>
                    {node.status}
                  </span>
                </div>
                
                <div className="flex justify-between items-center text-[9px] text-gray-500 font-mono">
                  <span>{node.role}</span>
                  <span>L: {node.load}%</span>
                </div>
                <div className="h-1 bg-black/40 rounded-full overflow-hidden">
                  <div className="h-full bg-gradient-to-r from-[#D4AF37]/50 to-[#22D3EE]/50 transition-all duration-500" style={{ width: `${node.load}%` }} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
export default MeshLLMMoAConsole;
