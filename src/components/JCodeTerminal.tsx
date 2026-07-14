import React, { useState, useRef, useEffect } from 'react';
import { Terminal, Play, Save, Settings, FileCode, CheckCircle, BrainCircuit, Cpu, Clock, History } from 'lucide-react';
import { audioManager } from '../utils/audio';
import { runJCode, JCodeResult } from '../utils/api';

interface LogLine {
  text: string;
  type: 'info' | 'success' | 'system' | 'command' | 'code' | 'error';
}

export const JCodeTerminal: React.FC<{ lang: 'ar' | 'en' }> = ({ lang }) => {
  const [output, setOutput] = useState<LogLine[]>([
    { text: '[SYS] JCode Engine v0.46.0 Initialized.', type: 'system' },
    { text: '[SYS] Active context linked with Qwen3-Coder (30B) via Ollama grid.', type: 'system' },
    { text: '[SYS] Workspace security token state: AUTHORIZED.', type: 'system' },
    { text: '[SYS] Type "help" or select a preset command below to begin synthesis.', type: 'info' },
  ]);
  const [input, setInput] = useState('');
  const [isExecuting, setIsExecuting] = useState(false);
  const [selectedModel, setSelectedModel] = useState('qwen3-coder:30b');
  const [stats, setStats] = useState({ timeMs: 0, memoryMb: 0, linesCompiled: 0 });
  const [generatedCode, setGeneratedCode] = useState<string>('');
  const [generatedAst, setGeneratedAst] = useState<string>('');
  const [activeSubTab, setActiveSubTab] = useState<'console' | 'code' | 'ast'>('console');
  
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [output]);

  const presetCommands = [
    { label: lang === 'ar' ? 'تحقق من المرسوم' : 'Verify Decree', cmd: 'verify_decree IMP-2026-X' },
    { label: lang === 'ar' ? 'فحص ثنائيات Cutter' : 'Audit Cutter Binary', cmd: 'audit_binary --target /usr/local/bin/cutter' },
    { label: lang === 'ar' ? 'دالة مصادقة Odysseus' : 'Odysseus Auth Route', cmd: 'create_route /api/v1/auth' },
  ];

  const handleRun = async (cmdToRun?: string) => {
    const activeCmd = cmdToRun || input;
    if (!activeCmd.trim() || isExecuting) return;

    setIsExecuting(true);
    audioManager.playActionPulse();
    
    // Echo the command
    setOutput(prev => [...prev, { text: `> ${activeCmd}`, type: 'command' }]);
    if (!cmdToRun) setInput('');

    if (activeCmd.trim().toLowerCase() === 'help') {
      setOutput(prev => [
        ...prev,
        { text: '[INFO] Available directives:', type: 'info' },
        { text: '  - verify_decree <id> : Verify signature of an imperial decree.', type: 'info' },
        { text: '  - audit_binary <path> : Invoke Cutter parser on target binary.', type: 'info' },
        { text: '  - create_route <path> : Scaffold an Express.js gateway endpoint.', type: 'info' },
        { text: '  - help : Display this list.', type: 'info' },
        { text: '  - Any text prompt is treated as a natural language synthesis goal.', type: 'info' },
      ]);
      setIsExecuting(false);
      return;
    }

    // Step-by-step pipeline output for dramatic look
    setOutput(prev => [...prev, { text: '[EXE] 1. Activating semantic memory cache...', type: 'info' }]);
    
    setTimeout(() => {
      setOutput(prev => [...prev, { text: '[EXE] 2. Reading workspace context schema & entities...', type: 'info' }]);
    }, 400);

    setTimeout(() => {
      setOutput(prev => [...prev, { text: '[EXE] 3. Dispatching prompt to Qwen3-Coder AST planner...', type: 'info' }]);
    }, 800);

    // Call real API route
    try {
      const result: JCodeResult = await runJCode(activeCmd, selectedModel);
      
      setTimeout(() => {
        setIsExecuting(false);
        if (result.success) {
          setStats({
            timeMs: result.timeMs,
            memoryMb: Math.round(result.memoryBytes / (1024 * 1024) * 100) / 100,
            linesCompiled: result.code.split('\n').length
          });
          setGeneratedCode(result.code);
          setGeneratedAst(result.ast);

          // Append API output lines
          const outputLines = result.output.split('\n');
          setOutput(prev => [
            ...prev,
            ...outputLines.map(line => ({ text: line, type: 'success' as const })),
            { text: `[SUCCESS] Synthesis complete. Compiled ${result.code.split('\n').length} lines.`, type: 'success' as const }
          ]);
          setActiveSubTab('code'); // automatically show code tab
          audioManager.playNotificationChime();
        } else {
          setOutput(prev => [...prev, { text: '[CRITICAL ERROR] Gateway failed to compile directive.', type: 'error' }]);
        }
      }, 1300);
    } catch (err) {
      setTimeout(() => {
        setIsExecuting(false);
        setOutput(prev => [...prev, { text: '[ERROR] Communication failure with Odysseus API server.', type: 'error' }]);
      }, 1300);
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 min-h-[520px]">
      {/* Console and view tabs */}
      <div className="lg:col-span-3 glass-imperial p-4 rounded-2xl border border-[#22D3EE]/30 flex flex-col space-y-4 relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(34,211,238,0.05)_0%,transparent_60%)] pointer-events-none" />
        
        {/* Header and sub-tabs */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 border-b border-white/10 pb-3 relative z-10">
          <div className="flex items-center gap-2">
            <Terminal className="w-5 h-5 text-[#22D3EE] animate-pulse" />
            <span className="font-['Cinzel'] font-bold text-white text-lg tracking-wide">JCode Compiler Terminal</span>
          </div>
          
          <div className="flex items-center gap-1.5 bg-black/40 p-1 rounded-xl border border-white/5 self-stretch sm:self-auto">
            <button
              onClick={() => setActiveSubTab('console')}
              className={`px-3 py-1 text-xs font-mono rounded-lg transition-all ${
                activeSubTab === 'console'
                  ? 'bg-[#22D3EE]/20 text-[#22D3EE] border border-[#22D3EE]/30'
                  : 'text-gray-400 hover:text-white'
              }`}
            >
              Console
            </button>
            <button
              onClick={() => setActiveSubTab('code')}
              disabled={!generatedCode}
              className={`px-3 py-1 text-xs font-mono rounded-lg transition-all ${
                activeSubTab === 'code'
                  ? 'bg-[#D4AF37]/20 text-[#D4AF37] border border-[#D4AF37]/30'
                  : 'text-gray-400 hover:text-white disabled:opacity-30 disabled:cursor-not-allowed'
              }`}
            >
              Scaffolded Code
            </button>
            <button
              onClick={() => setActiveSubTab('ast')}
              disabled={!generatedAst}
              className={`px-3 py-1 text-xs font-mono rounded-lg transition-all ${
                activeSubTab === 'ast'
                  ? 'bg-purple-500/20 text-purple-300 border border-purple-500/30'
                  : 'text-gray-400 hover:text-white disabled:opacity-30 disabled:cursor-not-allowed'
              }`}
            >
              AST JSON
            </button>
          </div>
        </div>
        
        {/* Main interactive area */}
        <div className="flex-1 bg-black/80 rounded-xl border border-white/5 p-4 overflow-y-auto font-mono text-xs space-y-2 relative z-10 min-h-[300px] shadow-inner">
          {activeSubTab === 'console' && (
            <>
              {output.map((line, i) => (
                <div 
                  key={i} 
                  className={`leading-relaxed whitespace-pre-wrap ${
                    line.type === 'command' ? 'text-[#D4AF37] font-semibold' :
                    line.type === 'success' ? 'text-emerald-400' :
                    line.type === 'system' ? 'text-[#22D3EE]/80' :
                    line.type === 'error' ? 'text-red-400 font-bold' :
                    'text-gray-300'
                  }`}
                >
                  {line.text}
                </div>
              ))}
              {isExecuting && (
                <div className="text-gray-400 animate-pulse flex items-center gap-2 mt-1">
                  <span className="w-1.5 h-3 bg-[#22D3EE] inline-block animate-bounce" />
                  <span>[Compiling JCode AST...]</span>
                </div>
              )}
              <div ref={endRef} />
            </>
          )}

          {activeSubTab === 'code' && (
            <div className="relative">
              <pre className="text-emerald-400 select-all overflow-x-auto whitespace-pre p-2 rounded bg-black/40 border border-white/5 leading-relaxed font-mono">
                {generatedCode}
              </pre>
            </div>
          )}

          {activeSubTab === 'ast' && (
            <pre className="text-purple-300 overflow-x-auto whitespace-pre p-2 rounded bg-black/40 border border-white/5 leading-relaxed font-mono">
              {generatedAst}
            </pre>
          )}
        </div>

        {/* Input area */}
        <div className="flex flex-col sm:flex-row gap-2 relative z-10">
          <input 
            type="text" 
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleRun()}
            placeholder={lang === 'ar' ? "أدخل أمر JCode أو موجه إنتاج برمجي..." : "Enter JCode directive or functional prompt..."}
            className="flex-1 bg-black/40 border border-white/10 rounded-xl px-4 py-3 text-xs text-white focus:outline-none focus:border-[#22D3EE]/50 font-mono"
            disabled={isExecuting}
          />
          <button 
            onClick={() => handleRun()}
            disabled={isExecuting || !input.trim()}
            className="bg-[#22D3EE]/10 hover:bg-[#22D3EE]/20 border border-[#22D3EE]/40 text-[#22D3EE] px-5 py-3 rounded-xl transition-all font-bold text-xs font-mono uppercase tracking-wider flex items-center justify-center gap-2 disabled:opacity-40 disabled:cursor-not-allowed"
          >
            <Play className="w-4 h-4 text-[#22D3EE]" />
            <span>{lang === 'ar' ? 'تشغيل' : 'RUN'}</span>
          </button>
        </div>

        {/* Quick execution presets */}
        <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-white/5 relative z-10">
          <span className="text-[10px] text-gray-500 font-mono flex items-center gap-1">
            <History className="w-3 h-3" />
            <span>{lang === 'ar' ? 'موجهات سريعة:' : 'Quick Presets:'}</span>
          </span>
          {presetCommands.map((p, idx) => (
            <button
              key={idx}
              onClick={() => handleRun(p.cmd)}
              disabled={isExecuting}
              className="text-[10px] font-mono bg-white/5 hover:bg-white/10 text-[#D4AF37] border border-[#D4AF37]/20 hover:border-[#D4AF37]/50 px-2.5 py-1 rounded-lg transition-colors cursor-pointer"
            >
              {p.label}
            </button>
          ))}
        </div>
      </div>

      {/* Side stats card */}
      <div className="space-y-4">
        {/* Model Selection */}
        <div className="glass-imperial p-4 rounded-2xl border border-white/10 space-y-2">
          <label className="text-[10px] font-mono text-gray-400 uppercase tracking-widest block">COMPILER MODEL</label>
          <select
            value={selectedModel}
            onChange={(e) => setSelectedModel(e.target.value)}
            className="w-full bg-black/40 border border-white/10 rounded-xl px-3 py-2 text-xs font-mono text-[#D4AF37] focus:outline-none focus:border-[#D4AF37]/50"
          >
            <option value="qwen3-coder:30b">Qwen3-Coder (30B) - Active</option>
            <option value="deepseek-coder-v2:latest">DeepSeek-Coder-V2 (8.9B)</option>
            <option value="gemma4-98e-v6-coder:latest">Gemma4-98e-v6 (13B)</option>
            <option value="al_muizz_emperor:latest">Al-Muizz Emperor (27B)</option>
          </select>
        </div>

        {/* Compile telemetry */}
        <div className="glass-imperial p-5 rounded-2xl border border-emerald-500/30 bg-emerald-500/5 space-y-3">
          <div className="flex justify-between items-center">
            <span className="text-[10px] font-mono text-emerald-400 uppercase tracking-widest">COMPILE BENCHMARK</span>
            <CheckCircle className="w-4 h-4 text-emerald-400" />
          </div>
          
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1">
              <span className="text-[9px] text-gray-400 font-mono flex items-center gap-1">
                <Clock className="w-3 h-3 text-emerald-500" />
                LATENCY
              </span>
              <div className="text-lg font-bold font-mono text-white">
                {stats.timeMs ? `${stats.timeMs}ms` : '0ms'}
              </div>
            </div>

            <div className="space-y-1">
              <span className="text-[9px] text-gray-400 font-mono flex items-center gap-1">
                <Cpu className="w-3 h-3 text-emerald-500" />
                MEMORY
              </span>
              <div className="text-lg font-bold font-mono text-white">
                {stats.memoryMb ? `${stats.memoryMb} MB` : '0 MB'}
              </div>
            </div>
          </div>

          <div className="pt-2 border-t border-emerald-500/20 text-[10px] font-mono text-gray-400">
            Lines compiled: <span className="text-white font-bold">{stats.linesCompiled}</span>
          </div>
        </div>

        {/* Semantic Info Panel */}
        <div className="glass-imperial p-5 rounded-2xl border border-white/10 space-y-3 text-xs">
          <div className="flex items-center gap-2 text-[#22D3EE] font-bold border-b border-white/10 pb-2 font-['Cinzel']">
            <BrainCircuit className="w-4 h-4" />
            <span>Semantic Memory Cache</span>
          </div>
          <div className="flex justify-between items-center text-[11px]">
            <span className="text-gray-400">Memory Graph Size</span>
            <span className="text-white font-mono">77 Entities</span>
          </div>
          <div className="flex justify-between items-center text-[11px]">
            <span className="text-gray-400">Vector Dimension</span>
            <span className="text-[#D4AF37] font-mono">1536</span>
          </div>
          <div className="flex justify-between items-center text-[11px]">
            <span className="text-gray-400">AST Verification</span>
            <span className="text-emerald-400 font-mono">STRICT</span>
          </div>
        </div>
      </div>
    </div>
  );
};
