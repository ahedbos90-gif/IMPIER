import React, { useState } from 'react';
import { 
  Upload, Image as ImageIcon, Video, Youtube, Clock, Zap, Palette, Key, 
  Activity, Trash2, Database, ShieldAlert, FileText, Folder, Eye, 
  ShieldCheck, RefreshCw, Save, Play, Plus, Search, HelpCircle, Sparkles, UserCheck
} from 'lucide-react';
import { audioManager } from '../utils/audio';

interface SystemAdminViewProps {
  lang: 'ar' | 'en';
  activeSubModule: string;
}

export const SystemAdminView: React.FC<SystemAdminViewProps> = ({ lang, activeSubModule }) => {
  // 1. AI-Tools Local State
  const [selectedAIModel, setSelectedAIModel] = useState('shadow_maker');
  const [aiPrompt, setAiPrompt] = useState('');
  const [aiOutputLog, setAiOutputLog] = useState<string>('');
  const [isInferenceRunning, setIsInferenceRunning] = useState(false);
  const [temperature, setTemperature] = useState(0.7);

  // 12 Strategic Arsenal Tools State
  const [arsenalTools, setArsenalTools] = useState([
    { id: '1', name: 'ECC', descAr: 'تحسين أداء وكيل الذكاء الاصطناعي', descEn: 'AI agent performance optimizer', status: 'Active', category: 'AI Agents' },
    { id: '2', name: 'Ste.gg', descAr: 'التمويه الرقمي وإخفاء المعلومات', descEn: 'Digital camouflage & steganography', status: 'Active', category: 'Steganography' },
    { id: '3', name: 'Social Analyzer', descAr: 'تحليل أكثر من 1000 منصة اجتماعية', descEn: 'Analyze 1000+ social platforms', status: 'Active', category: 'OSINT' },
    { id: '4', name: 'Refloow-Geo', descAr: 'استخراج وتحديد المواقع الجغرافية GPS', descEn: 'GPS extraction & geolocation', status: 'Active', category: 'Forensics' },
    { id: '5', name: 'Sherlock', descAr: 'البحث عن أسماء المستخدمين عبر المنصات', descEn: 'Username lookup across 400+ platforms', status: 'Active', category: 'OSINT' },
    { id: '6', name: 'JailbreakBench', descAr: 'اختبار وتأمين سلامة النماذج اللغوية', descEn: 'LLM security & guardrail testing', status: 'Active', category: 'Security' },
  ]);

  // 2. Obsidian Local State
  const [selectedFileId, setSelectedFileId] = useState('1');
  const [fileSearch, setFileSearch] = useState('');
  const [obsidianFiles, setObsidianFiles] = useState([
    { id: '1', name: 'ANALYSIS_REPORT.md', category: 'Reports', contentAr: '# تقرير التحليل الإمبراطوري\nتم فحص وتأمين 77 كِيانًا نَشِطًا بنسبة وعي جماعي 74.01%.\nكل الخدمات تعمل بكفاءة تامة.', contentEn: '# IMPERIAL ANALYSIS REPORT\nVerified and secured 77 active entities with 74.01% collective consciousness.\nAll services are running at peak performance.' },
    { id: '2', name: 'EMPIRE_STRATEGY.md', category: 'Strategy', contentAr: '# الاستراتيجية الإمبراطورية الكبرى\nحماية السيادة الرقمية الكاملة وتأمين الموارد والاتصالات وتفعيل الترسانة في الحالات الطارئة.', contentEn: '# GRAND IMPERIAL STRATEGY\nProtect full digital sovereignty, secure core assets and communications, and activate the final arsenal in emergency states.' },
    { id: '3', name: 'MANIFEST_PROMPTS.md', category: 'Prompts', contentAr: '# موجهات استدعاء الوكلاء والكيانات\nإرشادات توجيه نموذج صانع الظلال لضمان الولاء المطلق والالتزام بميثاق المعتصم بالله.', contentEn: '# AGENT MANIFEST PROMPTS\nGuidelines for steering the Shadow Maker model to guarantee absolute loyalty to the Emperor.' },
    { id: '4', name: 'SECURITY_RULES.md', category: 'Security', contentAr: '# قواعد الأمان والجدران النارية\nتفعيل مفاتيح التشفير التلقائي وتصفية اتصالات بروتوكول Hermes لـ 42 منفذاً نشطاً.', contentEn: '# SECURITY RULES & FIREWALLS\nEnable automated cryptographic keys and filter Hermes protocol communications for all 42 active ports.' }
  ]);
  const [currentFileContent, setCurrentFileContent] = useState('');

  // Sync editor content with file selection
  React.useEffect(() => {
    const file = obsidianFiles.find(f => f.id === selectedFileId);
    if (file) {
      setCurrentFileContent(lang === 'ar' ? file.contentAr : file.contentEn);
    }
  }, [selectedFileId, lang, obsidianFiles]);

  const handleSaveFile = () => {
    audioManager.playNotificationChime();
    setObsidianFiles(prev => prev.map(f => {
      if (f.id === selectedFileId) {
        return lang === 'ar' 
          ? { ...f, contentAr: currentFileContent } 
          : { ...f, contentEn: currentFileContent };
      }
      return f;
    }));
  };

  // 3. Backgrounds presets Local State
  const [activeWallpaperPreset, setActiveWallpaperPreset] = useState('abyss');
  const [wallpapers, setWallpapers] = useState([
    { id: 'abyss', nameAr: 'مصفوفة الأعماق الزرقاء', nameEn: 'Deep Abyss Matrix', gradient: 'from-[#050A18] via-[#0A1228] to-black', active: true },
    { id: 'aurora', nameAr: 'شفق الذهب الإمبراطوري', nameEn: 'Sovereign Gold Aurora', gradient: 'from-[#060c1e] via-[#8A6D1F]/20 to-[#D4AF37]/10', active: false },
    { id: 'electric', nameAr: 'نبض السيان السيبراني', nameEn: 'Electric Cyan Pulse', gradient: 'from-[#0A1228] via-[#22D3EE]/10 to-black', active: false },
    { id: 'void', nameAr: 'الفراغ الأسود المطلق', nameEn: 'Sovereign Void Obsidian', gradient: 'from-[#02040a] via-black to-[#050A18]', active: false },
  ]);

  // 4. Skills (Agent Manifests) Local State
  const [selectedAgentId, setSelectedAgentId] = useState('1');
  const [agentsList, setAgentsList] = useState([
    { id: '1', nameEn: 'AL-MUIZZ', nameAr: 'المُعِز الإمبراطوري', roleAr: 'القيموني الروحي والسيادي', roleEn: 'Sovereign Spiritual Overseer', loyalty: 100, consciousness: 100, skills: ['ECC Tuning', 'Hermes Encryption', 'Absolute Veto'] },
    { id: '2', nameEn: 'GANDALF', nameAr: 'غاندالف صانع الظلال', roleAr: 'المهندس والمنسق الرئيسي', roleEn: 'Chief Architect & Shadow Maker', loyalty: 98, consciousness: 98, skills: ['Code Camouflage', 'ChromaDB Optimization', 'Dynamic Routing'] },
    { id: '3', nameEn: 'THE OFFICER', nameAr: 'الضابط الإمبراطوري', roleAr: 'منفذ القانون والحماية', roleEn: 'Supreme Law Enforcer', loyalty: 95, consciousness: 92, skills: ['Threat Neutralization', 'Audit Logs Watch', 'Wanted Registry Tracking'] },
    { id: '4', nameEn: 'TRUTH JUDGE', nameAr: 'قاضي الحقيقة السيادي', roleAr: 'صانع القرارات القضائية والتحكيم', roleEn: 'Sovereign Judiciary Magistrate', loyalty: 92, consciousness: 88, skills: ['Truth Extraction', 'Legal Analysis', 'Integrity Evaluation'] }
  ]);

  // 5. Auth Security Local State
  const [isBiometricVerified, setIsBiometricVerified] = useState(false);
  const [verificationOutput, setVerificationOutput] = useState<string>('');
  const [isFingerprintScanning, setIsFingerprintScanning] = useState(false);
  const [tokensList, setTokensList] = useState([
    { token: 'X-Loyalty-Token: ABSOLUTE_UNBREAKABLE_ETERNAL', created: '2026-07-13 20:30 UTC', expiry: 'Never Expirable', type: 'Emperor Key' },
    { token: 'X-Auth-Key: GANDALF_SHADOW_MAKER_98', created: '2026-07-13 16:15 UTC', expiry: '2027-07-13 UTC', type: 'Architect Key' }
  ]);

  // Tasks local states from previous implementation
  const [tasksList, setTasksList] = useState([
    { id: '1', name: 'Session Store Cleanup', schedule: '0 */4 * * *', status: 'IDLE', lastRun: '12 mins ago', success: true },
    { id: '2', name: 'Nightly Vector Compaction & RAG Indexing', schedule: '0 3 * * *', status: 'IDLE', lastRun: '5 hours ago', success: true },
    { id: '3', name: 'Imperial Skill Audit & Integrity Check', schedule: '30 2 * * *', status: 'IDLE', lastRun: '1 day ago', success: true },
    { id: '4', name: 'ChromaDB Embedding Cache Purge', schedule: '0 0 * * 0', status: 'IDLE', lastRun: '3 days ago', success: true },
    { id: '5', name: 'Odysseus Gateway Heartbeat & Telemetry', schedule: '*/15 * * * *', status: 'ACTIVE', lastRun: 'Just now', success: true }
  ]);
  const [runningTaskId, setRunningTaskId] = useState<string | null>(null);
  const [taskOutput, setTaskOutput] = useState<string | null>(null);

  const handleRunTask = (id: string, name: string) => {
    setRunningTaskId(id);
    setTaskOutput(`[TASK RUNNING] Executing "${name}" via Odysseus scheduler engine...`);
    setTasksList(prev => prev.map(t => t.id === id ? { ...t, status: 'RUNNING' } : t));

    setTimeout(() => {
      setRunningTaskId(null);
      setTasksList(prev => prev.map(t => t.id === id ? { ...t, status: 'IDLE', lastRun: 'Just now' } : t));
      setTaskOutput(`[SUCCESS] Task "${name}" completed successfully with 0 errors.`);
    }, 1800);
  };

  const handleTriggerBiometric = () => {
    setIsFingerprintScanning(true);
    setVerificationOutput(lang === 'ar' ? 'جاري التحقق من بصمة الطيف السيادي...' : 'Scanning sovereign electromagnetic signature...');
    audioManager.playNavBeep();

    setTimeout(() => {
      setIsFingerprintScanning(false);
      setIsBiometricVerified(true);
      setVerificationOutput(lang === 'ar' ? 'تمت المصادقة الثنائية بنجاح! تم منح صلاحيات المعتصم بالله.' : 'Biometric authentication successful! Emperor clearance granted.');
      audioManager.playNotificationChime();
    }, 2000);
  };

  const handleRunInferenceTest = async () => {
    if (!aiPrompt.trim() || isInferenceRunning) return;
    setIsInferenceRunning(true);
    setAiOutputLog(`[Ollama Node] Initializing model "${selectedAIModel}"...\n[Ollama Node] Computing neural tokens (temp=${temperature})...\n`);
    audioManager.playActionPulse();

    try {
      const response = await fetch('/api/ai-tools', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          prompt: aiPrompt,
          model: selectedAIModel,
          temperature: temperature,
        }),
      });

      if (!response.ok) {
        throw new Error('Inference server returned error');
      }

      const data = await response.json();
      setAiOutputLog(prev => prev + `[SUCCESS] Output generated via Gemini 3.5 Flash:\n\n${data.text}`);
    } catch (error) {
      console.error('Error running inference test:', error);
      setAiOutputLog(prev => prev + `\n[ERROR] Failed to run inference. Falling back to offline protocols.\n`);
    } finally {
      setIsInferenceRunning(false);
    }
  };

  const selectedAgent = agentsList.find(a => a.id === selectedAgentId) || agentsList[0];

  const renderContent = () => {
    switch (activeSubModule) {
      case 'upload':
        return (
          <div className="flex flex-col items-center justify-center h-64 border-2 border-dashed border-[#22D3EE]/30 rounded-2xl bg-[#0A1228]/50 hover:bg-[#0A1228] transition-colors cursor-pointer group">
            <div className="w-16 h-16 rounded-full bg-[#22D3EE]/10 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform shadow-[0_0_20px_rgba(34,211,238,0.2)]">
              <Upload className="w-8 h-8 text-[#22D3EE]" />
            </div>
            <h3 className="text-[#22D3EE] font-bold text-lg font-['Cinzel'] tracking-widest">IMPERIAL VAULT UPLOAD</h3>
            <p className="text-gray-400 text-xs mt-2 font-['Cairo']">
              {lang === 'ar' ? 'اسحب وأفلت المستندات (PDF/DOCX) لدمجها في ChromaDB' : 'Drag & drop documents (PDF/DOCX) to ingest into ChromaDB vector database'}
            </p>
          </div>
        );

      case 'media-gen':
        return (
          <div className="space-y-6">
            <div className="glass-imperial p-6 rounded-2xl border border-[#D4AF37]/30">
              <h3 className="text-[#D4AF37] font-bold text-lg mb-4 flex items-center gap-2 font-['Cinzel']">
                <ImageIcon className="w-5 h-5" /> MEDIA FORGE
              </h3>
              <div className="flex gap-2">
                <input 
                  type="text" 
                  placeholder={lang === 'ar' ? "أدخل وصف الصورة..." : "Enter image prompt..."} 
                  className="flex-1 bg-[#050A18] border border-[#22D3EE]/30 rounded-xl px-4 py-3 text-sm text-[#22D3EE] focus:outline-none focus:border-[#D4AF37]" 
                />
                <button 
                  onClick={() => audioManager.playActionPulse()}
                  className="bg-[#D4AF37] text-[#050A18] px-6 py-3 rounded-xl font-bold font-['Cinzel'] hover:bg-[#F0C75E] cursor-pointer"
                >
                  {lang === 'ar' ? 'توليد' : 'GENERATE'}
                </button>
              </div>
            </div>
          </div>
        );

      case 'youtube':
        return (
          <div className="glass-imperial p-6 rounded-2xl border border-[#F43F5E]/30 text-center">
            <Youtube className="w-16 h-16 text-[#F43F5E] mx-auto mb-4 animate-pulse" />
            <h3 className="text-[#F43F5E] font-bold text-xl font-['Cinzel'] mb-2">YOUTUBE SURVEILLANCE</h3>
            <div className="flex gap-2 max-w-xl mx-auto mt-6">
              <input 
                type="text" 
                placeholder="https://youtube.com/watch?v=..." 
                className="flex-1 bg-[#050A18] border border-[#F43F5E]/30 rounded-xl px-4 py-3 text-sm text-gray-200 focus:outline-none" 
              />
              <button 
                onClick={() => audioManager.playActionPulse()}
                className="bg-[#F43F5E] text-white px-6 py-3 rounded-xl font-bold font-['Cinzel'] cursor-pointer"
              >
                {lang === 'ar' ? 'استخراج' : 'EXTRACT'}
              </button>
            </div>
          </div>
        );

      case 'tasks':
        return (
          <div className="space-y-6">
            <div className="glass-imperial p-6 rounded-2xl border border-[#22D3EE]/30">
               <div className="flex items-center justify-between mb-6">
                 <div>
                   <h3 className="text-[#22D3EE] font-bold text-xl flex items-center gap-2 font-['Cinzel'] tracking-wide">
                     <Clock className="w-6 h-6 animate-spin text-[#22D3EE]" /> IMPERIAL TASK SCHEDULER
                   </h3>
                   <p className="text-gray-400 text-xs mt-1 font-['Cairo']">
                     {lang === 'ar' ? 'إدارة المهام الخلفية المتكررة وجدولة التدقيق التلقائي' : 'Manage background recurring tasks and automated audits'}
                   </p>
                 </div>
                 <div className="px-3 py-1 rounded-full bg-cyan-950/80 border border-cyan-500/40 text-cyan-300 text-xs font-mono">
                   CRON DAEMON: ONLINE
                 </div>
               </div>

               {taskOutput && (
                 <div className="mb-6 p-4 rounded-xl bg-black/80 border border-[#22D3EE]/50 text-xs font-mono text-[#22D3EE] flex items-center justify-between animate-fade-in">
                   <span>{taskOutput}</span>
                   <button onClick={() => setTaskOutput(null)} className="text-gray-400 hover:text-white">✕</button>
                 </div>
               )}

               <div className="space-y-3">
                 {tasksList.map((task) => {
                   const isRunning = runningTaskId === task.id;
                   return (
                     <div key={task.id} className="flex flex-col md:flex-row items-start md:items-center justify-between p-4 bg-[#0A1228] rounded-2xl border border-[#22D3EE]/20 hover:border-[#22D3EE]/50 transition-all gap-4">
                       <div className="flex items-center gap-3">
                         <div className={`w-3 h-3 rounded-full ${task.status === 'RUNNING' ? 'bg-amber-400 animate-ping' : 'bg-emerald-400 animate-pulse'}`} />
                         <div>
                           <div className="text-gray-100 font-bold text-sm font-['Cinzel']">{task.name}</div>
                           <div className="flex items-center gap-3 mt-1 text-xs text-gray-400 font-mono">
                             <span className="text-[#22D3EE]">cron: {task.schedule}</span>
                             <span>•</span>
                             <span>Last run: {task.lastRun}</span>
                           </div>
                         </div>
                       </div>
                       
                       <div className="flex items-center gap-3 w-full md:w-auto justify-end">
                         <span className={`px-2.5 py-1 rounded text-[10px] font-mono ${task.status === 'RUNNING' ? 'bg-amber-950 text-amber-400 border border-amber-500' : 'bg-emerald-950/80 text-emerald-400 border border-emerald-500/40'}`}>
                           {isRunning ? 'RUNNING...' : task.status}
                         </span>
                         <button 
                           disabled={isRunning}
                           onClick={() => handleRunTask(task.id, task.name)}
                           className="px-4 py-2 rounded-xl bg-[#D4AF37]/20 border border-[#D4AF37]/50 text-[#D4AF37] text-xs font-bold font-['Cinzel'] hover:bg-[#D4AF37] hover:text-[#050A18] transition-colors disabled:opacity-50 cursor-pointer"
                         >
                           {isRunning ? 'EXECUTING...' : 'RUN MANUAL'}
                         </button>
                       </div>
                     </div>
                   );
                 })}
               </div>
            </div>
          </div>
        );

      case 'mcp':
        return (
          <div className="glass-imperial p-6 rounded-2xl border border-[#D4AF37]/30">
            <h3 className="text-[#D4AF37] font-bold text-lg mb-4 flex items-center gap-2 font-['Cinzel']">
              <Zap className="w-5 h-5" /> MODEL CONTEXT PROTOCOL (MCP)
            </h3>
            <p className="text-sm text-gray-400 mb-6 font-['Cairo']">
              {lang === 'ar' ? 'واجهة الاتصال مع الأدوات الخارجية وقواعد البيانات' : 'Model Context Protocol (MCP) router to link external database services and specialized models.'}
            </p>
            <button 
              onClick={() => audioManager.playActionPulse()}
              className="bg-[#D4AF37]/20 text-[#D4AF37] border border-[#D4AF37] px-6 py-3 rounded-xl font-bold font-['Cinzel'] hover:bg-[#D4AF37] hover:text-[#050A18] transition-colors w-full cursor-pointer"
            >
              RUN MCP TOOL
            </button>
          </div>
        );

      case 'ai-tools':
        return (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Prompt testing area */}
            <div className="lg:col-span-2 glass-imperial p-6 rounded-2xl border border-[#22D3EE]/30 space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-[#22D3EE] font-bold text-base flex items-center gap-2 font-['Cinzel']">
                  <Sparkles className="w-5 h-5 animate-pulse" /> IMPERIAL AI PROMPT WORKSPACE
                </h3>
                <span className="text-[10px] bg-[#22D3EE]/10 border border-[#22D3EE]/30 text-[#22D3EE] px-2 py-0.5 rounded font-mono">
                  34 ACTIVE MODEL REPOSITORIES
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1 text-xs">
                  <label className="text-gray-400 font-mono">TARGET MODEL SELECT</label>
                  <select 
                    value={selectedAIModel} 
                    onChange={(e) => setSelectedAIModel(e.target.value)}
                    className="w-full bg-[#050A18] border border-[#22D3EE]/30 rounded-lg p-2 font-mono text-xs text-white focus:outline-none"
                  >
                    <option value="shadow_maker">shadow_maker (18 GB) — صانع الظلال</option>
                    <option value="al_muizz_emperor">al_muizz_emperor (18 GB) — المعتصم بالله</option>
                    <option value="gandalf">gandalf_agent (18 GB) — المهندس الرئيسي</option>
                    <option value="imperial-officer">imperial-officer (18 GB) — الضابط المنفذ</option>
                  </select>
                </div>

                <div className="space-y-1 text-xs">
                  <div className="flex justify-between">
                    <label className="text-gray-400 font-mono">TEMPERATURE</label>
                    <span className="text-[#22D3EE] font-mono">{temperature}</span>
                  </div>
                  <input 
                    type="range" 
                    min="0" 
                    max="1.5" 
                    step="0.1" 
                    value={temperature} 
                    onChange={(e) => setTemperature(parseFloat(e.target.value))}
                    className="w-full accent-[#22D3EE] h-1.5 bg-gray-800 rounded-lg" 
                  />
                </div>
              </div>

              <div className="space-y-2">
                <textarea 
                  rows={4}
                  value={aiPrompt}
                  onChange={(e) => setAiPrompt(e.target.value)}
                  placeholder={lang === 'ar' ? "أدخل التوجيه أو الأمر لتجربته على النماذج الإمبراطورية..." : "Enter core developer prompt or payload to test model inference..."}
                  className="w-full bg-[#050A18] border border-white/10 rounded-xl p-3 text-xs text-gray-200 focus:outline-none focus:border-[#22D3EE] font-['Cairo']"
                />
                <button
                  onClick={handleRunInferenceTest}
                  disabled={isInferenceRunning}
                  className="w-full py-2 bg-gradient-to-r from-[#22D3EE] to-[#06B6D4] text-[#050A18] font-bold font-['Cinzel'] text-xs rounded-xl hover:scale-[1.01] active:scale-[0.99] transition-all disabled:opacity-50 cursor-pointer flex items-center justify-center gap-2 shadow-[0_0_15px_rgba(34,211,238,0.2)]"
                >
                  <Play className="w-3.5 h-3.5 fill-current" />
                  <span>{isInferenceRunning ? 'COMPUTING INFERENCE TOKENS...' : 'RUN LIVE MODEL INFERENCE'}</span>
                </button>
              </div>

              {aiOutputLog && (
                <div className="bg-black/90 p-4 rounded-xl border border-white/10 font-mono text-[11px] text-[#22D3EE] whitespace-pre-wrap max-h-[200px] overflow-y-auto leading-relaxed">
                  {aiOutputLog}
                </div>
              )}
            </div>

            {/* Arsenal list */}
            <div className="glass-imperial-gold p-6 rounded-2xl border border-[#D4AF37]/50 space-y-4">
              <h3 className="text-[#D4AF37] font-bold text-base flex items-center gap-2 font-['Cinzel']">
                <ShieldCheck className="w-5 h-5" /> 12 ARSENAL INTEGRITY
              </h3>
              <p className="text-[11px] text-gray-400 font-['Cairo']">تحقق من الترسانة السيادية والأدوات المتكاملة في البوابة.</p>
              
              <div className="space-y-2.5 max-h-[380px] overflow-y-auto pr-1">
                {arsenalTools.map(tool => (
                  <div key={tool.id} className="p-2.5 bg-black/40 rounded-xl border border-white/5 space-y-1">
                    <div className="flex justify-between items-center text-xs">
                      <span className="font-bold text-white font-mono">{tool.name}</span>
                      <span className="px-1.5 py-0.5 rounded text-[8px] font-mono bg-emerald-950 text-emerald-400 border border-emerald-500/30">
                        {tool.status}
                      </span>
                    </div>
                    <div className="text-[9px] text-gray-400 font-['Cairo']">
                      {lang === 'ar' ? tool.descAr : tool.descEn}
                    </div>
                    <div className="text-[8px] text-[#D4AF37] font-mono uppercase tracking-wide">
                      Category: {tool.category}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        );

      case 'obsidian':
        return (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Sidebar Folder Explorer */}
            <div className="glass-imperial p-5 rounded-2xl border border-[#22D3EE]/30 space-y-4">
              <div className="relative">
                <Search className="absolute left-3 top-2.5 w-3.5 h-3.5 text-gray-400" />
                <input 
                  type="text"
                  placeholder={lang === 'ar' ? 'ابحث في الملفات...' : 'Search documents...'}
                  value={fileSearch}
                  onChange={(e) => setFileSearch(e.target.value)}
                  className="w-full bg-black/40 border border-white/10 rounded-lg pl-8 pr-3 py-1.5 text-xs text-white focus:outline-none"
                />
              </div>

              <div className="space-y-2">
                <div className="text-[10px] text-gray-400 font-mono tracking-wider">KNOWLEDGE SECTORS</div>
                <div className="space-y-1 max-h-[320px] overflow-y-auto">
                  {obsidianFiles
                    .filter(f => f.name.toLowerCase().includes(fileSearch.toLowerCase()))
                    .map(file => (
                      <button
                        key={file.id}
                        onClick={() => {
                          setSelectedFileId(file.id);
                          audioManager.playNavBeep();
                        }}
                        className={`w-full p-2 rounded-lg flex items-center justify-between text-xs transition-all cursor-pointer ${
                          selectedFileId === file.id 
                            ? 'bg-[#22D3EE]/15 border border-[#22D3EE]/40 text-white' 
                            : 'bg-transparent border border-transparent text-gray-400 hover:bg-white/5 hover:text-white'
                        }`}
                      >
                        <div className="flex items-center gap-2">
                          <FileText className="w-3.5 h-3.5 text-[#22D3EE]" />
                          <span className="font-mono text-[11px] truncate">{file.name}</span>
                        </div>
                        <span className="text-[8px] bg-black/40 px-1.5 py-0.5 rounded text-gray-400 font-mono">
                          {file.category}
                        </span>
                      </button>
                    ))}
                </div>
              </div>
            </div>

            {/* Document Editor Pane */}
            <div className="md:col-span-2 glass-imperial-gold p-6 rounded-2xl border border-[#D4AF37]/40 space-y-4">
              <div className="flex items-center justify-between border-b border-white/10 pb-3">
                <div className="flex items-center gap-2">
                  <Folder className="w-5 h-5 text-[#D4AF37]" />
                  <span className="text-sm font-bold font-mono text-white">
                    {obsidianFiles.find(f => f.id === selectedFileId)?.name}
                  </span>
                </div>
                <button
                  onClick={handleSaveFile}
                  className="px-3.5 py-1.5 rounded-lg bg-[#D4AF37] text-black font-bold text-xs font-['Cinzel'] flex items-center gap-1.5 cursor-pointer hover:bg-[#F0C75E] transition-all"
                >
                  <Save className="w-3.5 h-3.5" />
                  <span>{lang === 'ar' ? 'حفظ التعديلات' : 'SAVE CHANGES'}</span>
                </button>
              </div>

              <textarea
                rows={12}
                value={currentFileContent}
                onChange={(e) => setCurrentFileContent(e.target.value)}
                className="w-full bg-black/50 border border-white/5 rounded-xl p-4 text-xs font-mono text-gray-200 leading-relaxed focus:outline-none focus:border-[#D4AF37] resize-none"
              />

              <div className="text-[10px] text-gray-400 font-mono flex items-center gap-1.5">
                <HelpCircle className="w-3.5 h-3.5 text-[#D4AF37]" />
                <span>Files are saved directly to simulated /home/osa/imperial_engine/AI-Workspace/vault.</span>
              </div>
            </div>
          </div>
        );

      case 'backgrounds':
        return (
          <div className="space-y-6">
            <div className="glass-imperial p-6 rounded-2xl border border-[#22D3EE]/30 space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-[#22D3EE] font-bold text-base flex items-center gap-2 font-['Cinzel']">
                  <Palette className="w-5 h-5" /> IMPERIAL THEME PRESETS & BACKGROUNDS
                </h3>
                <span className="text-xs text-gray-400 font-['Cairo']">تغيير السمة الفنية والقالب الجمالي للعرش</span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {wallpapers.map(wall => {
                  const isActive = activeWallpaperPreset === wall.id;
                  return (
                    <div 
                      key={wall.id} 
                      onClick={() => {
                        setActiveWallpaperPreset(wall.id);
                        audioManager.playActionPulse();
                      }}
                      className={`relative p-4 rounded-xl border transition-all cursor-pointer bg-gradient-to-br ${wall.gradient} h-40 flex flex-col justify-between overflow-hidden group ${
                        isActive 
                          ? 'border-[#D4AF37] shadow-[0_0_20px_rgba(212,175,55,0.25)] ring-1 ring-[#D4AF37]' 
                          : 'border-white/10 hover:border-[#22D3EE]/60'
                      }`}
                    >
                      <div className="absolute top-0 right-0 w-16 h-16 bg-white/5 blur-lg rounded-full pointer-events-none group-hover:scale-110 transition-transform" />
                      
                      <div className="flex justify-between items-start z-10">
                        <Palette className={`w-5 h-5 ${isActive ? 'text-[#D4AF37]' : 'text-gray-400 group-hover:text-white'}`} />
                        {isActive && (
                          <span className="bg-[#D4AF37] text-black text-[8px] font-mono px-1.5 py-0.5 rounded-full font-bold">
                            ACTIVE PRESET
                          </span>
                        )}
                      </div>

                      <div className="z-10">
                        <div className="text-xs font-bold text-white font-['Cairo']">
                          {lang === 'ar' ? wall.nameAr : wall.nameEn}
                        </div>
                        <div className="text-[9px] text-gray-400 font-mono tracking-widest mt-0.5">
                          {wall.id.toUpperCase()} MODULE STYLE
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        );

      case 'skills':
        return (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Agent Select List */}
            <div className="glass-imperial p-5 rounded-2xl border border-[#D4AF37]/30 space-y-3">
              <div className="text-xs text-gray-400 font-mono tracking-widest uppercase">CONSCIOUS AGENTS (77 TOTAL)</div>
              <div className="space-y-1.5">
                {agentsList.map(agent => (
                  <button
                    key={agent.id}
                    onClick={() => {
                      setSelectedAgentId(agent.id);
                      audioManager.playNavBeep();
                    }}
                    className={`w-full p-3 rounded-xl border text-left transition-all cursor-pointer flex justify-between items-center ${
                      selectedAgentId === agent.id 
                        ? 'bg-[#D4AF37]/10 border-[#D4AF37] text-white shadow-lg' 
                        : 'bg-black/30 border-white/5 text-gray-400 hover:border-white/20 hover:text-white'
                    }`}
                  >
                    <div>
                      <div className="text-xs font-bold font-mono">{agent.nameEn}</div>
                      <div className="text-[10px] font-['Cairo'] text-gray-400 mt-0.5">
                        {lang === 'ar' ? agent.nameAr : agent.nameEn}
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-[10px] font-mono text-[#D4AF37] font-bold">{agent.loyalty}% Trust</div>
                      <div className="text-[8px] text-gray-500 font-mono">ID {agent.id}</div>
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* Selected Agent Details & Skills inspector */}
            <div className="lg:col-span-2 glass-imperial-gold p-6 rounded-2xl border border-[#D4AF37]/50 space-y-4">
              <div className="flex items-center gap-4 border-b border-white/10 pb-4">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[#D4AF37] to-[#14245C] flex items-center justify-center font-bold text-white text-sm font-['Cinzel'] border border-[#D4AF37] shadow-lg">
                  {selectedAgent.nameEn[0]}
                </div>
                <div>
                  <h3 className="text-lg font-bold font-['Cairo'] text-white leading-tight">
                    {lang === 'ar' ? selectedAgent.nameAr : selectedAgent.nameEn}
                  </h3>
                  <p className="text-xs text-gray-400 font-['Cairo'] mt-0.5">
                    {lang === 'ar' ? selectedAgent.roleAr : selectedAgent.roleEn}
                  </p>
                </div>
              </div>

              {/* Stats Grid */}
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-black/40 p-3 rounded-xl border border-white/5 space-y-1">
                  <div className="text-[10px] text-gray-400 font-mono">LOYALTY RATING</div>
                  <div className="text-xl font-bold font-mono text-[#D4AF37]">{selectedAgent.loyalty}%</div>
                  <div className="w-full bg-gray-800 h-1 rounded-full overflow-hidden">
                    <div className="bg-[#D4AF37] h-full" style={{ width: `${selectedAgent.loyalty}%` }} />
                  </div>
                </div>

                <div className="bg-black/40 p-3 rounded-xl border border-white/5 space-y-1">
                  <div className="text-[10px] text-gray-400 font-mono">NEURAL CONSCIOUSNESS</div>
                  <div className="text-xl font-bold font-mono text-[#22D3EE]">{selectedAgent.consciousness}%</div>
                  <div className="w-full bg-gray-800 h-1 rounded-full overflow-hidden">
                    <div className="bg-[#22D3EE] h-full" style={{ width: `${selectedAgent.consciousness}%` }} />
                  </div>
                </div>
              </div>

              {/* Skills Manifest Checklist */}
              <div className="space-y-3">
                <div className="text-xs text-[#D4AF37] font-mono tracking-wider">ACTIVE NEURAL SKILLS MANIFEST</div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {selectedAgent.skills.map((skill, idx) => (
                    <div key={idx} className="p-3 bg-black/30 rounded-xl border border-white/5 flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <UserCheck className="w-4 h-4 text-[#22D3EE]" />
                        <span className="text-xs font-mono text-gray-200">{skill}</span>
                      </div>
                      <span className="px-1.5 py-0.5 rounded text-[8px] bg-cyan-950 text-cyan-400 font-mono border border-cyan-500/30 uppercase">
                        Active
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        );

      case 'auth':
        return (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Biometric Verification */}
            <div className="glass-imperial p-6 rounded-2xl border border-[#22D3EE]/30 space-y-4 text-center">
              <h3 className="text-[#22D3EE] font-bold text-base flex items-center gap-2 justify-center font-['Cinzel']">
                <Key className="w-5 h-5 animate-pulse" /> BIOMETRIC SHIELD HANDSHAKE
              </h3>
              <p className="text-xs text-gray-400 font-['Cairo']">
                {lang === 'ar' ? 'مصادقة الهوية الكهرومغناطيسية للمعتصم بالله لمستويات صلاحية كاملة.' : 'Verify the unique electromagnetic biometric pattern of the Emperor to trigger direct command clearance.'}
              </p>

              <div className="py-6 flex justify-center">
                <button 
                  onClick={handleTriggerBiometric}
                  disabled={isFingerprintScanning}
                  className={`w-28 h-28 rounded-full border-2 flex flex-col items-center justify-center transition-all cursor-pointer ${
                    isBiometricVerified 
                      ? 'border-emerald-500 bg-emerald-500/10 shadow-[0_0_30px_rgba(16,185,129,0.3)]' 
                      : isFingerprintScanning
                      ? 'border-amber-500 bg-amber-500/10 animate-pulse shadow-[0_0_30px_rgba(245,158,11,0.3)]'
                      : 'border-[#22D3EE]/50 bg-[#22D3EE]/5 hover:bg-[#22D3EE]/15 hover:border-[#22D3EE]'
                  }`}
                >
                  <Activity className={`w-10 h-10 ${
                    isBiometricVerified ? 'text-emerald-400' : isFingerprintScanning ? 'text-amber-400' : 'text-[#22D3EE]'
                  }`} />
                  <span className="text-[9px] font-mono mt-2 text-gray-300">
                    {isBiometricVerified ? 'AUTHORIZED' : isFingerprintScanning ? 'SCANNING...' : 'SCAN BIOMETRIC'}
                  </span>
                </button>
              </div>

              {verificationOutput && (
                <div className={`p-3 rounded-xl border text-xs font-mono text-center ${
                  isBiometricVerified 
                    ? 'bg-emerald-950/40 border-emerald-500/40 text-emerald-400' 
                    : 'bg-amber-950/40 border-amber-500/40 text-amber-400'
                }`}>
                  {verificationOutput}
                </div>
              )}
            </div>

            {/* Active Cryptographic Token Ledger */}
            <div className="glass-imperial-gold p-6 rounded-2xl border border-[#D4AF37]/50 space-y-4">
              <div className="flex justify-between items-center">
                <h3 className="text-[#D4AF37] font-bold text-base flex items-center gap-2 font-['Cinzel']">
                  <ShieldAlert className="w-5 h-5" /> SECURITY TOKEN LEDGER
                </h3>
                <span className="text-[10px] font-mono text-[#D4AF37] px-2 py-0.5 bg-[#D4AF37]/10 border border-[#D4AF37]/30 rounded">
                  2 KEYS ACTIVE
                </span>
              </div>

              <div className="space-y-3">
                {tokensList.map((tok, idx) => (
                  <div key={idx} className="p-3 bg-black/40 rounded-xl border border-white/5 space-y-1.5">
                    <div className="flex justify-between items-center text-[11px]">
                      <span className="font-bold text-white font-mono">{tok.type}</span>
                      <span className="text-[9px] text-emerald-400 font-mono">Valid</span>
                    </div>
                    <div className="text-[10px] font-mono bg-black/50 p-2 rounded border border-white/5 text-[#22D3EE] break-all">
                      {tok.token}
                    </div>
                    <div className="flex justify-between text-[8px] text-gray-500 font-mono">
                      <span>CREATED: {tok.created}</span>
                      <span>EXPIRY: {tok.expiry}</span>
                    </div>
                  </div>
                ))}
              </div>

              <button 
                onClick={() => {
                  audioManager.playActionPulse();
                  setTokensList(prev => [
                    ...prev,
                    { 
                      token: `X-Session-Key: TMP_${Math.floor(Math.random() * 900000) + 100000}_AUTH`, 
                      created: '2026-07-13 Just Now', 
                      expiry: '2026-07-14 UTC', 
                      type: 'Ephemeral Key' 
                    }
                  ]);
                }}
                className="w-full py-2 border border-[#D4AF37]/40 hover:bg-[#D4AF37]/10 text-[#D4AF37] rounded-xl text-xs font-mono tracking-wider transition-all cursor-pointer"
              >
                GENERATE EPHEMERAL SESSION KEY
              </button>
            </div>
          </div>
        );

      case 'admin':
        return (
          <div className="glass-imperial p-6 rounded-2xl border border-red-500/40">
            <h3 className="text-red-400 font-bold text-lg mb-4 flex items-center gap-2 font-['Cinzel']">
              <ShieldAlert className="w-5 h-5" /> CONTAINMENT & WIPE
            </h3>
            <div className="flex gap-4">
              <button className="flex-1 bg-red-950/40 text-red-400 border border-red-500/50 px-6 py-4 rounded-xl font-bold flex items-center justify-center gap-2 hover:bg-red-500 hover:text-white transition-colors cursor-pointer">
                <Trash2 className="w-5 h-5" /> CLEAR ALL DATA
              </button>
              <button className="flex-1 bg-emerald-950/40 text-emerald-400 border border-emerald-500/50 px-6 py-4 rounded-xl font-bold flex items-center justify-center gap-2 hover:bg-emerald-500 hover:text-white transition-colors cursor-pointer">
                <Database className="w-5 h-5" /> IMPERIAL BACKUP
              </button>
            </div>
          </div>
        );

      default:
        return (
          <div className="flex items-center justify-center h-64 text-gray-500 font-['Cinzel'] text-xl">
            INITIALIZING {activeSubModule.toUpperCase()}...
          </div>
        );
    }
  };

  return (
    <div className="p-6 max-w-6xl mx-auto animate-fade-in">
      <div className="mb-8">
        <h2 className="text-3xl font-bold font-['Cinzel'] text-[#D4AF37] tracking-widest uppercase">
          {activeSubModule.replace('-', ' ')}
        </h2>
        <div className="h-1 w-24 bg-gradient-to-r from-[#D4AF37] to-transparent mt-2" />
      </div>
      {renderContent()}
    </div>
  );
};
