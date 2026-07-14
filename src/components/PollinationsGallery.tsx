import React, { useState } from 'react';
import { Image as ImageIcon, Box as BoxIcon, Download, RefreshCw, Sparkles, Wand2, Eye } from 'lucide-react';
import { audioManager } from '../utils/audio';
import { generateImage, generate3D } from '../utils/api';
import { motion, AnimatePresence } from 'motion/react';

interface GalleryItem {
  id: string;
  prompt: string;
  type: 'image' | '3d';
  url: string;
  seed: number;
  timestamp: string;
}

export const PollinationsGallery: React.FC<{ lang: 'ar' | 'en' }> = ({ lang }) => {
  const [prompt, setPrompt] = useState('Imperial palace of Al-Muizz, neo-cyberpunk, gold minarets, starry cosmic night, cinematic lighting, 8k resolution');
  const [genType, setGenType] = useState<'image' | '3d'>('image');
  const [seed, setSeed] = useState<number>(() => Math.floor(Math.random() * 999999));
  const [isGenerating, setIsGenerating] = useState(false);
  const [currentResult, setCurrentResult] = useState<{ url: string, seed: number } | null>({
    url: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=800&q=80',
    seed: 382901
  });

  const [history, setHistory] = useState<GalleryItem[]>([
    {
      id: 'h-1',
      prompt: 'Sovereign drone scanning desert sand dunes, photorealistic cyber tech',
      type: 'image',
      url: 'https://images.unsplash.com/photo-1547082299-de196ea013d6?auto=format&fit=crop&w=400&q=80',
      seed: 198273,
      timestamp: '12:04 UTC'
    },
    {
      id: 'h-2',
      prompt: 'Golden throne room, holographic star charts, Cinzel style',
      type: 'image',
      url: 'https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?auto=format&fit=crop&w=400&q=80',
      seed: 882731,
      timestamp: '11:45 UTC'
    },
    {
      id: 'h-3',
      prompt: 'Imperial sigil, emblem design, glowing vector neon, black background',
      type: 'image',
      url: 'https://images.unsplash.com/photo-1614741118887-7a4ee193a5fa?auto=format&fit=crop&w=400&q=80',
      seed: 443201,
      timestamp: '11:12 UTC'
    },
  ]);

  const handleGenerate = async () => {
    if (!prompt.trim() || isGenerating) return;

    setIsGenerating(true);
    audioManager.playActionPulse();

    const activeSeed = seed;

    try {
      if (genType === 'image') {
        // Run image generation
        const res = await generateImage(prompt + ` --seed ${activeSeed}`);
        setCurrentResult({ url: res.url, seed: res.seed });
        
        // Add to history
        setHistory(prev => [
          {
            id: 'h-' + Date.now(),
            prompt,
            type: 'image',
            url: res.url,
            seed: res.seed,
            timestamp: new Date().toLocaleTimeString().substr(0, 5) + ' UTC'
          },
          ...prev
        ]);
      } else {
        // Run 3D generation
        const res = await generate3D(prompt);
        setCurrentResult({ url: res.modelUrl, seed: activeSeed });
        
        setHistory(prev => [
          {
            id: 'h-' + Date.now(),
            prompt,
            type: '3d',
            url: res.modelUrl,
            seed: activeSeed,
            timestamp: new Date().toLocaleTimeString().substr(0, 5) + ' UTC'
          },
          ...prev
        ]);
      }
      audioManager.playNotificationChime();
    } catch (err) {
      console.error(err);
    } finally {
      setIsGenerating(false);
    }
  };

  const handleRandomizeSeed = () => {
    setSeed(Math.floor(Math.random() * 999999));
    audioManager.playNavBeep();
  };

  const handleDownload = async (url: string, filename: string) => {
    audioManager.playActionPulse();
    try {
      // In web app, we can open in new tab or trigger manual download
      const response = await fetch(url, { referrerPolicy: 'no-referrer' });
      const blob = await response.blob();
      const blobUrl = window.URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = blobUrl;
      link.download = filename;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    } catch (e) {
      // fallback to direct window open if cors prevents blob download
      window.open(url, '_blank');
    }
  };

  const presetSuggestions = [
    lang === 'ar' ? 'درع عسكري مزخرف بالذهب العربي' : 'Ornate Arabic golden military armor',
    lang === 'ar' ? 'قمر صناعي إمبراطوري سيادي فوق الأرض' : 'Sovereign imperial satellite orbiting Earth',
    lang === 'ar' ? 'خريطة فلكية ثلاثية الأبعاد تفاعلية' : 'Holographic interactive 3D celestial star map',
  ];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
      {/* Parameters Panel */}
      <div className="lg:col-span-5 glass-imperial p-5 rounded-2xl border border-[#D4AF37]/30 flex flex-col justify-between space-y-4">
        <div className="space-y-4">
          <div className="flex items-center gap-2 border-b border-white/10 pb-3">
            <Sparkles className="w-5 h-5 text-[#D4AF37]" />
            <h3 className="font-['Cinzel'] font-bold text-white text-base uppercase tracking-widest">
              {lang === 'ar' ? 'بارامترات التخليق الفني' : 'Imperial Synthesis Engine'}
            </h3>
          </div>

          {/* Generator Type */}
          <div className="space-y-1.5">
            <label className="text-[10px] font-mono text-gray-400 uppercase tracking-wider block">OUTPUT SYNTHESIS MODE</label>
            <div className="grid grid-cols-2 gap-2 bg-black/40 p-1 rounded-xl border border-white/5">
              <button
                onClick={() => { setGenType('image'); audioManager.playNavBeep(); }}
                className={`py-2 rounded-lg text-xs font-mono font-bold flex items-center justify-center gap-2 transition-all ${
                  genType === 'image'
                    ? 'bg-[#D4AF37]/20 text-[#D4AF37] border border-[#D4AF37]/30'
                    : 'text-gray-400 hover:text-white'
                }`}
              >
                <ImageIcon className="w-4 h-4" />
                <span>2D PHOTOREALISTIC</span>
              </button>
              <button
                onClick={() => { setGenType('3d'); audioManager.playNavBeep(); }}
                className={`py-2 rounded-lg text-xs font-mono font-bold flex items-center justify-center gap-2 transition-all ${
                  genType === '3d'
                    ? 'bg-[#22D3EE]/20 text-[#22D3EE] border border-[#22D3EE]/30'
                    : 'text-gray-400 hover:text-white'
                }`}
              >
                <BoxIcon className="w-4 h-4" />
                <span>3D ASSET MESH</span>
              </button>
            </div>
          </div>

          {/* Prompt */}
          <div className="space-y-1.5">
            <label className="text-[10px] font-mono text-gray-400 uppercase tracking-wider block">CREATIVE DESCRIPTIVE PROMPT</label>
            <textarea
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              rows={4}
              className="w-full bg-black/40 border border-white/10 rounded-xl px-3 py-2.5 text-xs text-white focus:outline-none focus:border-[#D4AF37]/50 font-mono leading-relaxed"
              placeholder={lang === 'ar' ? "صف العمل الفني المراد إنتاجه..." : "Describe the masterpiece to synthesize..."}
            />
          </div>

          {/* Seed Parameter */}
          <div className="space-y-1.5">
            <label className="text-[10px] font-mono text-gray-400 uppercase tracking-wider block">RANDOMIZATION SEED</label>
            <div className="flex gap-2">
              <input
                type="number"
                value={seed}
                onChange={(e) => setSeed(Number(e.target.value))}
                className="flex-1 bg-black/40 border border-white/10 rounded-xl px-3 py-2 text-xs font-mono text-white focus:outline-none"
              />
              <button
                onClick={handleRandomizeSeed}
                className="bg-white/5 hover:bg-white/10 border border-white/10 p-2 rounded-xl transition-colors text-gray-300 hover:text-white"
                title="Randomize"
              >
                <RefreshCw className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Presets */}
          <div className="space-y-1.5 pt-2">
            <span className="text-[10px] font-mono text-gray-500">{lang === 'ar' ? 'اقتراحات مستوحاة:' : 'Inspired Ideas:'}</span>
            <div className="space-y-1.5">
              {presetSuggestions.map((item, i) => (
                <button
                  key={i}
                  onClick={() => { setPrompt(item); audioManager.playNavBeep(); }}
                  className="w-full text-left text-[10px] font-mono text-[#D4AF37]/80 hover:text-[#D4AF37] hover:bg-[#D4AF37]/5 px-2.5 py-1.5 rounded-lg border border-[#D4AF37]/10 transition-colors truncate block"
                >
                  {item}
                </button>
              ))}
            </div>
          </div>
        </div>

        <button
          onClick={handleGenerate}
          disabled={isGenerating || !prompt.trim()}
          className="w-full py-3 rounded-xl font-mono font-bold text-xs uppercase tracking-widest transition-all mt-4 flex items-center justify-center gap-2 border bg-[#D4AF37]/10 hover:bg-[#D4AF37]/20 border-[#D4AF37]/40 text-[#D4AF37] disabled:opacity-40"
        >
          <Wand2 className="w-4 h-4 text-[#D4AF37]" />
          <span>{isGenerating ? (lang === 'ar' ? 'جاري التخليق...' : 'SYNTHESIZING...') : (lang === 'ar' ? 'تخليق فوري' : 'LAUNCH GENERATOR')}</span>
        </button>
      </div>

      {/* Render Output View */}
      <div className="lg:col-span-7 flex flex-col space-y-6">
        <div className="glass-imperial p-4 rounded-2xl border border-white/10 flex flex-col items-center justify-center relative min-h-[360px] overflow-hidden">
          <div className="absolute inset-0 bg-cyber-grid pointer-events-none opacity-10" />
          
          <AnimatePresence mode="wait">
            {isGenerating ? (
              <motion.div
                key="loading"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="flex flex-col items-center justify-center space-y-3 p-12 text-center relative z-10"
              >
                <div className="w-12 h-12 rounded-full border-2 border-t-[#D4AF37] border-white/10 animate-spin" />
                <p className="text-xs text-gray-400 font-mono tracking-wide">
                  {lang === 'ar' ? 'جاري تحفيز شبكة Pollinations الفنية...' : 'Interfacing Pollinations AI network...'}
                </p>
                <p className="text-[10px] text-gray-500 font-mono">Seed: {seed} | Resolution: 512x512</p>
              </motion.div>
            ) : currentResult ? (
              <motion.div
                key="result"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                className="w-full flex flex-col items-center justify-center space-y-4 relative z-10"
              >
                <div className="relative group rounded-xl overflow-hidden border border-[#D4AF37]/20 max-w-[420px] aspect-square shadow-2xl bg-black">
                  <img
                    src={currentResult.url}
                    alt="Imperial AI synthesis"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end justify-between p-3">
                    <span className="text-[10px] text-white font-mono bg-black/60 px-2 py-1 rounded border border-white/10">Seed: {currentResult.seed}</span>
                    <button
                      onClick={() => handleDownload(currentResult.url, `imp-art-${currentResult.seed}.jpg`)}
                      className="bg-[#D4AF37] hover:bg-[#F0C75E] text-black p-1.5 rounded-lg transition-all"
                      title="Download image"
                    >
                      <Download className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                <div className="w-full max-w-[420px] text-center space-y-1">
                  <div className="text-[10px] font-mono text-[#D4AF37] uppercase tracking-widest">{lang === 'ar' ? 'التصميم الفني الناتج' : 'CURRENT HARMONIC VISUAL'}</div>
                  <div className="text-xs text-gray-400 font-mono px-4 italic line-clamp-2">"{prompt}"</div>
                </div>
              </motion.div>
            ) : (
              <div className="text-center p-8 text-gray-500 font-mono text-xs">
                {lang === 'ar' ? 'أدخل وصفاً واضغط زر التخليق للبدء' : 'Enter prompt and press launch generator to render.'}
              </div>
            )}
          </AnimatePresence>
        </div>

        {/* Art Gallery History Grid */}
        <div className="space-y-3">
          <span className="text-[10px] font-mono text-gray-400 uppercase tracking-widest block border-b border-white/5 pb-2">
            {lang === 'ar' ? 'معرض الصور الفنية المسجلة سابقاً' : 'HISTORICAL ARCHIVE GALLERY'}
          </span>
          
          <div className="grid grid-cols-3 gap-4">
            {history.map((item) => (
              <div 
                key={item.id} 
                onClick={() => { setCurrentResult({ url: item.url, seed: item.seed }); setPrompt(item.prompt); audioManager.playNavBeep(); }}
                className="glass-imperial p-1.5 rounded-xl border border-white/5 cursor-pointer hover:border-[#D4AF37]/50 transition-all group overflow-hidden"
              >
                <div className="aspect-square rounded-lg overflow-hidden bg-black border border-white/5 relative">
                  <img
                    src={item.url}
                    alt="Gallery item"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                    <Eye className="w-4 h-4 text-white" />
                  </div>
                </div>
                <div className="p-1 mt-1 flex justify-between items-center text-[8px] font-mono text-gray-500">
                  <span className="truncate max-w-[50px]">{item.prompt}</span>
                  <span>{item.timestamp}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
export default PollinationsGallery;
