import React, { useEffect, useRef, useState } from 'react';
import * as d3 from 'd3';
import { Shield, Eye, Target, Radio, AlertTriangle, Video, MapPin, Check, Info } from 'lucide-react';
import { audioManager } from '../utils/audio';
import { SovereignEntity } from '../types';

interface TacticalDroneViewProps {
  entities?: SovereignEntity[];
  lang: 'ar' | 'en';
}

interface SectorNode {
  id: string;
  nameAr: string;
  nameEn: string;
  x: number; // relative map coordinate x
  y: number; // relative map coordinate y
  droneActive: boolean;
  threatLevel: 'low' | 'medium' | 'high';
  stability: number;
}

const IMPERIAL_SECTORS: SectorNode[] = [
  { id: 'DAMASCUS', nameAr: 'شام الشريف (Damascus)', nameEn: 'Damascus HQ', x: 420, y: 180, droneActive: true, threatLevel: 'low', stability: 98 },
  { id: 'CAIRO', nameAr: 'القاهرة المعزية (Cairo)', nameEn: 'Cairo Outpost', x: 280, y: 310, droneActive: true, threatLevel: 'medium', stability: 92 },
  { id: 'BAGHDAD', nameAr: 'بغداد دار السلام (Baghdad)', nameEn: 'Baghdad Fortress', x: 580, y: 160, droneActive: false, threatLevel: 'low', stability: 96 },
  { id: 'ISTANBUL', nameAr: 'القسطنطينية (Istanbul)', nameEn: 'Istanbul Gateway', x: 250, y: 80, droneActive: true, threatLevel: 'high', stability: 84 },
  { id: 'MECCA', nameAr: 'مكة المكرمة (Mecca)', nameEn: 'Mecca Core', x: 440, y: 440, droneActive: false, threatLevel: 'low', stability: 99 },
  { id: 'MEDINA', nameAr: 'المدينة المنورة (Medina)', nameEn: 'Medina Sanctuary', x: 400, y: 390, droneActive: false, threatLevel: 'low', stability: 99 },
  { id: 'CORDOBA', nameAr: 'قرطبة الأندلسية (Cordoba)', nameEn: 'Cordoba Bastion', x: 80, y: 150, droneActive: true, threatLevel: 'medium', stability: 91 },
  { id: 'SAMARQAND', nameAr: 'سمرقند العريقة (Samarqand)', nameEn: 'Samarqand Node', x: 740, y: 100, droneActive: false, threatLevel: 'low', stability: 95 }
];

interface DroneFeeder {
  id: string;
  name: string;
  altitude: number;
  battery: number;
  signal: number;
}

export const TacticalDroneView: React.FC<TacticalDroneViewProps> = ({ entities, lang }) => {
  const svgRef = useRef<SVGSVGElement>(null);
  const feedCanvasRef = useRef<HTMLCanvasElement>(null);

  const [selectedSector, setSelectedSector] = useState<SectorNode>(IMPERIAL_SECTORS[0]);
  const [thermalFeed, setThermalFeed] = useState<boolean>(true);
  const [hoveredEntity, setHoveredEntity] = useState<any | null>(null);
  const [lockedEntity, setLockedEntity] = useState<any | null>(null);
  const [toastAlert, setToastAlert] = useState<{ message: string; type: 'success' | 'info' } | null>(null);

  const [droneDetails, setDroneDetails] = useState<DroneFeeder>({
    id: 'MUIZZ-SWIFT-IX',
    name: 'Al-Muizz Swift-IX (Sentry)',
    altitude: 12450,
    battery: 94,
    signal: 98
  });

  // Dynamic simulation timer for telemetry and thermal camera static noise
  useEffect(() => {
    const timer = setInterval(() => {
      setDroneDetails(prev => ({
        ...prev,
        altitude: prev.altitude + Math.floor(Math.random() * 20 - 10),
        battery: Math.max(10, prev.battery - (Math.random() > 0.9 ? 1 : 0)),
        signal: Math.max(70, Math.min(100, prev.signal + Math.floor(Math.random() * 6 - 3)))
      }));
    }, 1500);
    return () => clearInterval(timer);
  }, []);

  // Show a gorgeous non-blocking systemic toast notification
  const showToast = (message: string, type: 'success' | 'info' = 'success') => {
    setToastAlert({ message, type });
    audioManager.playNotificationChime();
    setTimeout(() => {
      setToastAlert(null);
    }, 4500);
  };

  // Live Canvas video feed rendering simulated thermal imaging with visual scan lines
  useEffect(() => {
    const canvas = feedCanvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animFrame: number;
    let scanLineY = 0;

    const drawFeed = () => {
      const w = canvas.width;
      const h = canvas.height;
      
      ctx.fillStyle = thermalFeed ? '#05121b' : '#041d08';
      ctx.fillRect(0, 0, w, h);

      // Generate random target shapes (thermal blobs or target crosshairs)
      ctx.strokeStyle = thermalFeed ? 'rgba(34, 211, 238, 0.4)' : 'rgba(52, 211, 153, 0.4)';
      ctx.lineWidth = 1.5;

      // Center target box
      ctx.strokeRect(w / 4, h / 4, w / 2, h / 2);

      // Render thermal heat signatures (fuzzy circles)
      const sigs = [
        { x: w * 0.4, y: h * 0.35, r: 24, fill: thermalFeed ? 'rgba(212, 175, 55, 0.3)' : 'rgba(16, 185, 129, 0.3)' },
        { x: w * 0.65, y: h * 0.6, r: 18, fill: thermalFeed ? 'rgba(239, 68, 68, 0.4)' : 'rgba(245, 158, 11, 0.4)' }
      ];

      sigs.forEach(sig => {
        ctx.beginPath();
        ctx.arc(sig.x + (Math.random() * 2 - 1), sig.y + (Math.random() * 2 - 1), sig.r, 0, Math.PI * 2);
        ctx.fillStyle = sig.fill;
        ctx.shadowColor = thermalFeed ? '#D4AF37' : '#10B981';
        ctx.shadowBlur = 15;
        ctx.fill();
        ctx.shadowBlur = 0;
      });

      // Overlay cyber HUD elements
      ctx.fillStyle = thermalFeed ? '#22D3EE' : '#34D399';
      ctx.font = '9px monospace';
      ctx.fillText(`TARGET LOCKED: ${lockedEntity ? lockedEntity.id : selectedSector.id}`, 15, 20);
      ctx.fillText(`SYS_ALT: ${(droneDetails.altitude).toLocaleString()} FT`, 15, 35);
      ctx.fillText(`SIG_STR: ${droneDetails.signal}%`, 15, 50);

      if (lockedEntity) {
        ctx.fillStyle = '#D4AF37';
        ctx.fillText(`LOCK: ${lockedEntity.nameEn.toUpperCase()}`, 15, 65);
        ctx.fillText(`AWARENESS: ${lockedEntity.consciousness}%`, 15, 80);
      }

      // Crosshair
      ctx.beginPath();
      ctx.moveTo(w / 2 - 15, h / 2);
      ctx.lineTo(w / 2 + 15, h / 2);
      ctx.moveTo(w / 2, h / 2 - 15);
      ctx.lineTo(w / 2, h / 2 + 15);
      ctx.strokeStyle = thermalFeed ? '#D4AF37' : '#10B981';
      ctx.stroke();

      // Static grain noise
      const imgData = ctx.getImageData(0, 0, w, h);
      const data = imgData.data;
      for (let i = 0; i < data.length; i += 4) {
        const noise = (Math.random() - 0.5) * 45;
        data[i] = Math.max(0, Math.min(255, data[i] + noise));
        data[i + 1] = Math.max(0, Math.min(255, data[i + 1] + noise));
        data[i + 2] = Math.max(0, Math.min(255, data[i + 2] + noise));
      }
      ctx.putImageData(imgData, 0, 0);

      // Moving scan line
      scanLineY = (scanLineY + 2) % h;
      ctx.fillStyle = thermalFeed ? 'rgba(34, 211, 238, 0.08)' : 'rgba(52, 211, 153, 0.08)';
      ctx.fillRect(0, scanLineY, w, 2);

      animFrame = requestAnimationFrame(drawFeed);
    };

    drawFeed();
    return () => cancelAnimationFrame(animFrame);
  }, [selectedSector, thermalFeed, droneDetails, lockedEntity]);

  // D3 Map rendering logic with dynamic live entity location tracking and status overlays
  useEffect(() => {
    const svgEl = svgRef.current;
    if (!svgEl) return;
    
    // Clear previous d3 content
    d3.select(svgEl).selectAll('*').remove();

    const width = 800;
    const height = 500;

    const svg = d3.select(svgEl)
      .attr('viewBox', `0 0 ${width} ${height}`)
      .attr('width', '100%')
      .attr('height', '100%');

    // Draw map coordinate grid lines
    const gridG = svg.append('g').attr('class', 'grid-lines').style('opacity', 0.25);
    for (let x = 50; x < width; x += 50) {
      gridG.append('line')
        .attr('x1', x)
        .attr('y1', 0)
        .attr('x2', x)
        .attr('y2', height)
        .attr('stroke', '#22D3EE')
        .attr('stroke-width', 0.5);
    }
    for (let y = 50; y < height; y += 50) {
      gridG.append('line')
        .attr('x1', 0)
        .attr('y1', y)
        .attr('x2', width)
        .attr('y2', y)
        .attr('stroke', '#22D3EE')
        .attr('stroke-width', 0.5);
    }

    // Draw connection lines representing imperial routes (cardinal curves)
    const lineGenerator = d3.line<[number, number]>().curve(d3.curveCardinal);
    const routesG = svg.append('g').attr('class', 'imperial-routes');

    // Create a few path curves connecting Damascus to other locations
    const primaryHQ = IMPERIAL_SECTORS.find(s => s.id === 'DAMASCUS')!;
    IMPERIAL_SECTORS.forEach(sec => {
      if (sec.id === 'DAMASCUS') return;
      const points: [number, number][] = [
        [primaryHQ.x, primaryHQ.y],
        [(primaryHQ.x + sec.x) / 2 + (Math.random() * 40 - 20), (primaryHQ.y + sec.y) / 2 + (Math.random() * 40 - 20)],
        [sec.x, sec.y]
      ];

      routesG.append('path')
        .attr('d', lineGenerator(points))
        .attr('fill', 'none')
        .attr('stroke', '#D4AF37')
        .attr('stroke-width', 1.0)
        .attr('stroke-dasharray', '4, 4')
        .style('opacity', 0.4)
        .style('filter', 'drop-shadow(0 0 4px rgba(212, 175, 55, 0.3))');
    });

    // Draw active sector territories as shaded glowing circles
    const territoriesG = svg.append('g').attr('class', 'territories');
    IMPERIAL_SECTORS.forEach(sec => {
      territoriesG.append('circle')
        .attr('cx', sec.x)
        .attr('cy', sec.y)
        .attr('r', 45)
        .attr('fill', sec.threatLevel === 'high' ? 'rgba(239, 68, 68, 0.04)' : sec.threatLevel === 'medium' ? 'rgba(245, 158, 11, 0.04)' : 'rgba(34, 211, 238, 0.04)')
        .attr('stroke', sec.threatLevel === 'high' ? '#EF4444' : sec.threatLevel === 'medium' ? '#F59E0B' : '#22D3EE')
        .attr('stroke-width', 0.5)
        .attr('stroke-dasharray', '1, 5')
        .style('opacity', 0.65);
    });

    // ----------------------------------------------------
    // LIVE ENTITY LOCATION TRACKING: Drift Node Setup
    // ----------------------------------------------------
    const droneList = (entities || []).slice(0, 16).map((ent, idx) => {
      const sectorIdx = idx % IMPERIAL_SECTORS.length;
      const sector = IMPERIAL_SECTORS[sectorIdx];
      return {
        id: ent.id,
        nameEn: ent.nameEn,
        nameAr: ent.nameAr,
        status: ent.status,
        domain: ent.domain,
        consciousness: ent.consciousness || 92,
        role: ent.role || 'Sovereign Agent',
        x: sector.x + (Math.random() * 90 - 45),
        y: sector.y + (Math.random() * 90 - 45),
        vx: (Math.random() - 0.5) * 0.5,
        vy: (Math.random() - 0.5) * 0.5,
        heading: Math.floor(Math.random() * 360),
        speed: Math.floor(25 + Math.random() * 15)
      };
    });

    const liveDronesG = svg.append('g').attr('class', 'live-entities');

    const liveDroneSelection = liveDronesG.selectAll('.live-drone')
      .data(droneList)
      .enter()
      .append('g')
      .attr('class', 'live-drone')
      .style('cursor', 'crosshair')
      .on('mouseover', (event, d: any) => {
        setHoveredEntity(d);
        audioManager.playNavBeep();
      })
      .on('mouseout', () => {
        setHoveredEntity(null);
      })
      .on('click', (event, d: any) => {
        setLockedEntity(d);
        audioManager.playActionPulse();
      });

    // Holographic diamond marker for each sovereign entity
    liveDroneSelection.append('polygon')
      .attr('points', '0,-5 4,0 0,5 -4,0')
      .attr('fill', (d: any) => d.status === 'critical' ? '#EF4444' : d.status === 'review' ? '#F59E0B' : '#22D3EE')
      .attr('stroke', '#FFFFFF')
      .attr('stroke-width', 0.5)
      .style('filter', (d: any) => `drop-shadow(0 0 6px ${d.status === 'critical' ? '#EF4444' : d.status === 'review' ? '#F59E0B' : '#22D3EE'})`);

    // Blinking radar scanning ring
    liveDroneSelection.append('circle')
      .attr('r', 8)
      .attr('fill', 'none')
      .attr('stroke', (d: any) => d.status === 'critical' ? '#EF4444' : d.status === 'review' ? '#F59E0B' : '#22D3EE')
      .attr('stroke-width', 0.5)
      .style('opacity', 0.4);

    // Mini Entity Labels
    liveDroneSelection.append('text')
      .attr('dy', 12)
      .attr('text-anchor', 'middle')
      .attr('fill', '#A5F3FC')
      .style('font-size', '7px')
      .style('font-family', 'monospace')
      .style('opacity', 0.75)
      .text((d: any) => d.id);

    // ----------------------------------------------------
    // Draw interactive sector nodes
    // ----------------------------------------------------
    const nodesG = svg.append('g').attr('class', 'sector-nodes');
    
    const nodeSelection = nodesG.selectAll('.node')
      .data(IMPERIAL_SECTORS)
      .enter()
      .append('g')
      .attr('class', 'node')
      .attr('transform', d => `translate(${d.x}, ${d.y})`)
      .style('cursor', 'pointer')
      .on('click', (event, d) => {
        setSelectedSector(d);
        setLockedEntity(null); // release locking
        audioManager.playActionPulse();
      });

    // Glowing aura for selected node
    nodeSelection.append('circle')
      .attr('r', 12)
      .attr('fill', 'none')
      .attr('stroke', '#D4AF37')
      .attr('stroke-width', d => d.id === selectedSector.id && !lockedEntity ? 2 : 0)
      .style('opacity', 0.8)
      .attr('class', 'selected-ring')
      .style('filter', 'drop-shadow(0 0 6px #D4AF37)');

    // Node core point
    nodeSelection.append('circle')
      .attr('r', 5)
      .attr('fill', d => d.threatLevel === 'high' ? '#EF4444' : d.threatLevel === 'medium' ? '#F59E0B' : '#22D3EE')
      .style('filter', d => `drop-shadow(0 0 8px ${d.threatLevel === 'high' ? '#EF4444' : d.threatLevel === 'medium' ? '#F59E0B' : '#22D3EE'})`);

    // Drone pulsing indicators on active sectors
    nodeSelection.filter(d => d.droneActive)
      .append('circle')
      .attr('r', 20)
      .attr('fill', 'none')
      .attr('stroke', '#D4AF37')
      .attr('stroke-width', 1)
      .style('opacity', 0.7)
      .append('animate')
      .attr('attributeName', 'r')
      .attr('values', '10;28')
      .attr('dur', '2.4s')
      .attr('repeatCount', 'indefinite');

    // City Labels
    nodeSelection.append('text')
      .attr('dy', -18)
      .attr('text-anchor', 'middle')
      .attr('fill', '#FFFFFF')
      .style('font-size', '10px')
      .style('font-family', "'Cairo', sans-serif")
      .style('font-weight', 'bold')
      .text(d => lang === 'ar' ? d.nameAr : d.nameEn);

    // Dynamic radar sweeping line
    const radarSweep = svg.append('line')
      .attr('x1', primaryHQ.x)
      .attr('y1', primaryHQ.y)
      .attr('x2', primaryHQ.x)
      .attr('y2', primaryHQ.y + 350)
      .attr('stroke', 'rgba(34, 211, 238, 0.3)')
      .attr('stroke-width', 1.5)
      .style('filter', 'drop-shadow(0 0 5px rgba(34, 211, 238, 0.8))');

    // Rotate sweep line around headquarters & animate drifting tracking nodes
    let angle = 0;
    const sweepTimer = d3.timer(() => {
      // 1. Sweep Radar Rotate
      angle = (angle + 0.8) % 360;
      const radians = (angle * Math.PI) / 180;
      const length = 320;
      const targetX = primaryHQ.x + length * Math.sin(radians);
      const targetY = primaryHQ.y + length * Math.cos(radians);
      radarSweep
        .attr('x2', targetX)
        .attr('y2', targetY);

      // 2. Drift entities coordinates
      droneList.forEach(d => {
        d.x += d.vx;
        d.y += d.vy;
        
        // Boundaries bounce logic
        if (d.x < 30 || d.x > width - 30) d.vx *= -1;
        if (d.y < 30 || d.y > height - 30) d.vy *= -1;
      });

      // 3. Move D3 Nodes
      liveDroneSelection.attr('transform', (d: any) => `translate(${d.x}, ${d.y})`);
    });

    return () => {
      sweepTimer.stop();
    };
  }, [selectedSector, lang, entities, lockedEntity]);

  return (
    <div className="min-h-[calc(100vh-120px)] p-6 bg-gradient-to-b from-[#050A18] via-[#0A1428] to-[#050A18] text-gray-100 space-y-6 max-w-7xl mx-auto relative">
      {/* Toast alert banner */}
      {toastAlert && (
        <div className="fixed top-24 left-1/2 -translate-x-1/2 z-50 glass-imperial border border-[#D4AF37] px-6 py-3 rounded-xl shadow-[0_0_30px_rgba(212,175,55,0.4)] flex items-center gap-3 animate-bounce">
          <div className="w-2 h-2 rounded-full bg-[#D4AF37] animate-ping" />
          <span className="text-xs font-mono font-bold text-[#D4AF37] tracking-widest">{toastAlert.message}</span>
        </div>
      )}

      {/* Header Banner */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center glass-imperial p-6 rounded-2xl border border-[#D4AF37]/30 gap-4">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#D4AF37]/10 border border-[#D4AF37]/30 text-[#D4AF37] text-xs font-['Cinzel'] mb-1">
            <Radio className="w-3.5 h-3.5 animate-pulse text-[#D4AF37]" />
            <span>SATELLITE & TACTICAL DRONE FEED</span>
          </div>
          <h1 className="text-2xl md:text-3xl font-['Cinzel'] font-bold text-[#D4AF37]">
            {lang === 'ar' ? 'منظومة المراقبة التكتيكية واستطلاع الأجواء' : 'Tactical Drone View & Aerial Feeds'}
          </h1>
        </div>

        <div className="flex gap-2">
          <button
            onClick={() => { setThermalFeed(prev => !prev); audioManager.playActionPulse(); }}
            className={`px-4 py-2 rounded-xl text-xs font-bold border transition-all flex items-center gap-2 cursor-pointer ${
              thermalFeed
                ? 'bg-[#22D3EE]/20 border-[#22D3EE] text-[#22D3EE]'
                : 'bg-emerald-500/10 border-emerald-500 text-emerald-400'
            }`}
          >
            <Video className="w-4 h-4" />
            <span>{thermalFeed ? 'INFRARED (FLIR) ACTIVE' : 'NIGHTVISION (NVD) ACTIVE'}</span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left/Middle Column: D3 Geographical Map */}
        <div className="lg:col-span-2 glass-imperial p-4 rounded-2xl border border-[#22D3EE]/30 relative flex flex-col justify-between overflow-hidden min-h-[500px]">
          {/* Top HUD stats */}
          <div className="flex justify-between items-center text-xs font-mono border-b border-white/10 pb-2 z-10">
            <div className="flex items-center gap-2 text-[#22D3EE]">
              <Target className="w-4 h-4 animate-spin-slow" />
              <span>
                {lockedEntity 
                  ? `TRACKING SYSTEMIC ENTITY: ${lockedEntity.id}` 
                  : (lang === 'ar' ? 'رادار المسح النشط لدمشق' : 'DAMASCUS SYSTEMIC SWEEP ACTIVE')}
              </span>
            </div>
            <span className="text-gray-400 text-[10px]">MAP SCALE: 1:1,240,000</span>
          </div>

          {/* D3 SVG Container */}
          <div className="flex-1 w-full relative min-h-[420px] flex items-center justify-center">
            <svg ref={svgRef} className="w-full h-full max-h-[450px]" />

            {/* Float HUD tooltip overlay when hovering a sovereign entity on D3 map */}
            {hoveredEntity && (
              <div 
                style={{ left: '16px', bottom: '16px' }}
                className="absolute p-4 rounded-xl bg-[#030712]/95 border border-[#22D3EE]/60 text-[11px] font-mono shadow-[0_0_20px_rgba(34,211,238,0.3)] z-30 w-64 animate-fade-in"
              >
                <div className="text-[9px] text-[#22D3EE] font-bold uppercase tracking-widest border-b border-[#22D3EE]/20 pb-1 mb-1.5 flex justify-between">
                  <span>SOVEREIGN NODE DETAILS</span>
                  <span className="animate-ping">●</span>
                </div>
                <div className="space-y-1">
                  <div><span className="text-gray-400">ID:</span> <span className="text-white font-bold">{hoveredEntity.id}</span></div>
                  <div><span className="text-gray-400">NAME:</span> <span className="text-white">{lang === 'ar' ? hoveredEntity.nameAr : hoveredEntity.nameEn}</span></div>
                  <div><span className="text-gray-400">ROLE:</span> <span className="text-gray-200">{hoveredEntity.role}</span></div>
                  <div><span className="text-gray-400">COGNITION:</span> <span className="text-purple-400 font-bold">{hoveredEntity.consciousness}%</span></div>
                  <div className="flex justify-between items-center pt-1 mt-1 border-t border-white/5">
                    <span className="text-gray-400">STATUS:</span>
                    <span className={`px-1.5 py-0.5 rounded text-[8px] font-bold uppercase ${
                      hoveredEntity.status === 'critical' ? 'bg-red-500/20 text-red-400 border border-red-500/30' :
                      hoveredEntity.status === 'review' ? 'bg-amber-500/20 text-amber-400 border border-amber-500/30' :
                      'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30'
                    }`}>
                      {hoveredEntity.status}
                    </span>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Bottom map guide */}
          <div className="flex flex-wrap justify-between items-center text-[10px] text-gray-400 border-t border-white/5 pt-2 z-10 font-mono">
            <div className="flex items-center gap-3">
              <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-[#22D3EE]" /> STABLE</span>
              <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-[#F59E0B]" /> WATCHED</span>
              <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-[#EF4444]" /> CRITICAL</span>
            </div>
            <span className="text-[#D4AF37] font-bold">
              {lang === 'ar' ? 'انقر على الكيانات الطائرة لتأمين الكاميرا عليها' : 'Hover entities on map to inspect. Click to LOCK satellite camera.'}
            </span>
          </div>
        </div>

        {/* Right Column: Live Video Feed and Targeting HUD */}
        <div className="space-y-6">
          {/* Simulated Live Feed Screen */}
          <div className="glass-imperial p-4 rounded-2xl border border-[#D4AF37]/30 space-y-4">
            <div className="flex items-center justify-between border-b border-white/10 pb-2">
              <h3 className="font-['Cinzel'] text-xs font-bold text-[#D4AF37] flex items-center gap-2">
                <Eye className="w-4 h-4 text-[#D4AF37]" />
                <span>LIVE FEED SECTOR: {lockedEntity ? lockedEntity.id : selectedSector.id}</span>
              </h3>
              <span className="w-2 h-2 rounded-full bg-rose-500 animate-pulse" />
            </div>

            {/* Video Canvas screen */}
            <div className="relative aspect-video rounded-xl overflow-hidden border border-[#D4AF37]/40 shadow-inner bg-black">
              <canvas ref={feedCanvasRef} width={320} height={180} className="w-full h-full object-cover" />
              {/* Outer visual scope markings */}
              <div className="absolute inset-2 border border-white/10 pointer-events-none rounded-lg" />
              <div className="absolute top-2 right-2 flex items-center gap-1 bg-black/60 px-1.5 py-0.5 rounded text-[8px] text-red-400 font-mono">
                <span className="w-1.5 h-1.5 bg-red-500 rounded-full animate-ping" />
                <span>REC</span>
              </div>
            </div>

            {/* Targeting Telemetry */}
            <div className="space-y-2.5 text-xs font-mono bg-black/40 p-3.5 rounded-xl border border-white/5">
              {lockedEntity ? (
                <>
                  <div className="flex justify-between border-b border-white/5 pb-1 text-[11px]">
                    <span className="text-[#D4AF37] font-bold">LOCKED ENTITY:</span>
                    <span className="text-white font-bold">{lockedEntity.id}</span>
                  </div>
                  <div className="flex justify-between border-b border-white/5 pb-1 text-[11px]">
                    <span className="text-gray-400">DESIGNATION:</span>
                    <span className="text-cyan-400">{lockedEntity.nameEn}</span>
                  </div>
                  <div className="flex justify-between border-b border-white/5 pb-1 text-[11px]">
                    <span className="text-gray-400">ROLE/CLASSIFICATION:</span>
                    <span className="text-gray-300">{lockedEntity.role}</span>
                  </div>
                  <div className="flex justify-between border-b border-white/5 pb-1 text-[11px]">
                    <span className="text-gray-400">CONSCIOUSNESS:</span>
                    <span className="text-purple-400 font-bold">{lockedEntity.consciousness}%</span>
                  </div>
                  <div className="flex justify-between text-[11px]">
                    <span className="text-gray-400">SATELLITE SYNC STATUS:</span>
                    <span className="text-emerald-400 font-bold animate-pulse">LOCKED & DECRYPTED</span>
                  </div>
                  <button 
                    onClick={() => { setLockedEntity(null); audioManager.playActionPulse(); }}
                    className="w-full text-center text-[9px] text-[#22D3EE] hover:underline mt-2"
                  >
                    RELEASE CAMERA LOCK
                  </button>
                </>
              ) : (
                <>
                  <div className="flex justify-between border-b border-white/5 pb-1 text-[11px]">
                    <span className="text-gray-400">TARGET REGION:</span>
                    <span className="text-white font-bold">{lang === 'ar' ? selectedSector.nameAr : selectedSector.nameEn}</span>
                  </div>
                  <div className="flex justify-between border-b border-white/5 pb-1 text-[11px]">
                    <span className="text-gray-400">COORDINATES:</span>
                    <span className="text-cyan-400 font-bold">{selectedSector.y * 3}° N, {selectedSector.x * 2}° E</span>
                  </div>
                  <div className="flex justify-between border-b border-white/5 pb-1 text-[11px]">
                    <span className="text-gray-400">STABILITY INDEX:</span>
                    <span className={`font-bold ${selectedSector.stability >= 95 ? 'text-emerald-400' : 'text-amber-400'}`}>
                      {selectedSector.stability}% STABLE
                    </span>
                  </div>
                  <div className="flex justify-between text-[11px]">
                    <span className="text-gray-400">AERIAL ACTIVE:</span>
                    <span className={selectedSector.droneActive ? 'text-[#D4AF37] font-bold animate-pulse' : 'text-gray-500'}>
                      {selectedSector.droneActive ? 'YES (PATROL)' : 'NO (STANDBY)'}
                    </span>
                  </div>
                </>
              )}
            </div>
          </div>

          {/* Quick Patrol Commands */}
          <div className="glass-imperial p-5 rounded-2xl border border-[#22D3EE]/30 space-y-4">
            <h3 className="font-['Cinzel'] text-xs font-bold text-[#22D3EE] flex items-center gap-2">
              <Shield className="w-4 h-4 text-[#22D3EE]" />
              <span>PATROL COMMANDS & SENSORS</span>
            </h3>

            <div className="space-y-2 text-xs font-['Cairo']">
              <button
                onClick={() => {
                  audioManager.playActionPulse();
                  showToast(
                    lang === 'ar' 
                      ? `تم تفويض طائرة للاستطلاع فوق ${lockedEntity ? lockedEntity.nameAr : selectedSector.nameAr}` 
                      : `Satellite patrol initialized over ${lockedEntity ? lockedEntity.nameEn : selectedSector.nameEn}`,
                    'success'
                  );
                }}
                className="w-full py-2.5 rounded-xl bg-[#D4AF37]/15 border border-[#D4AF37]/40 text-[#D4AF37] font-bold hover:bg-[#D4AF37]/25 transition-all text-center cursor-pointer"
              >
                DEPLOY PATROL DRONE
              </button>

              <button
                onClick={() => {
                  audioManager.playActionPulse();
                  showToast(
                    lang === 'ar' 
                      ? `جاري تنظيف وتشويش الترددات في قطاع ${lockedEntity ? lockedEntity.id : selectedSector.id}` 
                      : `Jamming localized spectrum frequencies in sector ${lockedEntity ? lockedEntity.id : selectedSector.id}`,
                    'info'
                  );
                }}
                className="w-full py-2.5 rounded-xl bg-[#22D3EE]/15 border border-[#22D3EE]/40 text-[#22D3EE] font-bold hover:bg-[#22D3EE]/25 transition-all text-center cursor-pointer"
              >
                SPECTRUM JAMMING ACTIVATE
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
