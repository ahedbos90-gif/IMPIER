import React, { useState, useRef } from 'react';
import { Upload, FileText, LayoutGrid, CheckCircle, AlertTriangle, Eye, HelpCircle, RefreshCw } from 'lucide-react';
import { audioManager } from '../utils/audio';
import { parseScreen, ParseResult, ParseElement } from '../utils/api';
import { motion, AnimatePresence } from 'motion/react';

export const OmniParserView: React.FC<{ lang: 'ar' | 'en' }> = ({ lang }) => {
  const [screenshotUrl, setScreenshotUrl] = useState<string>('https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=800&q=80');
  const [imageBase64, setImageBase64] = useState<string>('');
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [hoveredElement, setHoveredElement] = useState<ParseElement | null>(null);
  const [selectedElement, setSelectedElement] = useState<ParseElement | null>(null);
  const [ocrText, setOcrText] = useState<string>(
    "IMPERIAL COGNITIVE MATRIX\n[OVERLORD AUTHORIZATION SECURE]\n- Global Node Ping: 12ms\n- System Integrity: 100%\n- Vector Status: SYNCED"
  );
  const [elements, setElements] = useState<ParseElement[]>([
    { id: 1, box: [8, 12, 35, 75], label: "Global title logo block", type: "Header text", interactive: false, text: "IMPERIAL COGNITIVE MATRIX" },
    { id: 2, box: [15, 80, 32, 95], label: "System health badge", type: "Badge indicator", interactive: false, text: "[OVERLORD AUTHORIZATION SECURE]" },
    { id: 3, box: [45, 10, 58, 48], label: "Global Node Ping toggle", type: "Clickable status line", interactive: true, text: "- Global Node Ping: 12ms" },
    { id: 4, box: [65, 10, 78, 48], label: "Integrity details card button", type: "Interactive progress bar", interactive: true, text: "- System Integrity: 100%" },
    { id: 5, box: [85, 10, 98, 48], label: "Vector database actions", type: "Interactive database status", interactive: true, text: "- Vector Status: SYNCED" },
    { id: 6, box: [45, 60, 90, 90], label: "EMERGENCY TRIGGER CORRIDOR", type: "Sovereign Command button", interactive: true, text: "EXECUTE DECREE RE-ROUTE" }
  ]);

  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    audioManager.playActionPulse();
    processImageFile(file);
  };

  const processImageFile = (file: File) => {
    const reader = new FileReader();
    reader.onload = (event) => {
      if (event.target?.result) {
        const base64 = event.target.result as string;
        setScreenshotUrl(base64);
        setImageBase64(base64);
        // Automatically trigger parsing
        triggerAnalysis(base64);
      }
    };
    reader.readAsDataURL(file);
  };

  const triggerAnalysis = async (imgData: string) => {
    setIsAnalyzing(true);
    audioManager.playActionPulse();

    try {
      // call real OmniParser Gateway Endpoint
      const result: ParseResult = await parseScreen(imgData);
      
      setTimeout(() => {
        if (result.success) {
          setElements(result.elements);
          setOcrText(result.ocrText);
          audioManager.playNotificationChime();
        }
        setIsAnalyzing(false);
      }, 1500);

    } catch (err) {
      setTimeout(() => {
        setIsAnalyzing(false);
      }, 1500);
    }
  };

  const handleUseSample = () => {
    audioManager.playActionPulse();
    setScreenshotUrl('https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=800&q=80');
    setOcrText("IMPERIAL COGNITIVE MATRIX\n[OVERLORD AUTHORIZATION SECURE]\n- Global Node Ping: 12ms\n- System Integrity: 100%\n- Vector Status: SYNCED");
    setElements([
      { id: 1, box: [8, 12, 35, 75], label: "Global title logo block", type: "Header text", interactive: false, text: "IMPERIAL COGNITIVE MATRIX" },
      { id: 2, box: [15, 80, 32, 95], label: "System health badge", type: "Badge indicator", interactive: false, text: "[OVERLORD AUTHORIZATION SECURE]" },
      { id: 3, box: [45, 10, 58, 48], label: "Global Node Ping toggle", type: "Clickable status line", interactive: true, text: "- Global Node Ping: 12ms" },
      { id: 4, box: [65, 10, 78, 48], label: "Integrity details card button", type: "Interactive progress bar", interactive: true, text: "- System Integrity: 100%" },
      { id: 5, box: [85, 10, 98, 48], label: "Vector database actions", type: "Interactive database status", interactive: true, text: "- Vector Status: SYNCED" },
      { id: 6, box: [45, 60, 90, 90], label: "EMERGENCY TRIGGER CORRIDOR", type: "Sovereign Command button", interactive: true, text: "EXECUTE DECREE RE-ROUTE" }
    ]);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 min-h-[520px]">
      {/* Upload & Visualizer Box */}
      <div className="lg:col-span-8 glass-imperial p-4 rounded-2xl border border-[#D4AF37]/30 flex flex-col space-y-4 relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(212,175,55,0.02)_0%,transparent_70%)] pointer-events-none" />
        
        {/* Header toolbar */}
        <div className="flex flex-wrap justify-between items-center gap-3 border-b border-white/10 pb-3 relative z-10">
          <div className="flex items-center gap-2">
            <LayoutGrid className="w-5 h-5 text-[#D4AF37]" />
            <h3 className="font-['Cinzel'] font-bold text-white text-base tracking-widest uppercase">
              {lang === 'ar' ? 'واجهة تحليل واجهات المستخدم OmniParser' : 'OmniParser UI Agent Vision'}
            </h3>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handleUseSample}
              className="px-3 py-1.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-xs text-gray-300 transition-colors font-mono"
            >
              Reset Sample Screen
            </button>
            <button
              onClick={() => fileInputRef.current?.click()}
              className="px-3 py-1.5 rounded-xl bg-[#D4AF37]/20 hover:bg-[#D4AF37]/30 border border-[#D4AF37]/40 text-[#D4AF37] text-xs font-bold font-mono transition-colors flex items-center gap-1.5"
            >
              <Upload className="w-3.5 h-3.5" />
              <span>UPLOAD SCREEN</span>
            </button>
            <input
              type="file"
              ref={fileInputRef}
              onChange={handleFileChange}
              accept="image/*"
              className="hidden"
            />
          </div>
        </div>

        {/* Interactive Screen Mapping Visualizer */}
        <div className="flex-1 bg-black/80 rounded-xl border border-white/5 overflow-hidden flex items-center justify-center relative min-h-[340px] shadow-2xl">
          <AnimatePresence mode="wait">
            {isAnalyzing ? (
              <motion.div
                key="loader"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="absolute inset-0 z-20 bg-black/90 flex flex-col items-center justify-center space-y-3"
              >
                <RefreshCw className="w-8 h-8 text-[#D4AF37] animate-spin" />
                <span className="text-xs font-mono text-[#D4AF37] animate-pulse">OmniParser Model analyzing screen pixels...</span>
                <span className="text-[10px] text-gray-500 font-mono">Delineating actionable bounds & layout hierarchies</span>
              </motion.div>
            ) : null}
          </AnimatePresence>

          {screenshotUrl ? (
            <div className="relative max-w-full max-h-[460px] overflow-hidden select-none">
              {/* Target Image */}
              <img
                src={screenshotUrl}
                alt="OmniParser source"
                className="max-h-[460px] w-auto block object-contain"
              />

              {/* Bounding Box Absolute Overlays */}
              <svg className="absolute inset-0 w-full h-full pointer-events-none z-10" viewBox="0 0 100 100" preserveAspectRatio="none">
                {elements.map((el) => {
                  const [ymin, xmin, ymax, xmax] = el.box;
                  const isHovered = hoveredElement?.id === el.id;
                  const isSelected = selectedElement?.id === el.id;

                  return (
                    <rect
                      key={el.id}
                      x={`${xmin}`}
                      y={`${ymin}`}
                      width={`${xmax - xmin}`}
                      height={`${ymax - ymin}`}
                      fill={el.interactive ? 'rgba(34,211,238,0.1)' : 'rgba(212,175,55,0.05)'}
                      stroke={isSelected ? '#22D3EE' : isHovered ? '#D4AF37' : el.interactive ? 'rgba(34,211,238,0.4)' : 'rgba(212,175,55,0.3)'}
                      strokeWidth={isSelected ? '2' : isHovered ? '1.5' : '1'}
                      className="cursor-pointer pointer-events-auto transition-all"
                      onMouseEnter={() => setHoveredElement(el)}
                      onMouseLeave={() => setHoveredElement(null)}
                      onClick={() => { setSelectedElement(el); audioManager.playNavBeep(); }}
                    />
                  );
                })}
              </svg>
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center space-y-2 p-8 text-center text-gray-500 font-mono text-xs">
              <Upload className="w-10 h-10 text-gray-600 mb-1" />
              <span>Drag & drop or upload screenshot to overlay interaction grids.</span>
            </div>
          )}
        </div>

        {/* Quick legend footer */}
        <div className="flex justify-between items-center text-[10px] font-mono text-gray-500 border-t border-white/5 pt-2 relative z-10">
          <div className="flex items-center gap-3">
            <span className="flex items-center gap-1">
              <span className="w-2.5 h-2.5 bg-[#22D3EE]/20 border border-[#22D3EE]/50 inline-block rounded" />
              <span>Interactive Elements (Clickable)</span>
            </span>
            <span className="flex items-center gap-1">
              <span className="w-2.5 h-2.5 bg-[#D4AF37]/20 border border-[#D4AF37]/50 inline-block rounded" />
              <span>Static/Text Elements</span>
            </span>
          </div>
          <span>Hover/Click boxes on screenshot to inspect.</span>
        </div>
      </div>

      {/* Analysis side bar */}
      <div className="lg:col-span-4 flex flex-col gap-4">
        {/* Active element detail inspect */}
        <div className="glass-imperial p-4 rounded-2xl border border-white/10 space-y-3">
          <h4 className="text-[10px] font-mono text-gray-400 uppercase tracking-wider border-b border-white/5 pb-2">
            Element Inspector
          </h4>

          {selectedElement || hoveredElement ? (
            (() => {
              const el = selectedElement || hoveredElement;
              if (!el) return null;
              return (
                <div className="space-y-3 font-mono">
                  <div className="flex justify-between items-start">
                    <span className="text-white text-xs font-bold">Element #{el.id}</span>
                    <span className={`text-[8px] px-1.5 py-0.5 rounded uppercase font-bold ${
                      el.interactive ? 'text-[#22D3EE] bg-[#22D3EE]/10' : 'text-gray-400 bg-white/5'
                    }`}>
                      {el.interactive ? 'Interactive' : 'Static Text'}
                    </span>
                  </div>

                  <div className="space-y-2 text-xs">
                    <div>
                      <div className="text-[8px] text-gray-500">BOUNDING COORDINATES</div>
                      <div className="text-[#D4AF37] font-bold">[{el.box.join(', ')}]</div>
                    </div>
                    <div>
                      <div className="text-[8px] text-gray-500">ELEMENT LABEL</div>
                      <div className="text-white">{el.label}</div>
                    </div>
                    <div>
                      <div className="text-[8px] text-gray-500">OCR EXTRACTED CONTENT</div>
                      <div className="text-emerald-400 bg-black/40 p-2 rounded border border-white/5 text-[10px] mt-1 whitespace-pre-wrap">
                        {el.text || 'N/A'}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })()
          ) : (
            <div className="flex flex-col items-center justify-center py-8 text-center text-gray-500 font-mono text-[10px] space-y-1">
              <Eye className="w-6 h-6 text-gray-600" />
              <span>No element focused.</span>
              <span>Click or hover any highlighted container.</span>
            </div>
          )}
        </div>

        {/* Full OCR list */}
        <div className="glass-imperial p-4 rounded-2xl border border-white/10 flex-1 flex flex-col justify-between space-y-2">
          <div>
            <div className="flex items-center gap-1.5 border-b border-white/5 pb-2 mb-2">
              <FileText className="w-4 h-4 text-[#D4AF37]" />
              <h4 className="text-[10px] font-mono text-gray-400 uppercase tracking-wider">
                Full Page OCR Text
              </h4>
            </div>
            
            <textarea
              readOnly
              value={ocrText}
              rows={8}
              className="w-full bg-black/40 border border-white/5 rounded-xl p-3 font-mono text-[10px] leading-relaxed text-gray-300 focus:outline-none resize-none"
            />
          </div>

          <div className="text-[9px] text-gray-500 font-mono leading-relaxed pt-2 border-t border-white/5">
            OmniParser runs deep pixel parsing to facilitate automated testing and agentic screen navigation pipelines.
          </div>
        </div>
      </div>
    </div>
  );
};
export default OmniParserView;
