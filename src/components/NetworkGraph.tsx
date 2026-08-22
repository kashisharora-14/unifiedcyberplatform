import { useMemo, useState } from 'react';
import {
  GRAPH_EDGES,
  GRAPH_NODES,
  ENTITY_TYPE_META,
  type EntityType,
  type GraphNode,
} from '@/data/mockData';
import {
  User,
  Phone,
  Smartphone,
  Globe,
  Landmark,
  AtSign,
  type LucideIcon,
} from 'lucide-react';

const ICONS: Record<EntityType, LucideIcon> = {
  person: User,
  phone: Phone,
  device: Smartphone,
  ip: Globe,
  bank: Landmark,
  social: AtSign,
};

const RISK_FILL: Record<string, string> = {
  critical: '#ef4444',
  high: '#f59e0b',
  medium: '#22d3ee',
  low: '#6f84a8',
  none: '#3a4a6b',
};

const PORTRAITS = [
  'https://i.pravatar.cc/160?img=12',
  'https://i.pravatar.cc/160?img=24',
  'https://i.pravatar.cc/160?img=32',
  'https://i.pravatar.cc/160?img=47',
  'https://i.pravatar.cc/160?img=56',
  'https://i.pravatar.cc/160?img=68',
];

interface Props {
  height?: number;
  caseId?: string;
  selectedId?: string;
  focusNodeId?: string;
  zoom?: number;
  onSelect?: (id: string) => void;
  filterTypes?: EntityType[];
  showLabels?: boolean;
  compact?: boolean;
}

export function NetworkGraph({
  height = 420,
  caseId,
  selectedId,
  focusNodeId,
  zoom = 1,
  onSelect,
  filterTypes,
  showLabels = true,
  compact = false,
}: Props) {
  const [hover, setHover] = useState<string | null>(null);

  const { nodes, edges } = useMemo(() => {
    let ns = GRAPH_NODES;
    if (caseId) {
      const seed = [...caseId].reduce((sum, char) => sum + char.charCodeAt(0), 0);
      ns = ns.filter((_, index) => (index + seed) % 4 !== 0);
    }
    if (filterTypes && filterTypes.length) ns = ns.filter((n) => filterTypes.includes(n.type));
    const ids = new Set(ns.map((n) => n.id));
    const es = GRAPH_EDGES.filter((e) => ids.has(e.from) && ids.has(e.to));
    return { nodes: ns, edges: es };
  }, [caseId, filterTypes]);

  const active = hover ?? selectedId ?? focusNodeId;
  const viewBox = useMemo(() => {
    if (zoom <= 1) return '0 0 100 100';
    const node = nodes.find((n) => n.id === focusNodeId || n.id === selectedId || n.id === 'p1');
    const width = 100 / zoom;
    const heightBox = 100 / zoom;
    const cx = node?.x ?? 50;
    const cy = node?.y ?? 50;
    return `${Math.max(0, Math.min(100 - width, cx - width / 2))} ${Math.max(0, Math.min(100 - heightBox, cy - heightBox / 2))} ${width} ${heightBox}`;
  }, [focusNodeId, selectedId, zoom, nodes]);
  const connected = useMemo(() => {
    if (!active) return new Set<string>();
    const s = new Set<string>([active]);
    edges.forEach((e) => {
      if (e.from === active) s.add(e.to);
      if (e.to === active) s.add(e.from);
    });
    return s;
  }, [active, edges]);

  return (
    <div className="network-graph relative w-full min-w-0 overflow-hidden rounded-lg grid-bg" style={{ height }}>
      <svg viewBox={viewBox} className="h-full w-full transition-all duration-700" preserveAspectRatio="xMidYMid meet">
        <defs>
          <filter id="networkGlow" x="-80%" y="-80%" width="260%" height="260%">
            <feGaussianBlur stdDeviation="1.4" result="blur" />
            <feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge>
          </filter>
          <radialGradient id="coreGlow">
            <stop offset="0" stopColor="#78a7ff" stopOpacity=".75" />
            <stop offset=".4" stopColor="#5a8cff" stopOpacity=".18" />
            <stop offset="1" stopColor="#5a8cff" stopOpacity="0" />
          </radialGradient>
          <marker id="arrow" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
            <path d="M0,0 L6,3 L0,6 Z" fill="#243352" />
          </marker>
        </defs>

        <circle cx="50" cy="50" r="26" fill="url(#coreGlow)" className="network-core-glow" />

        {edges.map((e, i) => {
          const from = nodes.find((n) => n.id === e.from)!;
          const to = nodes.find((n) => n.id === e.to)!;
          const isActive = active && (e.from === active || e.to === active);
          return (
            <g key={i}>
              <line
                x1={from.x}
                y1={from.y}
                x2={to.x}
                y2={to.y}
                stroke={isActive ? '#5a8cff' : '#1a2742'}
                strokeWidth={isActive ? 0.5 : 0.25}
                strokeDasharray={e.kind === 'linked' ? '1.5,1' : undefined}
                opacity={active && !isActive ? 0.2 : 1}
                className="transition-all duration-200"
              />
              <circle r="0.65" fill="#b9d0ff" filter="url(#networkGlow)" opacity={active && !isActive ? 0 : 0.9}>
                <animateMotion dur={`${2.8 + (i % 4) * 0.55}s`} begin={`${(i % 5) * -0.6}s`} repeatCount="indefinite" path={`M ${from.x} ${from.y} L ${to.x} ${to.y}`} />
              </circle>
              {showLabels && !compact && (
                <text
                  x={(from.x + to.x) / 2}
                  y={(from.y + to.y) / 2}
                  fontSize="1.6"
                  fill="#52648a"
                  textAnchor="middle"
                  className="network-label select-none pointer-events-none"
                >
                  {e.label ?? e.kind.toUpperCase()}
                </text>
              )}
            </g>
          );
        })}

        {nodes.map((n) => {
          const meta = ENTITY_TYPE_META[n.type];
          const r = n.type === 'person' ? (compact ? 4.5 : 6.2) : (compact ? 2.4 : n.risk === 'critical' ? 3.2 : 2.8);
          const isActive = active === n.id;
          const isConnected = connected.has(n.id);
          const dim = active && !isConnected;
          const Icon = ICONS[n.type];
          return (
            <g
              key={n.id}
              transform={`translate(${n.x}, ${n.y})`}
              className="cursor-pointer"
              onMouseEnter={() => setHover(n.id)}
              onMouseLeave={() => setHover(null)}
              onClick={() => onSelect?.(n.id)}
              opacity={dim ? 0.25 : 1}
            >
              {isActive && (
                <>
                  <circle r={r + 1.6} fill="none" stroke="#5a8cff" strokeWidth="0.4" className="animate-pulse-soft" />
                  <circle r={r + 3.2} fill="none" stroke="#5a8cff" strokeWidth="0.15" strokeDasharray="1 1.5" className="network-orbit" />
                </>
              )}
              {n.risk === 'critical' && <circle r={r + 2.5} fill="none" stroke={RISK_FILL[n.risk]} strokeWidth="0.25" opacity=".35" className="network-risk-pulse" />}
              <circle
                r={r}
                fill={RISK_FILL[n.risk]}
                fillOpacity={isActive ? 0.35 : 0.18}
                stroke={RISK_FILL[n.risk]}
                strokeWidth={isActive ? 0.5 : 0.3}
                className="transition-all duration-200"
              />
              {n.type === 'person' ? <><clipPath id={`portrait-clip-${n.id}`}><circle r={r - 0.35} /></clipPath><image href={PORTRAITS[Math.abs(Math.round(n.x + n.y)) % PORTRAITS.length]} x={-r + 0.35} y={-r + 0.35} width={(r - 0.35) * 2} height={(r - 0.35) * 2} preserveAspectRatio="xMidYMid slice" clipPath={`url(#portrait-clip-${n.id})`} className="pointer-events-none" /><circle r={r - 0.35} fill="none" stroke="#d9f7fb" strokeOpacity=".7" strokeWidth=".35" /> </> : <foreignObject x={-1.4} y={-1.4} width="2.8" height="2.8" className="pointer-events-none"><div className="w-full h-full flex items-center justify-center"><Icon className="w-2 h-2 text-white" /></div></foreignObject>}
              {showLabels && !compact && (
                <>
                <text
                  y={r + 2.5}
                  fontSize="2"
                  fill={isActive ? '#c7d2e4' : '#9fb0cc'}
                  textAnchor="middle"
                  className="select-none pointer-events-none font-medium"
                >
                  {n.type === 'person' ? n.label : `${meta.label}: ${n.label}`}
                </text>
                <text y={r + 4.4} fontSize="1.45" fill={RISK_FILL[n.risk]} textAnchor="middle" className="network-label select-none pointer-events-none" letterSpacing=".12">{n.type.toUpperCase()} · {meta.label}</text>
                </>
              )}
            </g>
          );
        })}
      </svg>

      <div className="absolute bottom-2 left-3 flex flex-wrap gap-3 text-[10px] text-slatey-400">
        {Object.entries(ENTITY_TYPE_META).map(([k, m]) => {
          const Icon = ICONS[k as EntityType];
          const typeColors: Record<EntityType, string> = {
            person: '#5a8cff',
            phone: '#22d3ee',
            device: '#9fb0cc',
            ip: '#f59e0b',
            bank: '#10b981',
            social: '#ec4899',
          };
          return (
            <span key={k} className="flex items-center gap-1">
              <Icon className="w-3 h-3" style={{ color: typeColors[k as EntityType] }} />
              {m.label}
            </span>
          );
        })}
      </div>
    </div>
  );
}

export function NetworkLegend() {
  return (
    <div className="flex flex-wrap items-center gap-4 text-xs text-slatey-400">
      {Object.entries(RISK_FILL).map(([k, c]) => (
        <span key={k} className="flex items-center gap-1.5 capitalize">
          <span className="w-2.5 h-2.5 rounded-full" style={{ background: c, opacity: 0.6 }} />
          {k}
        </span>
      ))}
    </div>
  );
}

export type { GraphNode };
