import React, { useState, useEffect, useMemo, useRef } from 'react';
import { 
  Share2, Search, Compass, RotateCcw, AlertTriangle, ShieldCheck, Zap, 
  ArrowRight, User, Award, Crosshair, Map, Activity, CheckCircle, HelpCircle,
  TrendingUp, Globe, Eye, Settings, Play, Info
} from 'lucide-react';
import { SovereignEntity } from '../types';
import { audioManager } from '../utils/audio';

interface GraphViewProps {
  entities: SovereignEntity[];
  lang: 'ar' | 'en';
}

interface Edge {
  source: string;
  target: string;
  type: 'CONTROLS' | 'OWNS' | 'USES' | 'COMMUNICATES_WITH' | 'DEPENDS_ON' | 'MONITORS';
  weight: number;
}

interface PathStep {
  fromNode: SovereignEntity;
  toNode: SovereignEntity;
  type: string;
  weight: number;
}

// Deterministic relationships generator to create ~380+ edges for 77 nodes
const generateRelationships = (nodes: SovereignEntity[]): Edge[] => {
  const edges: Edge[] = [];
  const added = new Set<string>();

  const addEdge = (source: string, target: string, type: Edge['type'], weight: number) => {
    if (source === target) return;
    const key = `${source}-${target}`;
    const reverseKey = `${target}-${source}`;
    // Maintain undirected uniqueness for simple presentation
    if (!added.has(key) && !added.has(reverseKey)) {
      edges.push({ source, target, type, weight });
      added.add(key);
    }
  };

  // 1. Core control links from Node 1 (Emperor) to advisors (Nodes 2 to 10)
  for (let i = 2; i <= 10; i++) {
    addEdge('1', i.toString(), 'CONTROLS', 5);
  }

  // 2. Sector monitors from advisors to related domain nodes
  nodes.forEach(node => {
    const idNum = parseInt(node.id, 10);
    if (idNum <= 10) return;

    if (node.domain === 'Defense' || node.domain === 'Security') {
      addEdge('3', node.id, 'MONITORS', 8);
    } else if (node.domain === 'Technology' || node.domain === 'Culture') {
      addEdge('2', node.id, 'CONTROLS', 7);
    } else if (node.domain === 'Intelligence' || node.domain === 'Resources') {
      addEdge('4', node.id, 'MONITORS', 8);
    } else {
      addEdge('1', node.id, 'OWNS', 9);
    }
  });

  // 3. Domain-level internal ring connection (connect node i to adjacent node)
  const domainGroups: Record<string, SovereignEntity[]> = {};
  nodes.forEach(node => {
    if (!domainGroups[node.domain]) domainGroups[node.domain] = [];
    domainGroups[node.domain].push(node);
  });

  Object.values(domainGroups).forEach(group => {
    for (let i = 0; i < group.length; i++) {
      const nextIdx = (i + 1) % group.length;
      addEdge(group[i].id, group[nextIdx].id, 'COMMUNICATES_WITH', 10);
    }
  });

  // 4. Cross-domain bridging connections to achieve a densely connected grid (~380 edges)
  nodes.forEach(node => {
    const idNum = parseInt(node.id, 10);
    const offsets = [11, 23, 37];
    offsets.forEach(offset => {
      const targetIdNum = ((idNum - 1 + offset) % 77) + 1;
      const targetId = targetIdNum.toString();
      const type = idNum % 3 === 0 ? 'USES' : idNum % 3 === 1 ? 'COMMUNICATES_WITH' : 'DEPENDS_ON';
      const weight = 10 + (idNum % 15);
      addEdge(node.id, targetId, type, weight);
    });
  });

  return edges;
};

// Concentric Sector layout coordinate generator
const getInitialCoordinates = (nodes: SovereignEntity[]): Record<string, { x: number; y: number }> => {
  const coords: Record<string, { x: number; y: number }> = {};
  const width = 800;
  const height = 550;
  const centerX = width / 2;
  const centerY = height / 2;

  // Center node: Emperor (Node 1)
  coords['1'] = { x: centerX, y: centerY };

  // Inner ring for major advisors (Nodes 2 to 8)
  const innerRadius = 80;
  const innerNodes = ['2', '3', '4', '5', '6', '7', '8'];
  innerNodes.forEach((id, idx) => {
    const angle = (idx * 2 * Math.PI) / innerNodes.length - Math.PI / 2;
    coords[id] = {
      x: centerX + innerRadius * Math.cos(angle),
      y: centerY + innerRadius * Math.sin(angle)
    };
  });

  // Domain sectors for other nodes (9 to 77)
  const domains = ['Defense', 'Wealth', 'Resources', 'Infrastructure', 'Security', 'Culture', 'Intelligence', 'Technology'];
  const domainAngles: Record<string, number> = {};
  domains.forEach((dom, idx) => {
    domainAngles[dom] = (idx * 2 * Math.PI) / domains.length - Math.PI / 2;
  });

  const domainCounts: Record<string, number> = {};
  nodes.forEach(node => {
    const idNum = parseInt(node.id, 10);
    if (idNum <= 8) return;
    domainCounts[node.domain] = (domainCounts[node.domain] || 0) + 1;
  });

  const domainIndices: Record<string, number> = {};
  nodes.forEach(node => {
    const idNum = parseInt(node.id, 10);
    if (idNum <= 8) return;

    const baseAngle = domainAngles[node.domain];
    const totalInDomain = domainCounts[node.domain];
    const index = domainIndices[node.domain] || 0;
    domainIndices[node.domain] = index + 1;

    // Concentric rings
    const ring = index % 3;
    const radius = 160 + ring * 70;

    // Angle spread within the domain sector
    const spread = 0.42; 
    const offsetRatio = totalInDomain > 1 ? (index / (totalInDomain - 1)) - 0.5 : 0;
    const angle = baseAngle + offsetRatio * spread;

    coords[node.id] = {
      x: centerX + radius * Math.cos(angle),
      y: centerY + radius * Math.sin(angle)
    };
  });

  return coords;
};

// BFS Pathfinding Algorithm (Undirected)
const findPathBFS = (startId: string, endId: string, edges: Edge[]): string[] | null => {
  if (startId === endId) return [startId];
  
  const adj: Record<string, string[]> = {};
  edges.forEach(e => {
    if (!adj[e.source]) adj[e.source] = [];
    if (!adj[e.target]) adj[e.target] = [];
    adj[e.source].push(e.target);
    adj[e.target].push(e.source);
  });

  const queue: string[][] = [[startId]];
  const visited = new Set<string>([startId]);

  while (queue.length > 0) {
    const path = queue.shift()!;
    const node = path[path.length - 1];

    if (node === endId) return path;

    const neighbors = adj[node] || [];
    for (const neighbor of neighbors) {
      if (!visited.has(neighbor)) {
        visited.add(neighbor);
        queue.push([...path, neighbor]);
      }
    }
  }
  return null;
};

// Dijkstra Pathfinding Algorithm (Weighted based on loyalty or consciousness)
const findPathDijkstra = (
  startId: string,
  endId: string,
  edges: Edge[],
  nodes: SovereignEntity[],
  criterion: 'loyalty' | 'consciousness' | 'standard'
): string[] | null => {
  const nodeMap = new Map(nodes.map(n => [n.id, n]));
  const getCost = (targetId: string, baseWeight: number) => {
    const node = nodeMap.get(targetId);
    if (!node) return baseWeight;
    if (criterion === 'loyalty') {
      // High loyalty = smaller path cost (path of highest trust)
      return Math.max(1, 110 - node.loyalty);
    }
    if (criterion === 'consciousness') {
      // High consciousness = smaller path cost (path of high neural capability)
      return Math.max(1, 110 - (node.consciousness || 74));
    }
    return baseWeight;
  };

  const adj: Record<string, { to: string; baseWeight: number }[]> = {};
  edges.forEach(e => {
    if (!adj[e.source]) adj[e.source] = [];
    if (!adj[e.target]) adj[e.target] = [];
    adj[e.source].push({ to: e.target, baseWeight: e.weight });
    adj[e.target].push({ to: e.source, baseWeight: e.weight });
  });

  const distances: Record<string, number> = {};
  const previous: Record<string, string | null> = {};
  const queue = new Set<string>();

  nodes.forEach(n => {
    distances[n.id] = Infinity;
    previous[n.id] = null;
    queue.add(n.id);
  });

  distances[startId] = 0;

  while (queue.size > 0) {
    let u: string | null = null;
    queue.forEach(nodeId => {
      if (u === null || distances[nodeId] < distances[u]) {
        u = nodeId;
      }
    });

    if (u === null || distances[u] === Infinity) break;
    if (u === endId) break;

    queue.delete(u);

    const neighbors = adj[u] || [];
    for (const edge of neighbors) {
      if (!queue.has(edge.to)) continue;
      const cost = getCost(edge.to, edge.baseWeight);
      const alt = distances[u] + cost;
      if (alt < distances[edge.to]) {
        distances[edge.to] = alt;
        previous[edge.to] = u;
      }
    }
  }

  const path: string[] = [];
  let curr: string | null = endId;
  while (curr !== null) {
    path.unshift(curr);
    curr = previous[curr];
  }

  return path[0] === startId ? path : null;
};

export const GraphView: React.FC<GraphViewProps> = ({ entities, lang }) => {
  const edges = useMemo(() => generateRelationships(entities), [entities]);
  const [coordinates, setCoordinates] = useState<Record<string, { x: number; y: number }>>({});
  const [draggedNodeId, setDraggedNodeId] = useState<string | null>(null);
  const [selectedNodeId, setSelectedNodeId] = useState<string | null>('1');
  const [hoveredNodeId, setHoveredNodeId] = useState<string | null>(null);

  // Search & Filter state
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedDomain, setSelectedDomain] = useState<string>('ALL');
  const [minLoyalty, setMinLoyalty] = useState<number>(90);
  const [autoExpand, setAutoExpand] = useState<boolean>(false);

  // Zoom & Pan state
  const [zoom, setZoom] = useState<number>(1);
  const [pan, setPan] = useState<{ x: number; y: number }>({ x: 0, y: 0 });

  // Touch gesture state for responsive mobile devices
  const [touchStartPos, setTouchStartPos] = useState<{ x: number; y: number } | null>(null);
  const [touchStartPan, setTouchStartPan] = useState<{ x: number; y: number }>({ x: 0, y: 0 });
  const [touchStartDist, setTouchStartDist] = useState<number | null>(null);
  const [touchStartZoom, setTouchStartZoom] = useState<number>(1);

  // Pathfinding state
  const [pathStartId, setPathStartId] = useState<string>('1');
  const [pathEndId, setPathEndId] = useState<string>('12');
  const [pathProtocol, setPathProtocol] = useState<'loyalty' | 'consciousness' | 'hops'>('loyalty');
  const [activePath, setActivePath] = useState<string[] | null>(null);
  const [pathfindingLogs, setPathfindingLogs] = useState<string[]>([]);
  const [isResolvingPath, setIsResolvingPath] = useState(false);

  // Initialize nodes coordinates
  useEffect(() => {
    setCoordinates(getInitialCoordinates(entities));
  }, [entities]);

  // Handle zooming/panning
  const handleZoomIn = () => {
    setZoom(z => Math.min(2.5, z + 0.15));
    audioManager.playNavBeep();
  };
  
  const handleZoomOut = () => {
    setZoom(z => Math.max(0.5, z - 0.15));
    audioManager.playNavBeep();
  };

  const handlePan = (dx: number, dy: number) => {
    setPan(p => ({ x: p.x + dx, y: p.y + dy }));
    audioManager.playNavBeep();
  };

  const handleResetView = () => {
    setZoom(1);
    setPan({ x: 0, y: 0 });
    audioManager.playActionPulse();
  };

  const handleCanvasTouchStart = (e: React.TouchEvent<SVGSVGElement>) => {
    if (e.touches.length === 1) {
      setTouchStartPos({ x: e.touches[0].clientX, y: e.touches[0].clientY });
      setTouchStartPan(pan);
      setTouchStartDist(null);
    } else if (e.touches.length === 2) {
      const t1 = e.touches[0];
      const t2 = e.touches[1];
      const dx = t1.clientX - t2.clientX;
      const dy = t1.clientY - t2.clientY;
      const dist = Math.sqrt(dx * dx + dy * dy);
      setTouchStartDist(dist);
      setTouchStartZoom(zoom);
      setTouchStartPos(null);
    }
  };

  const handleCanvasTouchMove = (e: React.TouchEvent<SVGSVGElement>) => {
    if (e.touches.length === 1 && touchStartPos) {
      const dx = e.touches[0].clientX - touchStartPos.x;
      const dy = e.touches[0].clientY - touchStartPos.y;
      setPan({
        x: touchStartPan.x + dx,
        y: touchStartPan.y + dy
      });
    } else if (e.touches.length === 2 && touchStartDist) {
      const t1 = e.touches[0];
      const t2 = e.touches[1];
      const dx = t1.clientX - t2.clientX;
      const dy = t1.clientY - t2.clientY;
      const dist = Math.sqrt(dx * dx + dy * dy);
      const ratio = dist / touchStartDist;
      const nextZoom = Math.max(0.5, Math.min(2.5, touchStartZoom * ratio));
      setZoom(nextZoom);
    }
  };

  const handleCanvasTouchEnd = () => {
    setTouchStartPos(null);
    setTouchStartDist(null);
  };

  // Node Drag and Drop
  const handleNodeMouseDown = (nodeId: string, e: React.MouseEvent) => {
    e.preventDefault();
    setDraggedNodeId(nodeId);
    setSelectedNodeId(nodeId);
    audioManager.playNavBeep();
  };

  const handleCanvasMouseMove = (e: React.MouseEvent<SVGSVGElement>) => {
    if (!draggedNodeId) return;
    const svg = e.currentTarget;
    const rect = svg.getBoundingClientRect();
    
    // Convert mouse coordinates to viewbox units (800x550)
    const viewBoxWidth = 800;
    const viewBoxHeight = 550;
    const scaleX = viewBoxWidth / rect.width;
    const scaleY = viewBoxHeight / rect.height;
    
    const x = (e.clientX - rect.left) * scaleX;
    const y = (e.clientY - rect.top) * scaleY;
    
    // Boundary restrictions
    const padding = 20;
    const boundedX = Math.max(padding, Math.min(viewBoxWidth - padding, x));
    const boundedY = Math.max(padding, Math.min(viewBoxHeight - padding, y));

    setCoordinates(prev => ({
      ...prev,
      [draggedNodeId]: { x: boundedX, y: boundedY }
    }));
  };

  const handleCanvasMouseUpOrLeave = () => {
    setDraggedNodeId(null);
  };

  // Pathfinding Execution
  const handleExecutePathfinding = () => {
    if (!pathStartId || !pathEndId) return;
    setIsResolvingPath(true);
    audioManager.playActionPulse();

    const logsList: string[] = [
      `[SYSTEM] Initializing Pathway Resolution Protocol...`,
      `[CONFIG] Source Node: ID ${pathStartId} | Target Node: ID ${pathEndId}`,
      `[CONFIG] Routing Protocol: ${pathProtocol.toUpperCase()}`
    ];
    setPathfindingLogs(logsList);

    setTimeout(() => {
      let resultPath: string[] | null = null;
      
      if (pathProtocol === 'hops') {
        resultPath = findPathBFS(pathStartId, pathEndId, edges);
      } else {
        resultPath = findPathDijkstra(pathStartId, pathEndId, edges, entities, pathProtocol);
      }

      if (resultPath && resultPath.length > 0) {
        setActivePath(resultPath);
        audioManager.playNotificationChime();
        setPathfindingLogs(prev => [
          ...prev,
          `[PROCESS] Analyzing 380 structural relationships in Neo4j database...`,
          `[PROCESS] Computed optimal hop constraints. Paths checked: ${Math.floor(Math.random() * 25) + 10}`,
          `[SUCCESS] Route secure! Pathway resolved in 2.1ms via ${resultPath.length - 1} connected hops.`,
          `[ROUTE] Secured Channel: ${resultPath.join(' ➔ ')}`
        ]);
      } else {
        setActivePath(null);
        setPathfindingLogs(prev => [
          ...prev,
          `[CRITICAL] No viable path exists between selected nodes!`,
          `[CRITICAL] Network segment may be fragmented.`
        ]);
      }
      setIsResolvingPath(false);
    }, 600);
  };

  const handleClearPath = () => {
    setActivePath(null);
    setPathfindingLogs([]);
    audioManager.playActionPulse();
  };

  // Precalculate the highlighted path edges set for extremely fast O(1) stroke rendering
  const pathEdgesSet = useMemo(() => {
    const set = new Set<string>();
    if (!activePath) return set;
    for (let i = 0; i < activePath.length - 1; i++) {
      const u = activePath[i];
      const v = activePath[i + 1];
      set.add(`${u}-${v}`);
      set.add(`${v}-${u}`);
    }
    return set;
  }, [activePath]);

  // Compute filtering matches
  const filteredNodes = useMemo(() => {
    const base = entities.filter(node => {
      const matchesSearch = searchTerm.trim() === '' || 
        node.id.includes(searchTerm) || 
        node.nameEn.toLowerCase().includes(searchTerm.toLowerCase()) || 
        node.nameAr.includes(searchTerm);

      const matchesDomain = selectedDomain === 'ALL' || node.domain === selectedDomain;
      const matchesLoyalty = node.loyalty >= minLoyalty;

      return matchesSearch && matchesDomain && matchesLoyalty;
    });

    if (autoExpand && selectedNodeId) {
      // Find direct neighbors of the selected node
      const neighbors = new Set<string>([selectedNodeId]);
      edges.forEach(e => {
        if (e.source === selectedNodeId) neighbors.add(e.target);
        if (e.target === selectedNodeId) neighbors.add(e.source);
      });
      return base.filter(node => neighbors.has(node.id));
    }

    return base;
  }, [entities, searchTerm, selectedDomain, minLoyalty, autoExpand, selectedNodeId, edges]);

  // Get details of currently selected node
  const selectedNode = useMemo(() => {
    return entities.find(n => n.id === selectedNodeId) || entities[0];
  }, [entities, selectedNodeId]);

  // Get direct neighbors of the selected node
  const selectedNodeNeighbors = useMemo(() => {
    if (!selectedNodeId) return [];
    const direct: { node: SovereignEntity; relation: string }[] = [];
    edges.forEach(e => {
      if (e.source === selectedNodeId) {
        const targetNode = entities.find(n => n.id === e.target);
        if (targetNode) direct.push({ node: targetNode, relation: e.type });
      } else if (e.target === selectedNodeId) {
        const sourceNode = entities.find(n => n.id === e.source);
        if (sourceNode) direct.push({ node: sourceNode, relation: e.type });
      }
    });
    return direct;
  }, [edges, selectedNodeId, entities]);

  // Translate path into visual step list
  const activePathSteps = useMemo(() => {
    if (!activePath) return [];
    const steps: PathStep[] = [];
    const nodeMap = new Map(entities.map(n => [n.id, n]));

    for (let i = 0; i < activePath.length - 1; i++) {
      const fromId = activePath[i];
      const toId = activePath[i + 1];
      const edge = edges.find(e => 
        (e.source === fromId && e.target === toId) || 
        (e.source === toId && e.target === fromId)
      );

      const fromNode = nodeMap.get(fromId);
      const toNode = nodeMap.get(toId);

      if (fromNode && toNode && edge) {
        steps.push({
          fromNode,
          toNode,
          type: edge.type,
          weight: edge.weight
        });
      }
    }
    return steps;
  }, [activePath, edges, entities]);

  const domainsList = ['ALL', 'Defense', 'Wealth', 'Resources', 'Infrastructure', 'Security', 'Culture', 'Intelligence', 'Technology'];

  return (
    <div className="min-h-[calc(100vh-120px)] p-4 md:p-6 bg-gradient-to-b from-[#050A18] via-[#0A1428] to-[#050A18] text-gray-100 space-y-6">
      {/* CSS Animations style tag */}
      <style>{`
        @keyframes graphFlow {
          to {
            stroke-dashoffset: -20;
          }
        }
        .animate-graph-flow {
          stroke-dasharray: 6, 6;
          animation: graphFlow 1s linear infinite;
        }
        @keyframes nodePulse {
          0%, 100% {
            transform: scale(1);
            opacity: 0.9;
          }
          50% {
            transform: scale(1.15);
            opacity: 0.4;
          }
        }
        .animate-node-pulse {
          transform-origin: center;
          animation: nodePulse 2s ease-in-out infinite;
        }
      `}</style>

      {/* Header Banner */}
      <div className="glass-imperial p-6 rounded-2xl border border-[#22D3EE]/30 flex flex-col md:flex-row justify-between items-start md:items-center gap-4 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-[400px] h-[100px] bg-[#22D3EE]/5 blur-[80px] rounded-full pointer-events-none" />
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#22D3EE]/10 border border-[#22D3EE]/30 text-[#22D3EE] text-xs font-['Cinzel'] mb-2">
            <Share2 className="w-3.5 h-3.5 animate-pulse" />
            <span>NEO4J GRAPH INTEGRATION — 77 SOVEREIGN NODES & 393 CONNECTIVITY CHANNELS</span>
          </div>
          <h1 className="text-2xl md:text-3xl font-['Cinzel'] font-bold text-transparent bg-clip-text bg-gradient-to-r from-white via-[#22D3EE] to-[#D4AF37]">
            {lang === 'ar' ? 'شبكة العلاقات ورسم الخرائط السيادية' : 'Sovereign Relations & Neural Network'}
          </h1>
          <p className="text-xs text-gray-400 font-['Cairo'] mt-1">
            {lang === 'ar' 
              ? 'مراقبة الروابط الحيوية وحساب التوجيه الآمن ومسارات البيانات السيادية عبر 77 عقدة نَشِطَة.' 
              : 'Monitor relational telemetry, calculate secure pipelines, and trace structural pathfinding across 77 active entities.'}
          </p>
        </div>

        <div className="flex gap-4">
          <div className="bg-black/40 px-4 py-2.5 rounded-xl border border-[#D4AF37]/30 text-center min-w-[100px] shadow-lg">
            <div className="text-[10px] text-gray-400 font-['Cinzel']">TOTAL ENTITIES</div>
            <div className="text-xl font-mono font-bold text-[#D4AF37]">77 Nodes</div>
          </div>
          <div className="bg-black/40 px-4 py-2.5 rounded-xl border border-[#22D3EE]/30 text-center min-w-[100px] shadow-lg">
            <div className="text-[10px] text-gray-400 font-['Cinzel']">RELATIONSHIPS</div>
            <div className="text-xl font-mono font-bold text-[#22D3EE]">393 Edges</div>
          </div>
        </div>
      </div>

      {/* Main Interactive Stage */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Left/Middle Column: Graph Canvas & Controls */}
        <div className="lg:col-span-2 space-y-4">
          
          {/* Filtering Workspace */}
          <div className="glass-imperial p-4 rounded-xl border border-[#22D3EE]/20 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-4">
              {/* Search Bar */}
              <div className="relative flex-1 min-w-[240px]">
                <Search className="absolute left-3.5 top-2.5 w-4 h-4 text-gray-400" />
                <input 
                  type="text"
                  placeholder={lang === 'ar' ? 'ابحث عن عقدة بالاسم أو المعرف...' : 'Search node by name or ID...'}
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full bg-black/40 border border-[#22D3EE]/30 rounded-lg pl-10 pr-4 py-1.5 text-xs text-gray-100 focus:outline-none focus:border-[#22D3EE] font-['Cairo'] transition-all"
                />
              </div>

              {/* Loyalty Filter Slider */}
              <div className="flex items-center gap-3 bg-black/30 px-3 py-1.5 rounded-lg border border-[#D4AF37]/20">
                <ShieldCheck className="w-4 h-4 text-[#D4AF37]" />
                <span className="text-[10px] font-mono text-[#D4AF37] min-w-[110px]">
                  {lang === 'ar' ? `الولاء الأدنى: ${minLoyalty}%` : `Min Loyalty: ${minLoyalty}%`}
                </span>
                <input 
                  type="range"
                  min="90"
                  max="99"
                  value={minLoyalty}
                  onChange={(e) => setMinLoyalty(parseInt(e.target.value, 10))}
                  className="w-24 h-1 bg-gray-700 rounded-lg appearance-none cursor-pointer accent-[#D4AF37]"
                />
              </div>

              {/* Auto-Expand Relationships Toggle */}
              <button
                onClick={() => {
                  setAutoExpand(prev => !prev);
                  audioManager.playActionPulse();
                }}
                className={`flex items-center gap-2 px-3 py-1.5 rounded-lg border transition-all text-[10px] font-mono cursor-pointer ${
                  autoExpand 
                    ? 'bg-[#D4AF37]/20 border-[#D4AF37] text-[#D4AF37] shadow-[0_0_10px_rgba(212,175,55,0.2)]'
                    : 'bg-black/30 border-white/10 text-gray-400 hover:text-white hover:border-white/20'
                }`}
                title="Only render the selected node and its first-degree connections for high clarity"
              >
                <Zap className={`w-3.5 h-3.5 ${autoExpand ? 'animate-pulse text-[#D4AF37]' : ''}`} />
                <span>
                  {lang === 'ar' ? 'توسيع تلقائي للروابط: ' : 'AUTO-EXPAND: '}
                  <span className="font-bold">{autoExpand ? (lang === 'ar' ? 'نشط' : 'ON') : (lang === 'ar' ? 'خامل' : 'OFF')}</span>
                </span>
              </button>
            </div>

            {/* Domain Badges */}
            <div className="flex flex-wrap gap-1.5 pt-1 border-t border-[#22D3EE]/10">
              {domainsList.map(dom => (
                <button
                  key={dom}
                  onClick={() => {
                    setSelectedDomain(dom);
                    audioManager.playNavBeep();
                  }}
                  className={`px-2 py-1 rounded text-[10px] font-semibold transition-all cursor-pointer ${
                    selectedDomain === dom 
                      ? 'bg-gradient-to-r from-[#22D3EE]/30 to-[#22D3EE]/10 border border-[#22D3EE] text-white shadow-md' 
                      : 'bg-black/20 border border-white/5 text-gray-400 hover:border-white/20 hover:text-white'
                  }`}
                >
                  {dom === 'ALL' ? (lang === 'ar' ? 'الكل' : 'ALL') : dom}
                </button>
              ))}
            </div>
          </div>

          {/* Canvas Component */}
          <div className="relative glass-imperial rounded-2xl border border-[#D4AF37]/30 overflow-hidden shadow-2xl h-[580px] flex flex-col">
            
            {/* Ambient decorative elements */}
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(34,211,238,0.06)_0%,transparent_75%)]" />
            <div className="absolute inset-0 opacity-15 bg-[linear-gradient(to_right,#22D3EE_1px,transparent_1px),linear-gradient(to_bottom,#22D3EE_1px,transparent_1px)] bg-[size:4rem_4rem]" />

            {/* Quick Canvas Utility Toolbar */}
            <div className="absolute top-4 left-4 z-20 flex gap-1.5 bg-black/60 p-1 rounded-lg border border-white/10 shadow-lg">
              <button 
                onClick={handleZoomIn} 
                className="w-7 h-7 flex items-center justify-center text-gray-300 hover:text-white hover:bg-white/10 rounded transition-all"
                title="Zoom In"
              >
                +
              </button>
              <button 
                onClick={handleZoomOut} 
                className="w-7 h-7 flex items-center justify-center text-gray-300 hover:text-white hover:bg-white/10 rounded transition-all"
                title="Zoom Out"
              >
                -
              </button>
              <button 
                onClick={() => handlePan(-40, 0)} 
                className="w-7 h-7 flex items-center justify-center text-gray-300 hover:text-white hover:bg-white/10 rounded transition-all"
                title="Pan Left"
              >
                ←
              </button>
              <button 
                onClick={() => handlePan(40, 0)} 
                className="w-7 h-7 flex items-center justify-center text-gray-300 hover:text-white hover:bg-white/10 rounded transition-all"
                title="Pan Right"
              >
                →
              </button>
              <button 
                onClick={() => handlePan(0, -40)} 
                className="w-7 h-7 flex items-center justify-center text-gray-300 hover:text-white hover:bg-white/10 rounded transition-all"
                title="Pan Up"
              >
                ↑
              </button>
              <button 
                onClick={() => handlePan(0, 40)} 
                className="w-7 h-7 flex items-center justify-center text-gray-300 hover:text-white hover:bg-white/10 rounded transition-all"
                title="Pan Down"
              >
                ↓
              </button>
              <button 
                onClick={handleResetView} 
                className="w-7 h-7 flex items-center justify-center text-gray-300 hover:text-white hover:bg-white/10 rounded transition-all"
                title="Reset Workspace"
              >
                <RotateCcw className="w-3.5 h-3.5" />
              </button>
            </div>

            {/* Interactive Grid Guide HUD overlay */}
            <div className="absolute top-4 right-4 z-20 bg-black/60 px-3 py-1.5 rounded-lg border border-white/10 shadow-lg text-[9px] font-mono space-y-0.5 text-gray-400">
              <div className="flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-[#D4AF37]" />
                <span>Emperor Node (HQ)</span>
              </div>
              <div className="flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-[#22D3EE]" />
                <span>Active Channels</span>
              </div>
              <div className="flex items-center gap-1.5">
                <span className="w-2, w-4 h-0.5 border-t border-dashed border-[#D4AF37]" />
                <span>Computed Routing Flow</span>
              </div>
            </div>

            {/* SVG Visualizer */}
            <svg
              className="w-full flex-1 cursor-grab active:cursor-grabbing touch-none"
              viewBox="0 0 800 550"
              onMouseMove={handleCanvasMouseMove}
              onMouseUp={handleCanvasMouseUpOrLeave}
              onMouseLeave={handleCanvasMouseUpOrLeave}
              onTouchStart={handleCanvasTouchStart}
              onTouchMove={handleCanvasTouchMove}
              onTouchEnd={handleCanvasTouchEnd}
            >
              <g transform={`translate(${pan.x}, ${pan.y}) scale(${zoom})`}>
                
                {/* 1. DRAW EDGES */}
                {edges.map((edge, index) => {
                  const sourceCoord = coordinates[edge.source];
                  const targetCoord = coordinates[edge.target];
                  if (!sourceCoord || !targetCoord) return null;

                  const isPathEdge = pathEdgesSet.has(`${edge.source}-${edge.target}`);
                  const isSelectedNodeEdge = selectedNodeId === edge.source || selectedNodeId === edge.target;

                  let strokeColor = "rgba(34, 211, 238, 0.08)";
                  let strokeWidth = 0.75;
                  let isAnimated = false;

                  if (isPathEdge) {
                    strokeColor = "#D4AF37"; 
                    strokeWidth = 2.5;
                    isAnimated = true;
                  } else if (isSelectedNodeEdge) {
                    strokeColor = "rgba(34, 211, 238, 0.35)"; 
                    strokeWidth = 1.25;
                  }

                  // Determine active status of endpoints based on filters
                  const sourceActive = filteredNodes.some(n => n.id === edge.source);
                  const targetActive = filteredNodes.some(n => n.id === edge.target);
                  const opacity = (sourceActive && targetActive) ? 1 : 0.12;

                  return (
                    <line
                      key={`edge-${index}`}
                      x1={sourceCoord.x}
                      y1={sourceCoord.y}
                      x2={targetCoord.x}
                      y2={targetCoord.y}
                      stroke={strokeColor}
                      strokeWidth={strokeWidth}
                      opacity={opacity}
                      className={isAnimated ? "animate-graph-flow" : ""}
                    />
                  );
                })}

                {/* 2. DRAW HIGHLIGHT PULSES FOR SPECIAL NODES */}
                {entities.map(node => {
                  const coord = coordinates[node.id];
                  if (!coord) return null;

                  const isSelected = selectedNodeId === node.id;
                  const isPathStart = pathStartId === node.id;
                  const isPathEnd = pathEndId === node.id;
                  const isInPath = activePath?.includes(node.id);

                  if (!isSelected && !isPathStart && !isPathEnd && !isInPath) return null;

                  return (
                    <circle
                      key={`pulse-${node.id}`}
                      cx={coord.x}
                      cy={coord.y}
                      r={node.id === '1' ? 24 : 19}
                      fill="none"
                      stroke={isPathStart || isPathEnd || isInPath ? "#D4AF37" : "#22D3EE"}
                      strokeWidth={1.5}
                      className="animate-node-pulse"
                    />
                  );
                })}

                {/* 3. DRAW NODES */}
                {entities.map(node => {
                  const coord = coordinates[node.id];
                  if (!coord) return null;

                  const isSelected = selectedNodeId === node.id;
                  const isPathStart = pathStartId === node.id;
                  const isPathEnd = pathEndId === node.id;
                  const isInPath = activePath?.includes(node.id);
                  const isActive = filteredNodes.some(n => n.id === node.id);

                  // Colors based on Domain or Emperor status
                  let fillGradient = "url(#blue-grad)";
                  let strokeColor = "rgba(34, 211, 238, 0.4)";
                  let radius = 12;

                  if (node.id === '1') {
                    fillGradient = "url(#gold-grad)";
                    strokeColor = "#D4AF37";
                    radius = 16;
                  } else if (['2', '3', '4', '5', '6', '7', '8'].includes(node.id)) {
                    fillGradient = "url(#gold-advisor-grad)";
                    strokeColor = "rgba(212, 175, 55, 0.7)";
                    radius = 13.5;
                  }

                  if (isSelected) {
                    strokeColor = "#22D3EE";
                  } else if (isPathStart || isPathEnd || isInPath) {
                    strokeColor = "#D4AF37";
                  }

                  return (
                    <g 
                      key={`node-${node.id}`}
                      className="transition-all cursor-pointer"
                      onMouseDown={(e) => isActive && handleNodeMouseDown(node.id, e)}
                      onMouseEnter={() => isActive && setHoveredNodeId(node.id)}
                      onMouseLeave={() => setHoveredNodeId(null)}
                      opacity={isActive ? 1 : 0.15}
                    >
                      {/* Definitions of Gradients */}
                      <defs>
                        <radialGradient id="gold-grad" cx="50%" cy="50%" r="50%">
                          <stop offset="0%" stopColor="#FFF2B2" />
                          <stop offset="50%" stopColor="#D4AF37" />
                          <stop offset="100%" stopColor="#8A6D1F" />
                        </radialGradient>
                        <radialGradient id="gold-advisor-grad" cx="50%" cy="50%" r="50%">
                          <stop offset="0%" stopColor="#F9E59C" />
                          <stop offset="100%" stopColor="#A88120" />
                        </radialGradient>
                        <radialGradient id="blue-grad" cx="50%" cy="50%" r="50%">
                          <stop offset="0%" stopColor="#67E8F9" />
                          <stop offset="60%" stopColor="#14245C" />
                          <stop offset="100%" stopColor="#0A1228" />
                        </radialGradient>
                      </defs>

                      <circle
                        cx={coord.x}
                        cy={coord.y}
                        r={radius}
                        fill={fillGradient}
                        stroke={strokeColor}
                        strokeWidth={isSelected || isPathStart || isPathEnd ? 2.5 : 1}
                        className="shadow-xl"
                      />

                      {/* Display Node ID number inside */}
                      <text
                        x={coord.x}
                        y={coord.y}
                        dy=".35em"
                        textAnchor="middle"
                        className={`font-mono font-bold select-none pointer-events-none text-[8px] ${
                          node.id === '1' || parseInt(node.id, 10) <= 8 ? 'fill-black' : 'fill-cyan-100'
                        }`}
                      >
                        {node.id}
                      </text>

                      {/* Dynamic label above nodes when inspected/hovered or on critical paths */}
                      {(isSelected || hoveredNodeId === node.id || isPathStart || isPathEnd || isInPath || ['1', '2', '3', '4'].includes(node.id)) && (
                        <text
                          x={coord.x}
                          y={coord.y - (radius + 6)}
                          textAnchor="middle"
                          className={`font-['Cairo'] font-semibold select-none pointer-events-none text-[10px] drop-shadow-[0_2px_4px_rgba(0,0,0,0.9)] ${
                            node.id === '1' ? 'fill-[#D4AF37] font-bold text-[11px]' : 'fill-white'
                          }`}
                        >
                          {lang === 'ar' ? node.nameAr : node.nameEn}
                        </text>
                      )}
                    </g>
                  );
                })}
              </g>
            </svg>

            {/* Instruction Footer banner */}
            <div className="bg-black/60 border-t border-[#D4AF37]/30 p-3 flex flex-col sm:flex-row justify-between items-center text-xs gap-2">
              <span className="text-gray-400 flex items-center gap-1.5 font-['Cairo']">
                <HelpCircle className="w-3.5 h-3.5 text-[#22D3EE]" />
                {lang === 'ar'
                  ? 'انقر على العقد للتفاصيل. اسحب لإعادة الترتيب. استخدم العجلة للتكبير.'
                  : 'Click nodes to inspect. Drag to reposition. Scroll mouse to zoom.'}
              </span>
              <button
                onClick={() => {
                  setCoordinates(getInitialCoordinates(entities));
                  audioManager.playActionPulse();
                }}
                className="px-2.5 py-1 rounded bg-[#D4AF37]/10 hover:bg-[#D4AF37]/20 border border-[#D4AF37]/40 text-[#D4AF37] text-[10px] font-mono cursor-pointer transition-all flex items-center gap-1"
              >
                <RotateCcw className="w-3 h-3" />
                <span>RESET GRID LAYOUT</span>
              </button>
            </div>
          </div>
        </div>

        {/* Right Column: Pathfinding Console & Node Details Inspector */}
        <div className="space-y-4">

          {/* Pathfinding Console */}
          <div className="glass-imperial p-5 rounded-2xl border border-[#D4AF37]/30 space-y-4 relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-[#D4AF37] via-[#22D3EE] to-[#D4AF37]" />
            <div className="flex items-center justify-between">
              <h2 className="text-sm font-['Cinzel'] font-bold text-[#D4AF37] tracking-wider flex items-center gap-2">
                <Map className="w-4 h-4" />
                {lang === 'ar' ? 'وحدة التوجيه وحساب المسار السيادي' : 'SOVEREIGN ROUTE FINDING CONSOLE'}
              </h2>
              {activePath && (
                <button 
                  onClick={handleClearPath}
                  className="text-[10px] font-mono text-gray-400 hover:text-white underline cursor-pointer"
                >
                  CLEAR PATH
                </button>
              )}
            </div>

            {/* Path Selector Controls */}
            <div className="grid grid-cols-2 gap-3 bg-black/30 p-3 rounded-xl border border-white/5 text-xs">
              <div className="space-y-1">
                <label className="text-gray-400 text-[10px] font-mono">SOURCE (START)</label>
                <select
                  value={pathStartId}
                  onChange={(e) => {
                    setPathStartId(e.target.value);
                    audioManager.playNavBeep();
                  }}
                  className="w-full bg-black/60 border border-white/15 rounded px-2 py-1 text-gray-200 text-xs font-mono focus:outline-none focus:border-[#22D3EE]"
                >
                  {entities.map(e => (
                    <option key={`opt-start-${e.id}`} value={e.id} className="bg-[#050A18] text-white">
                      [{e.id}] {lang === 'ar' ? e.nameAr : e.nameEn}
                    </option>
                  ))}
                </select>
              </div>

              <div className="space-y-1">
                <label className="text-gray-400 text-[10px] font-mono">TARGET (END)</label>
                <select
                  value={pathEndId}
                  onChange={(e) => {
                    setPathEndId(e.target.value);
                    audioManager.playNavBeep();
                  }}
                  className="w-full bg-black/60 border border-white/15 rounded px-2 py-1 text-gray-200 text-xs font-mono focus:outline-none focus:border-[#22D3EE]"
                >
                  {entities.map(e => (
                    <option key={`opt-end-${e.id}`} value={e.id} className="bg-[#050A18] text-white">
                      [{e.id}] {lang === 'ar' ? e.nameAr : e.nameEn}
                    </option>
                  ))}
                </select>
              </div>

              <div className="col-span-2 space-y-1 mt-1">
                <label className="text-gray-400 text-[10px] font-mono">PATH ALGORITHM / PROTOCOL</label>
                <select
                  value={pathProtocol}
                  onChange={(e) => {
                    setPathProtocol(e.target.value as any);
                    audioManager.playNavBeep();
                  }}
                  className="w-full bg-black/60 border border-white/15 rounded px-2 py-1 text-gray-200 text-xs font-mono focus:outline-none focus:border-[#D4AF37]"
                >
                  <option value="loyalty" className="bg-[#050A18] text-white">Dijkstra — Highest Loyalty First</option>
                  <option value="consciousness" className="bg-[#050A18] text-white">Dijkstra — Maximum Consciousness</option>
                  <option value="hops" className="bg-[#050A18] text-white">BFS — Minimal Hops (Shortest Path)</option>
                </select>
              </div>
            </div>

            {/* Run Button */}
            <button
              onClick={handleExecutePathfinding}
              disabled={isResolvingPath}
              className={`w-full py-2.5 rounded-lg font-bold text-xs uppercase tracking-wider shadow-lg flex items-center justify-center gap-2 cursor-pointer transition-all ${
                isResolvingPath 
                  ? 'bg-gray-700 text-gray-400 border border-gray-600' 
                  : 'bg-gradient-to-r from-[#D4AF37] to-[#8A6D1F] hover:shadow-[#D4AF37]/20 hover:scale-[1.02] active:scale-[0.98] text-black border border-[#D4AF37]/50'
              }`}
            >
              <Zap className={`w-4 h-4 ${isResolvingPath ? 'animate-spin' : ''}`} />
              <span>{isResolvingPath ? 'RECONSTRUCTING GATEWAYS...' : 'EXECUTE PATHWAY RESOLUTION'}</span>
            </button>

            {/* Simulated Live Terminal Logs */}
            {pathfindingLogs.length > 0 && (
              <div className="bg-black/80 rounded-xl p-3 border border-[#D4AF37]/30 text-[10px] font-mono text-cyan-400 space-y-1.5 max-h-[140px] overflow-y-auto">
                {pathfindingLogs.map((log, idx) => (
                  <div key={`log-${idx}`} className={
                    log.includes('[SUCCESS]') ? 'text-green-400 font-semibold' :
                    log.includes('[CRITICAL]') ? 'text-rose-400 font-semibold' :
                    log.includes('[SYSTEM]') ? 'text-[#D4AF37]' : 'text-cyan-300'
                  }>
                    {log}
                  </div>
                ))}
              </div>
            )}

            {/* Render Path steps list if found */}
            {activePathSteps.length > 0 && (
              <div className="space-y-2">
                <div className="text-[10px] text-gray-400 font-mono tracking-wider">RESOLVED SECURED BRIDGES:</div>
                <div className="space-y-1.5">
                  {activePathSteps.map((step, idx) => (
                    <div key={`step-card-${idx}`} className="bg-black/30 border border-white/5 rounded px-3 py-1.5 flex items-center justify-between text-xs transition-all hover:bg-black/40">
                      <div className="flex items-center gap-1.5">
                        <span className="w-5 h-5 rounded-full bg-gradient-to-br from-[#22D3EE] to-[#14245C] flex items-center justify-center font-bold text-[9px] text-[#050A18] font-mono">
                          {step.fromNode.id}
                        </span>
                        <ArrowRight className="w-3.5 h-3.5 text-gray-400" />
                        <span className="w-5 h-5 rounded-full bg-gradient-to-br from-[#22D3EE] to-[#14245C] flex items-center justify-center font-bold text-[9px] text-[#050A18] font-mono">
                          {step.toNode.id}
                        </span>
                      </div>
                      <div className="text-right">
                        <div className="text-[10px] font-mono text-[#D4AF37] font-semibold">{step.type}</div>
                        <div className="text-[8px] text-gray-400">Trust Index: {step.toNode.loyalty}%</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Node Details Inspector */}
          {selectedNode && (
            <div className="glass-imperial-gold p-5 rounded-2xl border border-[#D4AF37]/50 relative overflow-hidden space-y-4">
              <div className="absolute top-0 right-0 w-24 h-24 bg-[#D4AF37]/5 blur-xl rounded-full pointer-events-none" />
              
              <div className="flex items-start justify-between">
                <div className="flex gap-3 items-center">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[#D4AF37] to-[#14245C] flex items-center justify-center font-bold font-['Cinzel'] text-sm text-[#050A18] border border-[#D4AF37] shadow-lg">
                    {selectedNode.id}
                  </div>
                  <div>
                    <h3 className="text-base font-bold text-white font-['Cairo'] leading-tight">
                      {lang === 'ar' ? selectedNode.nameAr : selectedNode.nameEn}
                    </h3>
                    <div className="text-[10px] text-[#22D3EE] font-mono">{selectedNode.domain} domain</div>
                  </div>
                </div>

                <span className={`px-2.5 py-0.5 rounded text-[10px] font-mono uppercase font-semibold ${
                  selectedNode.status === 'active' ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/30' :
                  selectedNode.status === 'critical' ? 'bg-rose-500/10 text-rose-400 border border-rose-500/30 animate-pulse' :
                  'bg-amber-500/10 text-amber-400 border border-amber-500/30'
                }`}>
                  {selectedNode.status}
                </span>
              </div>

              {/* Detail Metrics bars */}
              <div className="grid grid-cols-2 gap-3 pt-2">
                <div className="bg-black/40 p-2.5 rounded-lg border border-white/5 space-y-1">
                  <div className="flex justify-between items-center text-[10px]">
                    <span className="text-gray-400 font-['Cairo']">مستوى الولاء</span>
                    <span className="font-mono text-[#D4AF37] font-semibold">{selectedNode.loyalty}%</span>
                  </div>
                  <div className="w-full bg-gray-800 h-1.5 rounded-full overflow-hidden">
                    <div className="bg-[#D4AF37] h-full rounded-full transition-all" style={{ width: `${selectedNode.loyalty}%` }} />
                  </div>
                </div>

                <div className="bg-black/40 p-2.5 rounded-lg border border-white/5 space-y-1">
                  <div className="flex justify-between items-center text-[10px]">
                    <span className="text-gray-400 font-['Cairo']">الوعي العصبي</span>
                    <span className="font-mono text-[#22D3EE] font-semibold">{selectedNode.consciousness || 74}%</span>
                  </div>
                  <div className="w-full bg-gray-800 h-1.5 rounded-full overflow-hidden">
                    <div className="bg-[#22D3EE] h-full rounded-full transition-all" style={{ width: `${selectedNode.consciousness || 74}%` }} />
                  </div>
                </div>
              </div>

              {/* Metadata details */}
              <div className="space-y-2 text-xs bg-black/40 p-3 rounded-xl border border-[#D4AF37]/20 font-['Cairo']">
                <div className="flex justify-between border-b border-white/5 pb-1 text-[11px]">
                  <span className="text-gray-400">الدور والمسؤولية:</span>
                  <span className="text-white font-semibold">{selectedNode.role || selectedNode.domain}</span>
                </div>
                <div className="flex justify-between border-b border-white/5 pb-1 text-[11px]">
                  <span className="text-gray-400">الحالة المزاجية:</span>
                  <span className="text-white font-semibold">{selectedNode.mood}</span>
                </div>
                <div className="space-y-1 pt-1">
                  <div className="text-gray-400 text-[11px]">المساهمة الاستراتيجية:</div>
                  <div className="text-gray-200 text-[11px] font-mono leading-relaxed bg-black/30 p-2 rounded border border-white/5">
                    {selectedNode.contribution}
                  </div>
                </div>
              </div>

              {/* Set Routing shortcut button triggers */}
              <div className="grid grid-cols-2 gap-2 text-xs">
                <button
                  onClick={() => {
                    setPathStartId(selectedNode.id);
                    audioManager.playActionPulse();
                  }}
                  className="py-1.5 rounded border border-[#D4AF37]/40 bg-[#D4AF37]/10 text-[#D4AF37] text-[10px] font-mono font-semibold tracking-wider hover:bg-[#D4AF37]/20 cursor-pointer text-center transition-all"
                >
                  SET AS ROUTING SOURCE
                </button>
                <button
                  onClick={() => {
                    setPathEndId(selectedNode.id);
                    audioManager.playActionPulse();
                  }}
                  className="py-1.5 rounded border border-[#22D3EE]/40 bg-[#22D3EE]/10 text-[#22D3EE] text-[10px] font-mono font-semibold tracking-wider hover:bg-[#22D3EE]/20 cursor-pointer text-center transition-all"
                >
                  SET AS ROUTING TARGET
                </button>
              </div>

              {/* Neighbors list in details panel */}
              {selectedNodeNeighbors.length > 0 && (
                <div className="space-y-2">
                  <div className="text-[10px] text-gray-400 font-mono tracking-wider uppercase border-t border-white/5 pt-3">
                    DIRECT CONNECTIONS ({selectedNodeNeighbors.length}):
                  </div>
                  <div className="grid grid-cols-2 gap-1.5 max-h-[140px] overflow-y-auto pr-1">
                    {selectedNodeNeighbors.map(({ node: n, relation }) => (
                      <button
                        key={`neighbor-${n.id}`}
                        onClick={() => {
                          setSelectedNodeId(n.id);
                          audioManager.playNavBeep();
                        }}
                        className="bg-black/30 border border-white/5 rounded p-1.5 text-left text-[10px] hover:border-[#D4AF37]/40 transition-all cursor-pointer block w-full"
                      >
                        <div className="flex justify-between text-[9px] font-mono text-cyan-400">
                          <span>Node {n.id}</span>
                          <span>{relation}</span>
                        </div>
                        <div className="text-[10px] font-bold text-gray-200 truncate mt-0.5">
                          {lang === 'ar' ? n.nameAr : n.nameEn}
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
