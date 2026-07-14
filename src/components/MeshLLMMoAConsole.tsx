import React, { useState, useRef, useEffect } from 'react';
import { 
  Send, Cpu, Activity, User, Bot, Sparkles, Network, ArrowRight, 
  CheckCircle2, Zap, Hourglass, BarChart3, LineChart as LineIcon, Info, RefreshCw, MessageSquare
} from 'lucide-react';
import { audioManager } from '../utils/audio';
import { sendMeshMoa, MeshResponse } from '../utils/api';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ScatterChart, Scatter, XAxis, YAxis, ZAxis, Tooltip, ResponsiveContainer, 
  Cell, BarChart, Bar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar,
  Legend
} from 'recharts';

interface LLMNode {
  id: string;
  name: string;
  category: 'Reasoning' | 'Creative' | 'Code' | 'Instruct' | 'Agent';
  status: 'online' | 'active' | 'routing' | 'idle';
  load: number;
  latencyMs: number;
  tokensPerSec: number;
  connections: string[];
  x: number; // for coordinate mapping in Recharts circular scatter graph
  y: number;
}

export const MeshLLMMoAConsole: React.FC<{ lang: 'ar' | 'en' }> = ({ lang }) => {
  const [prompt, setPrompt] = useState('Verify structural alignment of the 77 collective entities');
  const [messages, setMessages] = useState<{ role: 'user' | 'assistant', content: string, latency?: number, tps?: number }[]>([
    { 
      role: 'assistant', 
      content: lang === 'ar' 
        ? 'شبكة Mesh-LLM المركزية الموزعة نشطة بـ 43 نموذجًا مدمجًا. يرجى إدخال الموجه لبدء محاكاة Mixture-of-Agents (MoA).'
        : 'Distributed Mesh-LLM central grid active with 43 compiled models. Enter your directive to run collaborative Mixture-of-Agents (MoA) synthesis.' 
    }
  ]);
  const [isSynthesizing, setIsSynthesizing] = useState(false);
  const [selectedNodeId, setSelectedNodeId] = useState<string>('node-0'); // Default selected node
  const [filterCategory, setFilterCategory] = useState<string>('All');

  // Generate 43 discrete LLM nodes representing the full Imperial Mesh
  const [nodes, setNodes] = useState<LLMNode[]>(() => {
    const categories: LLMNode['category'][] = ['Reasoning', 'Creative', 'Code', 'Instruct', 'Agent'];
    const modelNames = [
      'Al-Muizz Core-70B', 'Gandalf Sovereign-34B', 'Odysseus Router-8B', 'Cutter Auditor-13B',
      'Abu-Bakr Reasoner-70B', 'Al-Mansur Scribe-13B', 'Harun Al-Rashid Sage-70B', 'Ibn-Sina Logic-34B',
      'Qwen-30B-Coder', 'Gemma4-26b-Dialogue', 'DeepSeek-R1-Logic', 'Llama-3.2-Context',
      'Kestrel Sec-13B', 'Ollama Proxy-Balancer', 'Falcon Instruct-40B', 'Mistral Creative-7B',
      'Sovereign Judge-34B', 'Vanguard Guardian-13B', 'Vortex OSINT-8B', 'Apex RAG-13B',
      'Phoenix Code-13B', 'Goliath Reasoner-110B', 'Titan Synthesizer-70B', 'Sovereign Agent-8B',
      'Nomad Geo-7B', 'Specter Forensics-13B', 'Chroma Embedder-3B', 'Hermes Signal-8B',
      'Aegis Shield-13B', 'Oracle Oracle-34B', 'Zeta Multimodal-13B', 'Echo Context-8B',
      'Atlas Compiler-30B', 'Nebula Prompt-13B', 'Scribe Translator-8B', 'Aura Synthesis-34B',
      'Alpha Planner-13B', 'Beta Executor-8B', 'Omega Compactor-13B', 'Vector Indexer-3B',
      'Cavalry OSINT-13B', 'Ranger Security-8B', 'Monarch Prime-70B'
    ];

    return Array.from({ length: 43 }, (_, i) => {
      // Position nodes in a clean circular layout for Recharts ScatterChart visualization
      const angle = (2 * Math.PI * i) / 43;
      const radius = 80;
      const x = Math.round(50 + radius * Math.cos(angle) * 10) / 10;
      const y = Math.round(50 + radius * Math.sin(angle) * 10) / 10;

      const category = categories[i % categories.length];
      const baseLoad = 15 + Math.floor(Math.random() * 60);

      // Random inter-model connections (1 to 3 links per node)
      const connections: string[] = [];
      const linkCount = 1 + (i % 3);
      for (let l = 0; l < linkCount; l++) {
        const targetIdx = (i + 5 + l * 7) % 43;
        if (targetIdx !== i) {
          connections.push(`node-${targetIdx}`);
        }
      }

      return {
        id: `node-${i}`,
        name: modelNames[i] || `Imperial LLM Node #${i + 1}`,
        category,
        status: i % 8 === 0 ? 'active' : i % 5 === 0 ? 'routing' : 'idle',
        load: baseLoad,
        latencyMs: 80 + (i % 4) * 90 + Math.floor(Math.random() * 40),
        tokensPerSec: 25 + (i % 5) * 20 + Math.floor(Math.random() * 15),
        connections,
        x,
        y
      };
    });
  });

  const [commsLog, setCommsLog] = useState<string[]>([
    '[SYSTEM] Established Hermes backbone across 43 cluster targets.',
    '[ROUTING] Al-Muizz Core-70B synchronizing memory state with 12 RAG instances.',
    '[METRIC] Total mesh throughput: 2,840 tokens/sec. Latency within threshold.'
  ]);

  // Periodic network updates (load fluctuations and comms ticker)
  useEffect(() => {
    const timer = setInterval(() => {
      setNodes(prevNodes => 
        prevNodes.map(node => {
          const delta = Math.floor(Math.random() * 11) - 5; // -5 to +5%
          const newLoad = Math.max(5, Math.min(node.load + delta, 95));
          const newStatus = Math.random() > 0.85 
            ? (['active', 'routing', 'idle'][Math.floor(Math.random() * 3)] as any) 
            : node.status;
          return {
            ...node,
            load: newLoad,
            status: newStatus
          };
        })
      );

      // Add a dynamic communication log
      const source = nodes[Math.floor(Math.random() * nodes.length)];
      const destination = nodes[Math.floor(Math.random() * nodes.length)];
      if (source && destination && source.id !== destination.id) {
        setCommsLog(prev => [
          `[COMMS] [${new Date().toLocaleTimeString()}] ${source.name} ==> ${destination.name} [Transferring ${Math.floor(Math.random() * 512) + 64} tokens | Rate: ${source.tokensPerSec} t/s]`,
          ...prev.slice(0, 15)
        ]);
      }
    }, 4000);

    return () => clearInterval(timer);
  }, [nodes]);

  const handleMoaRun = async () => {
    if (!prompt.trim() || isSynthesizing) return;

    setIsSynthesizing(true);
    audioManager.playActionPulse();

    setMessages(prev => [...prev, { role: 'user', content: prompt }]);
    const currentPrompt = prompt;
    setPrompt('');

    // Set matching nodes to active status
    setNodes(prev => prev.map(n => ({
      ...n,
      status: n.category === 'Reasoning' ? 'active' : 'routing'
    })));

    try {
      const result: MeshResponse = await sendMeshMoa(currentPrompt);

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
        setNodes(prev => prev.map(n => ({ ...n, status: 'idle', load: Math.floor(Math.random() * 40) + 15 })));
        audioManager.playNotificationChime();
      }, 2000);

    } catch (err) {
      setTimeout(() => {
        setMessages(prev => [...prev, { role: 'assistant', content: '[ERROR] Mesh cluster failed to coordinate Mixture-of-Agents consensus mechanism.' }]);
        setIsSynthesizing(false);
        setNodes(prev => prev.map(n => ({ ...n, status: 'idle' })));
      }, 1500);
    }
  };

  const selectedNode = nodes.find(n => n.id === selectedNodeId) || nodes[0];

  // Grouped metrics for Radar chart
  const radarData = ['Reasoning', 'Creative', 'Code', 'Instruct', 'Agent'].map(cat => {
    const groupNodes = nodes.filter(n => n.category === cat);
    const avgLoad = Math.round(groupNodes.reduce((sum, n) => sum + n.load, 0) / groupNodes.length);
    const avgLatency = Math.round(groupNodes.reduce((sum, n) => sum + n.latencyMs, 0) / groupNodes.length / 5); // scale down for visualization
    const avgTps = Math.round(groupNodes.reduce((sum, n) => sum + n.tokensPerSec, 0) / groupNodes.length);
    
    return {
      subject: cat,
      Load: avgLoad,
      LatencyScale: avgLatency,
      Throughput: avgTps
    };
  });

  // Top 10 highest-load models for BarChart
  const sortedByLoad = [...nodes]
    .sort((a, b) => b.load - a.load)
    .slice(0, 8);

  const filteredNodes = nodes.filter(n => filterCategory === 'All' || n.category === filterCategory);

  return (
    <div className="space-y-6">
      {/* Overview stats header */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="glass-imperial p-4 rounded-xl border border-[#D4AF37]/30 flex justify-between items-center bg-black/30">
          <div>
            <span className="text-[10px] font-mono text-gray-400 uppercase">ACTIVE MESH CLUSTER</span>
            <div className="text-2xl font-bold font-mono text-[#D4AF37]">43 / 43 LLMs</div>
          </div>
          <Cpu className="w-8 h-8 text-[#D4AF37] opacity-80 animate-pulse" />
        </div>

        <div className="glass-imperial p-4 rounded-xl border border-[#22D3EE]/30 flex justify-between items-center bg-black/30">
          <div>
            <span className="text-[10px] font-mono text-gray-400 uppercase">AVG LATENCY RATE</span>
            <div className="text-2xl font-bold font-mono text-[#22D3EE]">
              {Math.round(nodes.reduce((sum, n) => sum + n.latencyMs, 0) / 43)} ms
            </div>
          </div>
          <Hourglass className="w-8 h-8 text-[#22D3EE] opacity-80" />
        </div>

        <div className="glass-imperial p-4 rounded-xl border border-emerald-500/30 flex justify-between items-center bg-black/30">
          <div>
            <span className="text-[10px] font-mono text-gray-400 uppercase">MESH THROUGHPUT</span>
            <div className="text-2xl font-bold font-mono text-emerald-400">
              {nodes.reduce((sum, n) => sum + Math.round(n.tokensPerSec), 0)} t/s
            </div>
          </div>
          <Zap className="w-8 h-8 text-emerald-400 opacity-80" />
        </div>

        <div className="glass-imperial p-4 rounded-xl border border-purple-500/30 flex justify-between items-center bg-black/30">
          <div>
            <span className="text-[10px] font-mono text-gray-400 uppercase">COGNITIVE SENSITIVITY</span>
            <div className="text-2xl font-bold font-mono text-purple-400">99.8% OK</div>
          </div>
          <Network className="w-8 h-8 text-purple-400 opacity-80" />
        </div>
      </div>

      {/* Main interactive grid visualizer and chat console */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* NETWORK & CHARTS (Left side - 7 cols) */}
        <div className="lg:col-span-7 space-y-6">
          <div className="glass-imperial p-5 rounded-2xl border border-[#D4AF37]/30 space-y-4">
            <div className="flex justify-between items-center border-b border-white/10 pb-3">
              <div className="flex items-center gap-2">
                <Network className="w-5 h-5 text-[#D4AF37] animate-pulse" />
                <h3 className="font-['Cinzel'] font-bold text-white text-base tracking-wider uppercase">
                  43 Active LLMs Topology
                </h3>
              </div>
              <div className="flex items-center gap-1.5 bg-black/40 p-1 rounded-xl border border-white/10">
                {['All', 'Reasoning', 'Code', 'Instruct'].map(cat => (
                  <button
                    key={cat}
                    onClick={() => { setFilterCategory(cat); audioManager.playNavBeep(); }}
                    className={`px-2.5 py-1 text-[10px] font-mono rounded transition-all ${
                      filterCategory === cat
                        ? 'bg-[#D4AF37]/20 text-[#D4AF37] border border-[#D4AF37]/30'
                        : 'text-gray-400 hover:text-white'
                    }`}
                  >
                    {cat.toUpperCase()}
                  </button>
                ))}
              </div>
            </div>

            {/* Circular Network Graph using Recharts ScatterChart */}
            <div className="relative h-[280px] bg-black/60 rounded-xl border border-white/5 overflow-hidden flex items-center justify-center">
              {/* Overlay Grid lines for tech aesthetic */}
              <div className="absolute inset-0 bg-cyber-grid pointer-events-none opacity-20" />
              
              <div className="absolute inset-0 z-10">
                <ResponsiveContainer width="100%" height="100%">
                  <ScatterChart margin={{ top: 20, right: 20, bottom: 20, left: 20 }}>
                    <XAxis type="number" dataKey="x" domain={[-40, 140]} hide />
                    <YAxis type="number" dataKey="y" domain={[-40, 140]} hide />
                    <ZAxis type="number" dataKey="load" range={[40, 180]} />
                    <Tooltip 
                      cursor={{ strokeDasharray: '3 3' }}
                      content={({ active, payload }) => {
                        if (active && payload && payload.length) {
                          const data = payload[0].payload as LLMNode;
                          return (
                            <div className="bg-[#050A18] border border-[#D4AF37]/40 p-2.5 rounded-xl text-[10px] font-mono text-gray-200">
                              <div className="font-bold text-[#D4AF37]">{data.name}</div>
                              <div>Type: <span className="text-white">{data.category}</span></div>
                              <div>Task Load: <span className="text-white">{data.load}%</span></div>
                              <div>Latency: <span className="text-white">{data.latencyMs}ms</span></div>
                              <div>Throughput: <span className="text-white">{data.tokensPerSec} t/s</span></div>
                            </div>
                          );
                        }
                        return null;
                      }}
                    />
                    <Scatter 
                      name="LLMs" 
                      data={filteredNodes} 
                      onClick={(node) => {
                        setSelectedNodeId(node.id);
                        audioManager.playNavBeep();
                      }}
                    >
                      {filteredNodes.map((entry) => {
                        const isSelected = entry.id === selectedNodeId;
                        const color = 
                          entry.category === 'Reasoning' ? '#F43F5E' : // red
                          entry.category === 'Code' ? '#22D3EE' : // cyan
                          entry.category === 'Creative' ? '#EC4899' : // pink
                          entry.category === 'Instruct' ? '#D4AF37' : // gold
                          '#8B5CF6'; // purple

                        return (
                          <Cell 
                            key={entry.id} 
                            fill={color}
                            stroke={isSelected ? '#FFFFFF' : 'transparent'}
                            strokeWidth={2}
                            className="cursor-pointer hover:brightness-125 transition-all"
                          />
                        );
                      })}
                    </Scatter>
                  </ScatterChart>
                </ResponsiveContainer>
              </div>

              {/* Subtitle key */}
              <div className="absolute bottom-3 left-4 right-4 flex justify-between items-center text-[8px] font-mono text-gray-500 z-20">
                <div className="flex gap-2.5">
                  <span className="flex items-center gap-1"><span className="w-1.5 h-1.5 rounded-full bg-[#F43F5E]" /> Reasoning</span>
                  <span className="flex items-center gap-1"><span className="w-1.5 h-1.5 rounded-full bg-[#22D3EE]" /> Code</span>
                  <span className="flex items-center gap-1"><span className="w-1.5 h-1.5 rounded-full bg-[#D4AF37]" /> Instruct</span>
                  <span className="flex items-center gap-1"><span className="w-1.5 h-1.5 rounded-full bg-[#8B5CF6]" /> Agent</span>
                </div>
                <span>*Circle size maps to model's live load</span>
              </div>
            </div>

            {/* Radar & Bar metrics comparison */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* Radar: Cognitive Strength */}
              <div className="bg-black/40 p-4 rounded-xl border border-white/5 h-[220px] flex flex-col justify-between">
                <span className="text-[10px] font-mono text-gray-400 uppercase tracking-wider block border-b border-white/5 pb-1.5">
                  Category Cognitive Distribution
                </span>
                <div className="flex-1 w-full mt-2">
                  <ResponsiveContainer width="100%" height="100%">
                    <RadarChart cx="50%" cy="50%" outerRadius="80%" data={radarData}>
                      <PolarGrid stroke="#374151" />
                      <PolarAngleAxis dataKey="subject" stroke="#9ca3af" fontSize={8} />
                      <PolarRadiusAxis angle={30} domain={[0, 100]} stroke="#4b5563" fontSize={7} />
                      <Radar name="Cognitive Load" dataKey="Load" stroke="#D4AF37" fill="#D4AF37" fillOpacity={0.25} />
                      <Radar name="Speed" dataKey="Throughput" stroke="#22D3EE" fill="#22D3EE" fillOpacity={0.15} />
                    </RadarChart>
                  </ResponsiveContainer>
                </div>
              </div>

              {/* BarChart: Hotspots (Highest Load) */}
              <div className="bg-black/40 p-4 rounded-xl border border-white/5 h-[220px] flex flex-col justify-between">
                <span className="text-[10px] font-mono text-gray-400 uppercase tracking-wider block border-b border-white/5 pb-1.5">
                  Hotspot Nodes (Highest Overload)
                </span>
                <div className="flex-1 w-full mt-2">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={sortedByLoad}>
                      <XAxis dataKey="name" stroke="#4b5563" fontSize={6} tickFormatter={(v) => v.split(' ')[0]} />
                      <YAxis stroke="#4b5563" fontSize={8} />
                      <Tooltip contentStyle={{ backgroundColor: '#050A18', borderColor: 'rgba(212,175,55,0.2)', fontSize: 9 }} />
                      <Bar dataKey="load" name="Load %" fill="#F43F5E">
                        {sortedByLoad.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.load > 75 ? '#F43F5E' : '#D4AF37'} />
                        ))}
                      </Bar>
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* CONTROLLER & MESSAGES (Right side - 5 cols) */}
        <div className="lg:col-span-5 space-y-6">
          {/* Selected Node Inspector Card */}
          <div className="glass-imperial-gold p-4 rounded-xl border border-[#D4AF37]/50 space-y-3.5 bg-[#D4AF37]/5">
            <div className="flex justify-between items-center border-b border-[#D4AF37]/20 pb-2">
              <span className="text-[10px] font-mono text-[#D4AF37] uppercase tracking-widest block">
                Node telemetry inspector
              </span>
              <span className={`px-2 py-0.5 rounded text-[8px] font-mono uppercase font-bold tracking-widest ${
                selectedNode.status === 'active' ? 'bg-emerald-950 text-emerald-400 border border-emerald-500/30 animate-pulse' :
                selectedNode.status === 'routing' ? 'bg-cyan-950 text-cyan-400 border border-cyan-500/30' :
                'bg-gray-800 text-gray-300'
              }`}>
                {selectedNode.status}
              </span>
            </div>

            <div className="flex items-center gap-3">
              <div className="w-11 h-11 rounded-full bg-gradient-to-br from-[#D4AF37] to-[#14245C] flex items-center justify-center border border-[#D4AF37] shrink-0 text-white font-['Cinzel'] font-bold text-sm">
                {selectedNode.name[0]}
              </div>
              <div className="truncate">
                <div className="text-xs font-bold text-white font-mono truncate">{selectedNode.name}</div>
                <div className="text-[10px] text-gray-400 font-mono">Specialization: <span className="text-[#22D3EE]">{selectedNode.category}</span></div>
              </div>
            </div>

            {/* Model statistics */}
            <div className="grid grid-cols-3 gap-2 text-center">
              <div className="bg-black/60 p-2 rounded-lg border border-white/5">
                <div className="text-[8px] text-gray-500 font-mono uppercase">NODE LOAD</div>
                <div className="text-sm font-bold font-mono text-white mt-0.5">{selectedNode.load}%</div>
              </div>
              <div className="bg-black/60 p-2 rounded-lg border border-white/5">
                <div className="text-[8px] text-gray-500 font-mono uppercase">LATENCY</div>
                <div className="text-sm font-bold font-mono text-[#22D3EE] mt-0.5">{selectedNode.latencyMs}ms</div>
              </div>
              <div className="bg-black/60 p-2 rounded-lg border border-white/5">
                <div className="text-[8px] text-gray-500 font-mono uppercase">TOKENS</div>
                <div className="text-sm font-bold font-mono text-emerald-400 mt-0.5">{selectedNode.tokensPerSec} t/s</div>
              </div>
            </div>

            {/* Communication channels */}
            <div className="space-y-1.5">
              <span className="text-[9px] font-mono text-gray-400 uppercase tracking-wider block">ACTIVE HERMES ROUTING CHANNEL LINKS</span>
              <div className="flex flex-wrap gap-1.5">
                {selectedNode.connections.map(connId => {
                  const target = nodes.find(n => n.id === connId);
                  return (
                    <span 
                      key={connId} 
                      onClick={() => { setSelectedNodeId(connId); audioManager.playNavBeep(); }}
                      className="px-2 py-1 bg-black/40 border border-white/10 hover:border-[#D4AF37] hover:text-[#D4AF37] rounded-lg text-[9px] font-mono text-gray-300 cursor-pointer transition-colors"
                    >
                      ==&gt; {target ? target.name.split(' ')[0] : connId}
                    </span>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Interactive MoA Console Window */}
          <div className="glass-imperial p-4 rounded-xl border border-[#22D3EE]/30 flex flex-col h-[320px]">
            <div className="flex justify-between items-center border-b border-white/10 pb-2 mb-3">
              <div className="flex items-center gap-1.5 text-white font-mono text-xs font-bold">
                <MessageSquare className="w-4 h-4 text-[#22D3EE]" />
                <span>Consensus Synthesis Console</span>
              </div>
              <span className="text-[8px] font-mono text-[#22D3EE] animate-pulse">MOA DAEMON READY</span>
            </div>

            {/* Chat output */}
            <div className="flex-1 overflow-y-auto space-y-3.5 pr-1 text-[11px] leading-relaxed font-mono">
              {messages.map((msg, i) => (
                <div key={i} className={`flex gap-2.5 ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                  {msg.role === 'assistant' && (
                    <div className="w-6 h-6 rounded-full bg-[#D4AF37]/10 border border-[#D4AF37]/30 flex items-center justify-center shrink-0">
                      <Bot className="w-3.5 h-3.5 text-[#D4AF37]" />
                    </div>
                  )}
                  <div className={`p-3 rounded-xl max-w-[85%] whitespace-pre-wrap ${
                    msg.role === 'user'
                      ? 'bg-[#22D3EE]/15 border border-[#22D3EE]/30 text-white'
                      : 'bg-black/60 border border-white/5 text-gray-300 shadow-lg'
                  }`}>
                    {msg.content}
                    {msg.latency && (
                      <div className="flex gap-3 text-[8px] text-gray-500 font-mono mt-1 pt-1.5 border-t border-white/5">
                        <span>Latency: {msg.latency}ms</span>
                        <span>Speed: {msg.tps} t/s</span>
                      </div>
                    )}
                  </div>
                </div>
              ))}
              {isSynthesizing && (
                <div className="flex gap-2.5">
                  <div className="w-6 h-6 rounded-full bg-[#D4AF37]/10 border border-[#D4AF37]/30 flex items-center justify-center shrink-0">
                    <Bot className="w-3.5 h-3.5 text-[#D4AF37] animate-pulse" />
                  </div>
                  <div className="bg-black/60 p-3 rounded-xl text-gray-400 animate-pulse flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#D4AF37] animate-ping" />
                    <span>Synchronizing 43 local LLM models...</span>
                  </div>
                </div>
              )}
            </div>

            {/* Message input */}
            <div className="mt-3 flex gap-1.5 border-t border-white/5 pt-2">
              <input
                type="text"
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleMoaRun()}
                placeholder={lang === 'ar' ? 'أرسل أمرًا تجميعيًا للشبكة...' : 'Enter parallel prompt...'}
                className="flex-1 bg-black/50 border border-white/10 rounded-lg px-2.5 py-2 text-[10px] font-mono text-white focus:outline-none focus:border-[#D4AF37]"
                disabled={isSynthesizing}
              />
              <button
                onClick={handleMoaRun}
                disabled={isSynthesizing || !prompt.trim()}
                className="bg-[#D4AF37]/20 border border-[#D4AF37]/40 text-[#D4AF37] px-3.5 rounded-lg text-[10px] font-mono font-bold hover:bg-[#D4AF37]/30"
              >
                SYNTH
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Comms stream ticker panel (Full-width) */}
      <div className="glass-imperial p-4 rounded-xl border border-white/10 space-y-2">
        <div className="flex justify-between items-center border-b border-white/5 pb-1.5">
          <span className="text-[10px] font-mono text-gray-400 uppercase tracking-wider block">
            Real-time Mesh Communication Stream Channels
          </span>
          <span className="text-[9px] text-emerald-400 font-mono flex items-center gap-1">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
            Active
          </span>
        </div>
        <div className="bg-black/60 rounded-lg p-3 max-h-[110px] overflow-y-auto font-mono text-[9px] text-emerald-400/80 space-y-1 scrollbar-thin">
          {commsLog.map((log, i) => (
            <div key={i} className="truncate leading-tight">
              {log}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default MeshLLMMoAConsole;
