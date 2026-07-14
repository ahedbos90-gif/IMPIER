import React, { useState, useEffect, useMemo } from 'react';
import { SovereignEntity } from '../types';
import { 
  Crown, Sparkles, UserCheck, Shield, DollarSign, Activity, 
  ArrowUp, ArrowDown, HelpCircle, Compass, Radio, Heart, Filter, AlertTriangle,
  Search, Sliders, X, BarChart3, ShieldCheck, Zap, Info, Layers
} from 'lucide-react';
import { audioManager } from '../utils/audio';
import { motion, AnimatePresence } from 'motion/react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

interface CollectiveEntitiesProps {
  entities: SovereignEntity[];
  lang: 'ar' | 'en';
}

const mockStabilityTrend = [
  { time: '00:00', stability: 73.8, deviation: 0.12, syncRatio: 96.2 },
  { time: '04:00', stability: 74.15, deviation: 0.08, syncRatio: 97.4 },
  { time: '08:00', stability: 73.92, deviation: 0.15, syncRatio: 95.8 },
  { time: '12:00', stability: 74.45, deviation: 0.05, syncRatio: 99.1 },
  { time: '16:00', stability: 74.01, deviation: 0.09, syncRatio: 98.4 },
  { time: '20:00', stability: 74.32, deviation: 0.07, syncRatio: 98.9 },
  { time: '24:00', stability: 74.08, deviation: 0.10, syncRatio: 97.8 },
];

export const CollectiveEntities: React.FC<CollectiveEntitiesProps> = ({ entities: initialEntities, lang }) => {
  const [entities, setEntities] = useState<SovereignEntity[]>(() => {
    try {
      const saved = localStorage.getItem('imperial_entities_order');
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
    } catch {
      // fallback
    }
    return initialEntities;
  });

  const [selectedEntity, setSelectedEntity] = useState<SovereignEntity>(entities[0]);
  const [filterStatus, setFilterStatus] = useState<'all' | 'active' | 'review' | 'critical'>('all');
  const [selectedDomain, setSelectedDomain] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [minConsciousness, setMinConsciousness] = useState<number>(0);
  const [categoryFilter, setCategoryFilter] = useState<'all' | 'name' | 'classification' | 'consciousness'>('all');
  const [awarenessPercentage, setAwarenessPercentage] = useState(74.01);
  const [relationshipScale, setRelationshipScale] = useState(1.0);
  const [isOverlayOpen, setIsOverlayOpen] = useState(false);

  // Zoom and Pan states for touch gesture and mouse dragging
  const [zoom, setZoom] = useState<number>(1);
  const [pan, setPan] = useState<{ x: number; y: number }>({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);
  const [dragStart, setDragStart] = useState<{ x: number; y: number }>({ x: 0, y: 0 });
  const [touchStartDist, setTouchStartDist] = useState<number | null>(null);
  const [touchStartZoom, setTouchStartZoom] = useState<number>(1);

  // local state persistence
  useEffect(() => {
    try {
      localStorage.setItem('imperial_entities_order', JSON.stringify(entities));
    } catch {
      // Ignore
    }
  }, [entities]);

  const moveEntity = (index: number, direction: 'up' | 'down') => {
    const newIdx = direction === 'up' ? index - 1 : index + 1;
    if (newIdx < 0 || newIdx >= entities.length) return;
    const updated = [...entities];
    const temp = updated[index];
    updated[index] = updated[newIdx];
    updated[newIdx] = temp;
    setEntities(updated);
    audioManager.playActionPulse();
  };

  const handleEntitySelect = (entity: SovereignEntity) => {
    setSelectedEntity(entity);
    audioManager.playNavBeep();
  };

  // Mouse and Touch Gesture Handlers
  const handleMouseDown = (e: React.MouseEvent) => {
    // Avoid dragging when clicking inside interactive elements like buttons
    if ((e.target as HTMLElement).closest('button')) return;
    setIsDragging(true);
    setDragStart({ x: e.clientX - pan.x, y: e.clientY - pan.y });
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDragging) return;
    setPan({
      x: e.clientX - dragStart.x,
      y: e.clientY - dragStart.y
    });
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    if ((e.target as HTMLElement).closest('button')) return;
    if (e.touches.length === 1) {
      setIsDragging(true);
      setDragStart({ x: e.touches[0].clientX - pan.x, y: e.touches[0].clientY - pan.y });
    } else if (e.touches.length === 2) {
      setIsDragging(false);
      const t1 = e.touches[0];
      const t2 = e.touches[1];
      const dx = t1.clientX - t2.clientX;
      const dy = t1.clientY - t2.clientY;
      const dist = Math.sqrt(dx * dx + dy * dy);
      setTouchStartDist(dist);
      setTouchStartZoom(zoom);
    }
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    if (e.touches.length === 1 && isDragging) {
      setPan({
        x: e.touches[0].clientX - dragStart.x,
        y: e.touches[0].clientY - dragStart.y
      });
    } else if (e.touches.length === 2 && touchStartDist) {
      const t1 = e.touches[0];
      const t2 = e.touches[1];
      const dx = t1.clientX - t2.clientX;
      const dy = t1.clientY - t2.clientY;
      const dist = Math.sqrt(dx * dx + dy * dy);
      const ratio = dist / touchStartDist;
      setZoom(Math.max(0.5, Math.min(2.5, touchStartZoom * ratio)));
    }
  };

  const handleTouchEnd = () => {
    setIsDragging(false);
    setTouchStartDist(null);
  };

  const handleResetZoomPan = () => {
    setZoom(1);
    setPan({ x: 0, y: 0 });
    audioManager.playActionPulse();
  };

  // Dynamically compute all domains for filtering
  const allDomains = useMemo(() => {
    const domains = new Set(entities.map(e => e.domain));
    return ['all', ...Array.from(domains)];
  }, [entities]);

  // High performance filter and search query processing matching Name, Classification, or Consciousness Level
  const filteredEntities = useMemo(() => {
    return entities.filter(ent => {
      // General status tab filter
      const matchesStatus = filterStatus === 'all' || ent.status === filterStatus;

      if (categoryFilter === 'name') {
        const normQuery = searchQuery.toLowerCase().trim();
        if (!normQuery) return matchesStatus;
        return matchesStatus && (
          ent.nameEn.toLowerCase().includes(normQuery) ||
          ent.nameAr.includes(normQuery)
        );
      }

      if (categoryFilter === 'classification') {
        if (selectedDomain === 'all') {
          const normQuery = searchQuery.toLowerCase().trim();
          if (!normQuery) return matchesStatus;
          return matchesStatus && ent.domain.toLowerCase().includes(normQuery);
        }
        return matchesStatus && ent.domain === selectedDomain;
      }

      if (categoryFilter === 'consciousness') {
        const consciousnessVal = ent.consciousness ?? 92;
        return matchesStatus && consciousnessVal >= minConsciousness;
      }

      // 'all' category - matches all criteria in parallel (default)
      const matchesDomain = selectedDomain === 'all' || ent.domain === selectedDomain;
      const consciousnessVal = ent.consciousness ?? 92;
      const matchesConsciousness = consciousnessVal >= minConsciousness;

      const normQuery = searchQuery.toLowerCase().trim();
      const matchesSearch = !normQuery || 
        ent.nameEn.toLowerCase().includes(normQuery) ||
        ent.nameAr.includes(normQuery) ||
        ent.domain.toLowerCase().includes(normQuery) ||
        (ent.role && ent.role.toLowerCase().includes(normQuery));

      return matchesStatus && matchesDomain && matchesConsciousness && matchesSearch;
    });
  }, [entities, filterStatus, selectedDomain, minConsciousness, searchQuery, categoryFilter]);

  // Floating nodes configuration for the 3D-like cosmic map (SVG coordinate simulation)
  const nodes = [
    { id: '1', name: 'Tripoli HQ', x: 250, y: 120, size: 24, glow: 'shadow-[#D4AF37]' },
    { id: '2', name: 'Cyrenaica Node', x: 120, y: 220, size: 20, glow: 'shadow-[#22D3EE]' },
    { id: '3', name: 'Sabratha Grid', x: 380, y: 200, size: 18, glow: 'shadow-emerald-500' },
    { id: '4', name: 'Hermes Link', x: 200, y: 320, size: 16, glow: 'shadow-red-500' },
    { id: '5', name: 'Oasis Secure', x: 300, y: 280, size: 22, glow: 'shadow-[#D4AF37]' },
    { id: '6', name: 'OSINT Eye', x: 80, y: 130, size: 15, glow: 'shadow-[#22D3EE]' },
    { id: '7', name: 'Vanguard Hub', x: 420, y: 100, size: 16, glow: 'shadow-purple-500' },
    { id: '8', name: 'Fezzan Center', x: 150, y: 70, size: 19, glow: 'shadow-[#D4AF37]' }
  ];

  return (
    <div className="min-h-[calc(100vh-120px)] p-4 md:p-8 bg-gradient-to-b from-[#050A18] via-[#0A1228] to-[#02040A] text-gray-100 space-y-6 relative overflow-hidden transition-all duration-1000">
      {/* Dynamic Cosmic Background overlays */}
      <div className="absolute inset-0 bg-arabesque opacity-10 pointer-events-none mix-blend-overlay z-0" />
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[#D4AF37]/5 blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-[#22D3EE]/5 blur-[150px] rounded-full pointer-events-none" />

      {/* HEADER BANNER */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center glass-imperial p-6 rounded-2xl border border-[#D4AF37]/30 gap-4 relative z-10">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#D4AF37]/10 border border-[#D4AF37]/30 text-[#D4AF37] text-xs font-['Cinzel'] mb-1.5 tracking-widest">
            <Crown className="w-3.5 h-3.5" />
            <span>COLLECTIVE MIND & THE 77 SOVEREIGNS</span>
          </div>
          <h1 className="text-2xl md:text-3xl font-['Cinzel'] font-bold text-[#D4AF37]">
            {lang === 'ar' ? 'الـ 77 سيادياً: الوعي الجماعي وإدارة الكيانات' : 'The 77 Sovereigns: Collective Mind & Entity Operations'}
          </h1>
          <p className="text-xs text-gray-400 font-['Cairo'] mt-1">
            {lang === 'ar' ? 'تتبع وعي الشبكة الكمية وإعادة هيكلة مصفوفة الأصول الإمبراطورية' : 'Monitor quantum network consciousness and orchestrate sovereign asset relationships.'}
          </p>
        </div>

        {/* Global metrics */}
        <div className="flex items-center gap-4">
          <button 
            onClick={() => { setIsOverlayOpen(true); audioManager.playActionPulse(); }}
            className="flex items-center gap-2 bg-[#22D3EE]/10 hover:bg-[#22D3EE]/20 text-[#22D3EE] border border-[#22D3EE]/30 px-4 py-2 rounded-xl text-xs font-['Cinzel'] font-bold tracking-wider transition-all cursor-pointer shadow-[0_0_15px_rgba(34,211,238,0.1)] hover:shadow-[0_0_20px_rgba(34,211,238,0.25)]"
          >
            <BarChart3 className="w-4 h-4 animate-pulse" />
            <span>{lang === 'ar' ? 'تحليل الاستقرار' : 'STABILITY METRICS'}</span>
          </button>

          <div className="flex items-center gap-4 bg-black/50 px-4 py-3 rounded-xl border border-[#D4AF37]/20">
            <UserCheck className="w-5 h-5 text-[#D4AF37] animate-pulse" />
            <div>
              <div className="text-[9px] text-gray-500 font-mono uppercase tracking-widest">COGNITIVE INDEX</div>
              <div className="text-sm font-bold font-mono text-[#D4AF37]">77 / 77 ALIGNED</div>
            </div>
          </div>
        </div>
      </div>

      {/* NEW HIGH-PERFORMANCE SEARCH BAR AND CATEGORY FILTER INTERFACE */}
      <div className="glass-imperial p-5 rounded-2xl border border-[#D4AF37]/30 space-y-4 relative z-10">
        <div className="flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-4">
          
          {/* Main search bar query */}
          <div className="flex-1 relative">
            <Search className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input 
              type="text"
              placeholder={lang === 'ar' ? 'ابحث بالاسم، النطاق، الدور السيادي، أو المعرف...' : 'Search by name, domain, sovereign role, or ID...'}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-black/60 border border-white/10 rounded-xl pl-10 pr-4 py-2.5 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-[#D4AF37] transition-all"
            />
            {searchQuery && (
              <button 
                onClick={() => setSearchQuery('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-white"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          {/* Interactive Category Filter Dropdown */}
          <div className="flex items-center gap-1.5 bg-black/50 px-3 py-2.5 rounded-xl border border-white/10 min-w-[180px]">
            <Filter className="w-4 h-4 text-[#D4AF37]" />
            <select
              value={categoryFilter}
              onChange={(e) => {
                setCategoryFilter(e.target.value as any);
                audioManager.playNavBeep();
              }}
              className="bg-transparent border-none text-xs text-[#D4AF37] font-mono outline-none cursor-pointer w-full uppercase"
            >
              <option value="all" className="bg-[#0A1228] text-white">ALL CATEGORIES</option>
              <option value="name" className="bg-[#0A1228] text-white">NAME ONLY</option>
              <option value="classification" className="bg-[#0A1228] text-white">CLASSIFICATION</option>
              <option value="consciousness" className="bg-[#0A1228] text-white">CONSCIOUSNESS</option>
            </select>
          </div>

          {/* Preset Buttons & Sliders Filter Controls */}
          <div className="flex flex-wrap items-center gap-3">
            
            {/* Status Filter */}
            <div className="flex bg-black/50 p-1 rounded-xl border border-white/5 text-xs font-mono">
              {(['all', 'active', 'review', 'critical'] as const).map(status => (
                <button
                  key={status}
                  onClick={() => { setFilterStatus(status); audioManager.playNavBeep(); }}
                  className={`px-3 py-1.5 rounded-lg transition-all capitalize ${filterStatus === status ? 'bg-[#D4AF37] text-black font-bold' : 'text-gray-400 hover:text-white'}`}
                >
                  {status}
                </button>
              ))}
            </div>

            {/* Dynamic Domain Filter Selector */}
            <div className="flex items-center gap-1.5 bg-black/50 px-3 py-1.5 rounded-xl border border-white/5">
              <Layers className="w-3.5 h-3.5 text-cyan-400" />
              <select
                value={selectedDomain}
                onChange={(e) => { setSelectedDomain(e.target.value); audioManager.playNavBeep(); }}
                className="bg-transparent border-none text-xs text-cyan-400 font-mono outline-none cursor-pointer"
              >
                <option value="all" className="bg-[#0A1228] text-white">ALL DOMAINS</option>
                {allDomains.filter(d => d !== 'all').map(dom => (
                  <option key={dom} value={dom} className="bg-[#0A1228] text-white uppercase">{dom}</option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* Extended filters drawer containing consciousness range slider */}
        <div className="pt-3 border-t border-white/5 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div className="flex items-center gap-3 w-full md:w-auto">
            <Sliders className="w-4 h-4 text-purple-400 flex-shrink-0" />
            <span className="text-xs font-mono text-gray-300 whitespace-nowrap">
              {lang === 'ar' ? 'الحد الأدنى للوعي الذاتي:' : 'Min self-awareness:'}
            </span>
            <div className="flex-1 md:w-48 flex items-center gap-3">
              <input 
                type="range"
                min="0"
                max="100"
                value={minConsciousness}
                onChange={(e) => setMinConsciousness(parseInt(e.target.value))}
                className="w-full accent-purple-500 h-1 bg-gray-800 rounded-lg cursor-pointer"
              />
              <span className="text-xs font-mono font-bold text-purple-400 w-10 text-right">{minConsciousness}%</span>
            </div>
            {minConsciousness > 0 && (
              <button 
                onClick={() => setMinConsciousness(0)}
                className="text-[10px] text-gray-500 hover:text-white underline"
              >
                RESET
              </button>
            )}
          </div>

          <div className="text-[10px] text-gray-400 font-mono flex items-center gap-1.5">
            <Info className="w-3.5 h-3.5 text-[#D4AF37]" />
            <span>
              {lang === 'ar' 
                ? `وجدت ${filteredEntities.length} كياناً من أصل ${entities.length}` 
                : `Showing ${filteredEntities.length} of ${entities.length} synchronized sovereign nodes`}
            </span>
          </div>
        </div>
      </div>

      {/* TWO COLUMN INTERACTIVE LAYOUT */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 relative z-10 items-stretch">
        
        {/* LEFT COLUMN: COSMIC MIND VISUAL MAP & CONTROLS (8 COLS) */}
        <div className="lg:col-span-8 flex flex-col gap-6">
          
          {/* Main Visual Orbs Canvas Component */}
          <div className="glass-imperial p-6 rounded-2xl border border-[#D4AF37]/30 flex flex-col relative overflow-hidden min-h-[400px] justify-between">
            {/* Ambient Background Graphic representing Imperial Throne in background */}
            <div className="absolute inset-0 bg-cyber-grid opacity-15 pointer-events-none" />
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-48 h-48 bg-gradient-to-br from-[#14245C]/30 to-[#D4AF37]/5 rounded-full border border-dashed border-[#D4AF37]/20 flex items-center justify-center animate-pulse-slow">
              <div className="w-32 h-32 rounded-full border border-[#22D3EE]/10 flex items-center justify-center">
                <Crown className="w-10 h-10 text-[#D4AF37]/40 filter drop-shadow-[0_0_10px_rgba(212,175,55,0.2)]" />
              </div>
            </div>

            {/* Top header on map */}
            <div className="flex justify-between items-center z-10">
              <span className="text-[10px] font-mono text-[#D4AF37] tracking-widest uppercase flex items-center gap-1.5">
                <Radio className="w-3.5 h-3.5 animate-pulse text-[#22D3EE]" /> 
                {lang === 'ar' ? 'مصفوفة الترابط الكمي' : 'QUANTUM RELATIONSHIP MAP'}
              </span>
              <div className="flex items-center gap-4">
                <button
                  onClick={handleResetZoomPan}
                  className="text-[9px] text-[#22D3EE] border border-[#22D3EE]/30 hover:border-[#22D3EE] px-2.5 py-1 rounded-xl bg-[#22D3EE]/5 hover:bg-[#22D3EE]/10 transition-all font-mono uppercase"
                >
                  {lang === 'ar' ? 'إعادة ضبط العرض' : 'RESET VIEW'}
                </button>
                <div className="flex items-center gap-2">
                  <span className="text-[9px] text-gray-400 font-mono">MAP ZOOM:</span>
                  <input 
                    type="range" 
                    min="0.5" 
                    max="2.0" 
                    step="0.1" 
                    value={zoom} 
                    onChange={(e) => { setZoom(parseFloat(e.target.value)); audioManager.playActionPulse(); }}
                    className="w-16 accent-[#D4AF37] h-1 bg-gray-800 rounded-lg cursor-pointer" 
                  />
                  <span className="text-[10px] text-[#D4AF37] font-mono font-bold w-10">{Math.round(zoom * 100)}%</span>
                </div>
              </div>
            </div>

            {/* Simulated interactive 77 entity graph with Framer Motion subtle pulse & drag/pinch zoom/pan */}
            <div 
              className="relative w-full h-[320px] my-4 flex items-center justify-center overflow-hidden border border-white/5 rounded-2xl bg-black/40 cursor-grab active:cursor-grabbing select-none touch-none"
              onMouseDown={handleMouseDown}
              onMouseMove={handleMouseMove}
              onMouseUp={handleMouseUp}
              onMouseLeave={handleMouseUp}
              onTouchStart={handleTouchStart}
              onTouchMove={handleTouchMove}
              onTouchEnd={handleTouchEnd}
            >
              <div
                style={{
                  transform: `translate(${pan.x}px, ${pan.y}px) scale(${zoom})`,
                  transformOrigin: 'center',
                  width: '100%',
                  height: '100%',
                  position: 'relative'
                }}
                className="flex items-center justify-center transition-transform duration-75"
              >
                <svg className="absolute inset-0 w-full h-full pointer-events-none" xmlns="http://www.w3.org/2000/svg">
                  {/* Draw connection lines */}
                  {nodes.map((node, i) => {
                    const nextNode = nodes[(i + 1) % nodes.length];
                    return (
                      <line 
                        key={`line-${i}`}
                        x1={node.x} 
                        y1={node.y} 
                        x2={nextNode.x} 
                        y2={nextNode.y} 
                        stroke="#D4AF37" 
                        strokeWidth="1.5" 
                        strokeOpacity="0.25"
                        strokeDasharray="5,5"
                        className="animate-pulse"
                      />
                    );
                  })}
                  {/* Central star connections */}
                  {nodes.map((node, i) => (
                    <line 
                      key={`center-line-${i}`}
                      x1="250" 
                      y1="140" 
                      x2={node.x} 
                      y2={node.y} 
                      stroke="#22D3EE" 
                      strokeWidth="1" 
                      strokeOpacity="0.15" 
                    />
                  ))}
                </svg>

                {/* Draw node buttons with Framer Motion subtle pulse */}
                {nodes.map((node) => {
                  const isSelected = selectedEntity && selectedEntity.id === node.id;
                  return (
                    <motion.button
                      key={node.id}
                      onClick={() => {
                        const found = entities.find(e => e.id === node.id);
                        if (found) handleEntitySelect(found);
                      }}
                      style={{ 
                        position: 'absolute', 
                        left: `${node.x}px`, 
                        top: `${node.y}px`,
                      }}
                      animate={{
                        scale: isSelected ? [1.1, 1.22, 1.1] : [1, 1.05, 1],
                        boxShadow: isSelected 
                          ? ["0 0 10px rgba(212,175,55,0.4)", "0 0 25px rgba(212,175,55,0.7)", "0 0 10px rgba(212,175,55,0.4)"]
                          : ["0 0 5px rgba(34,211,238,0.2)", "0 0 12px rgba(34,211,238,0.4)", "0 0 5px rgba(34,211,238,0.2)"]
                      }}
                      transition={{
                        duration: isSelected ? 2 : 3,
                        repeat: Infinity,
                        ease: "easeInOut"
                      }}
                      className={`w-10 h-10 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 flex items-center justify-center transition-all cursor-pointer group z-10 ${
                        isSelected 
                          ? 'border-[#D4AF37] bg-[#D4AF37]/20 shadow-[0_0_20px_rgba(212,175,55,0.4)]' 
                          : 'border-[#22D3EE]/40 bg-black/80 hover:border-[#D4AF37]'
                      }`}
                    >
                      <span className="text-[10px] font-bold font-mono text-white group-hover:text-[#D4AF37]">
                        {node.id}
                      </span>

                      {/* Tooltip on hover */}
                      <span className="absolute bottom-full mb-1 bg-black/90 text-[8px] font-mono text-gray-300 px-1.5 py-0.5 rounded border border-white/10 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap">
                        {node.name}
                      </span>
                    </motion.button>
                  );
                })}
              </div>
            </div>

            {/* Central Holographic Gauge bar */}
            <div className="bg-black/60 p-4 rounded-xl border border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4 z-10">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full border-2 border-dashed border-[#D4AF37] flex items-center justify-center animate-spin-slow">
                  <span className="text-[10px] font-bold text-[#D4AF37]">74%</span>
                </div>
                <div>
                  <div className="text-[9px] text-gray-500 font-mono">CONSCIOUSNESS INTEGRITY METRIC</div>
                  <h4 className="text-xs font-bold text-white font-['Cinzel']">HOLOGRAPHIC AWARENESS PROFILE</h4>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="text-right">
                  <span className="text-[10px] text-gray-400 font-mono block">STABILITY MARGIN</span>
                  <span className="text-emerald-400 text-xs font-bold font-mono">+1.45% SOVEREIGN GAIN</span>
                </div>
                <button 
                  onClick={() => { setAwarenessPercentage(74.01); audioManager.playActionPulse(); }}
                  className="px-4 py-1.5 rounded-lg bg-[#D4AF37] hover:bg-[#F0C75E] text-black font-bold text-[10px] font-['Cinzel'] tracking-widest cursor-pointer transition-all"
                >
                  ALIGN MATRIX
                </button>
              </div>
            </div>
          </div>

          {/* Interactive Reorder Gallery List */}
          <div className="glass-imperial p-6 rounded-2xl border border-[#D4AF37]/30 space-y-4">
            <div>
              <h3 className="font-['Cinzel'] font-bold text-white text-base">
                {lang === 'ar' ? 'معرض الكيانات السيادية (قابل لإعادة الترتيب)' : 'Sovereign Entities Gallery (Interactive Reorder)'}
              </h3>
              <p className="text-[10px] text-gray-400 font-['Cairo']">
                {lang === 'ar' ? 'رتب الكيانات الرقمية لتعديل مستويات الأولوية في المعالجة' : 'Drag or click arrows to prioritize entity priority indexes inside the local vault.'}
              </p>
            </div>

            {/* List stage */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 max-h-[300px] overflow-y-auto pr-1">
              <AnimatePresence>
                {filteredEntities.map((ent, idx) => {
                  const isSelected = selectedEntity && selectedEntity.id === ent.id;
                  return (
                    <motion.div
                      key={ent.id}
                      layout
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, scale: 0.95 }}
                      transition={{ duration: 0.2 }}
                      onClick={() => handleEntitySelect(ent)}
                      className={`p-3 rounded-xl border cursor-pointer transition-all flex items-center justify-between ${
                        isSelected 
                          ? 'bg-[#D4AF37]/20 border-[#D4AF37] shadow-[0_0_15px_rgba(212,175,55,0.25)]' 
                          : 'bg-black/40 border-white/5 hover:border-white/20'
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full bg-gradient-to-br from-[#D4AF37] to-[#14245C] flex items-center justify-center text-[#050A18] font-bold text-xs font-mono">
                          {ent.id}
                        </div>
                        <div>
                          <div className="font-bold text-xs text-white font-['Cairo']">{lang === 'ar' ? ent.nameAr : ent.nameEn}</div>
                          <div className="text-[9px] text-[#22D3EE] font-mono uppercase">{ent.domain}</div>
                        </div>
                      </div>

                      <div className="flex items-center gap-2">
                        <span className={`text-[8px] font-mono px-1.5 py-0.5 rounded ${
                          ent.status === 'active' ? 'bg-emerald-950 text-emerald-400 border border-emerald-500/30' :
                          ent.status === 'review' ? 'bg-amber-950 text-amber-400 border border-amber-500/30' :
                          'bg-red-950 text-red-400 border border-red-500/30'
                        }`}>
                          {ent.status.toUpperCase()}
                        </span>

                        {/* Manual priority swifter arrow keys */}
                        <div className="flex items-center gap-1" onClick={(e) => e.stopPropagation()}>
                          <button
                            onClick={() => moveEntity(idx, 'up')}
                            disabled={idx === 0}
                            className="p-1 rounded bg-black/60 border border-white/5 hover:border-[#D4AF37] text-gray-300 disabled:opacity-20 transition-colors cursor-pointer"
                          >
                            <ArrowUp className="w-3 h-3" />
                          </button>
                          <button
                            onClick={() => moveEntity(idx, 'down')}
                            disabled={idx === filteredEntities.length - 1}
                            className="p-1 rounded bg-black/60 border border-white/5 hover:border-[#D4AF37] text-gray-300 disabled:opacity-20 transition-colors cursor-pointer"
                          >
                            <ArrowDown className="w-3 h-3" />
                          </button>
                        </div>
                      </div>
                    </motion.div>
                  );
                })}
              </AnimatePresence>
              {filteredEntities.length === 0 && (
                <div className="col-span-2 text-center p-8 bg-black/20 rounded-xl border border-dashed border-white/10 text-gray-500 text-xs font-['Cairo']">
                  {lang === 'ar' ? 'لا توجد كيانات تطابق معايير البحث والفرز المحددة.' : 'No entities match the current search or filter criteria.'}
                </div>
              )}
            </div>
          </div>

        </div>

        {/* RIGHT COLUMN: DETAILED VIZIER PROFILE DOSSIER (4 COLS) */}
        <div className="lg:col-span-4 flex flex-col gap-6">
          
          <div className="glass-imperial-gold p-6 rounded-2xl border border-[#D4AF37]/50 flex flex-col justify-between h-full space-y-6">
            <div>
              <div className="flex justify-between items-center border-b border-white/10 pb-3">
                <span className="text-[10px] font-mono text-[#D4AF37] uppercase tracking-widest">Sovereign Dossier</span>
                <span className="text-[9px] font-mono text-gray-400">INDEX: #{selectedEntity?.id}</span>
              </div>

              {/* Large Avatar and Status */}
              <div className="py-6 flex flex-col items-center text-center">
                <div className="w-20 h-20 rounded-full bg-gradient-to-tr from-[#14245C] to-[#D4AF37]/40 border border-[#D4AF37] flex items-center justify-center text-3xl shadow-xl mb-3 relative group">
                  <div className="absolute inset-0 rounded-full border border-dashed border-[#D4AF37]/30 animate-spin-slow" />
                  👑
                </div>
                <h3 className="text-base font-bold text-white font-['Cairo']">
                  {lang === 'ar' ? selectedEntity?.nameAr : selectedEntity?.nameEn}
                </h3>
                <span className="text-[10px] font-mono text-[#22D3EE] uppercase tracking-wider mt-1 block">
                  {selectedEntity?.domain} SOVEREIGN DOMAIN
                </span>
              </div>

              {/* Parameters metrics */}
              <div className="space-y-3 bg-black/50 p-4 rounded-xl border border-white/5 text-[11px] font-['Cairo']">
                <div className="flex justify-between">
                  <span className="text-gray-400">{lang === 'ar' ? 'الولاء المطلق:' : 'Absolute Loyalty:'}</span>
                  <span className="font-bold text-emerald-400 font-mono">{selectedEntity?.loyalty}%</span>
                </div>
                <div className="w-full bg-gray-900 h-1 rounded-full overflow-hidden">
                  <div className="bg-emerald-400 h-full" style={{ width: `${selectedEntity?.loyalty}%` }} />
                </div>

                <div className="flex justify-between">
                  <span className="text-gray-400">{lang === 'ar' ? 'مساهمة الموارد:' : 'Sovereign Contrib:'}</span>
                  <span className="font-bold text-[#D4AF37] font-mono">{selectedEntity?.contribution}</span>
                </div>

                <div className="flex justify-between">
                  <span className="text-gray-400">{lang === 'ar' ? 'الوعي الذاتي:' : 'Self-awareness level:'}</span>
                  <span className="font-bold text-cyan-400 font-mono">{(selectedEntity?.consciousness ?? 92)}%</span>
                </div>
                <div className="w-full bg-gray-900 h-1 rounded-full overflow-hidden">
                  <div className="bg-cyan-400 h-full" style={{ width: `${selectedEntity?.consciousness ?? 92}%` }} />
                </div>

                <div className="flex justify-between">
                  <span className="text-gray-400">{lang === 'ar' ? 'الحالة العقلية والوعي:' : 'AI Alignment State:'}</span>
                  <span className="font-bold text-purple-400">{selectedEntity?.mood}</span>
                </div>
              </div>

              {/* Warning/Alert if status is critical or review */}
              {selectedEntity?.status !== 'active' && (
                <div className="mt-4 p-3 bg-amber-950/40 border border-amber-500/40 rounded-xl text-[10px] font-['Cairo'] text-amber-300 flex items-start gap-2">
                  <AlertTriangle className="w-4 h-4 text-amber-400 flex-shrink-0 mt-0.5" />
                  <span>
                    {lang === 'ar'
                      ? 'هذا الكيان تحت المراجعة أو في حالة حرجة. يرجى تفعيل بروتوكول هيرميس للتدقيق.'
                      : 'This entity is currently under review or in a critical state. Activate the Hermes protocol audit.'}
                  </span>
                </div>
              )}
            </div>

            <button
              onClick={() => {
                audioManager.playNotificationChime();
                alert(lang === 'ar' 
                  ? `تم إرسال برقية تقدير إمبراطورية مشفرة للكيان السيادي: ${selectedEntity?.nameAr}` 
                  : `Secure encrypted appreciation telegram dispatched to sovereign: ${selectedEntity?.nameEn}`
                );
              }}
              className="w-full py-3 rounded-xl bg-gradient-to-r from-[#D4AF37] to-[#B38F27] text-black font-bold text-xs font-['Cinzel'] tracking-widest shadow-lg hover:scale-[1.02] active:scale-[0.98] transition-transform cursor-pointer"
            >
              {lang === 'ar' ? 'إرسال برقية تقدير سيادية' : 'SEND SOVEREIGN TELEGRAM'}
            </button>
          </div>

        </div>

      </div>

      {/* OVERLAY PANEL: REAL-TIME CONSCIOUSNESS STABILITY & FLUCTUATION TREND */}
      <AnimatePresence>
        {isOverlayOpen && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/85 backdrop-blur-md z-50 flex items-center justify-center p-4"
          >
            <motion.div 
              initial={{ scale: 0.95, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 20 }}
              transition={{ type: 'spring', damping: 25, stiffness: 180 }}
              className="glass-imperial border border-[#22D3EE]/40 p-6 rounded-3xl w-full max-w-4xl max-h-[90vh] overflow-y-auto space-y-6 shadow-[0_0_50px_rgba(34,211,238,0.2)]"
            >
              {/* Header */}
              <div className="flex justify-between items-center border-b border-[#22D3EE]/25 pb-4">
                <div className="flex items-center gap-3">
                  <BarChart3 className="w-6 h-6 text-[#22D3EE] animate-pulse" />
                  <div>
                    <h2 className="text-xl font-['Cinzel'] font-bold text-white tracking-wide">
                      {lang === 'ar' ? 'تحليل استقرار الوعي الإمبراطوري' : 'Imperial Consciousness Stability Analysis'}
                    </h2>
                    <p className="text-[10px] text-gray-400 font-['Cairo'] mt-0.5">
                      {lang === 'ar' ? 'مراقبة تقلبات مصفوفة الإدراك للكيانات عبر الـ 24 ساعة الماضية' : 'Real-time and historic fluctuations of the cognitive network over the last 24 hours'}
                    </p>
                  </div>
                </div>

                <button 
                  onClick={() => { setIsOverlayOpen(false); audioManager.playActionPulse(); }}
                  className="p-1.5 rounded-xl bg-black/50 border border-white/10 hover:border-red-400 text-gray-400 hover:text-white transition-all cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Grid with statistics */}
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                <div className="bg-black/50 p-4 rounded-2xl border border-white/5 space-y-1">
                  <span className="text-[9px] text-gray-500 font-mono tracking-wider block">CURRENT STABILITY</span>
                  <span className="text-2xl font-bold font-mono text-[#22D3EE]">74.01%</span>
                  <span className="text-[9px] text-emerald-400 font-mono block">+0.14% GAIN</span>
                </div>

                <div className="bg-black/50 p-4 rounded-2xl border border-white/5 space-y-1">
                  <span className="text-[9px] text-gray-500 font-mono tracking-wider block">PEAK FLUCTUATION</span>
                  <span className="text-2xl font-bold font-mono text-[#D4AF37]">74.45%</span>
                  <span className="text-[9px] text-gray-400 font-mono block">AT 12:00 UTC</span>
                </div>

                <div className="bg-black/50 p-4 rounded-2xl border border-white/5 space-y-1">
                  <span className="text-[9px] text-gray-500 font-mono tracking-wider block">STANDARD DEVIATION</span>
                  <span className="text-2xl font-bold font-mono text-purple-400">σ 0.083</span>
                  <span className="text-[9px] text-purple-400 font-mono block">HIGHLY STABLE</span>
                </div>

                <div className="bg-black/50 p-4 rounded-2xl border border-white/5 space-y-1">
                  <span className="text-[9px] text-gray-500 font-mono tracking-wider block">SYNCHRONICITY INDEX</span>
                  <span className="text-2xl font-bold font-mono text-emerald-400">97.8%</span>
                  <span className="text-[9px] text-emerald-400 font-mono block">77 NODES LINKED</span>
                </div>
              </div>

              {/* Recharts Area Trend Chart */}
              <div className="bg-black/60 p-4 rounded-2xl border border-white/5 space-y-3">
                <h3 className="text-xs font-mono text-[#22D3EE] tracking-widest uppercase flex items-center gap-2">
                  <Zap className="w-3.5 h-3.5 animate-bounce" />
                  {lang === 'ar' ? 'مخطط تقلب الوعي التاريخي' : 'HISTORICAL AWARENESS PERCENTAGE TREND'}
                </h3>
                <div className="h-64 w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={mockStabilityTrend} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                      <defs>
                        <linearGradient id="overlayStabilityGrad" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#22D3EE" stopOpacity={0.3}/>
                          <stop offset="95%" stopColor="#22D3EE" stopOpacity={0}/>
                        </linearGradient>
                        <linearGradient id="overlaySyncGrad" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#D4AF37" stopOpacity={0.15}/>
                          <stop offset="95%" stopColor="#D4AF37" stopOpacity={0}/>
                        </linearGradient>
                      </defs>
                      <CartesianGrid strokeDasharray="3 3" stroke="#ffffff08" />
                      <XAxis dataKey="time" stroke="#6b7280" fontSize={10} tickLine={false} />
                      <YAxis domain={[73, 75]} stroke="#6b7280" fontSize={10} tickLine={false} />
                      <Tooltip 
                        contentStyle={{ backgroundColor: '#050A18', borderColor: '#22D3EE40', borderRadius: '12px', fontSize: '11px', color: '#fff' }}
                        itemStyle={{ color: '#22D3EE' }}
                      />
                      <Area 
                        type="monotone" 
                        dataKey="stability" 
                        stroke="#22D3EE" 
                        strokeWidth={2} 
                        fill="url(#overlayStabilityGrad)" 
                        name="Awareness %" 
                      />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
              </div>

              {/* Actions */}
              <div className="flex justify-between items-center pt-2">
                <div className="flex items-center gap-2 text-[10px] text-gray-500 font-mono">
                  <ShieldCheck className="w-4 h-4 text-emerald-400" />
                  <span>SECURE QUANTUM LINK STATE ENCRYPTED</span>
                </div>
                <button 
                  onClick={() => { setIsOverlayOpen(false); audioManager.playActionPulse(); }}
                  className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-[#22D3EE] to-[#0A1228] border border-[#22D3EE]/30 hover:border-[#22D3EE] text-white font-bold text-xs font-['Cinzel'] tracking-widest cursor-pointer transition-all"
                >
                  {lang === 'ar' ? 'إغلاق نافذة المراقبة' : 'CLOSE ANALYSIS'}
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
};
