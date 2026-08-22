import { useMemo, useState } from 'react';
import { TIMELINE, type TimelineEvent } from '@/data/mockData';
import {
  Phone,
  ArrowLeftRight,
  Globe,
  MapPin,
  AtSign,
  type LucideIcon,
} from 'lucide-react';

const TYPE_META: Record<
  TimelineEvent['type'],
  { icon: LucideIcon; color: string; bg: string; label: string }
> = {
  call: { icon: Phone, color: 'text-accent-400', bg: 'bg-accent-500/15 border-accent-500/30', label: 'Call' },
  transaction: { icon: ArrowLeftRight, color: 'text-success-400', bg: 'bg-success-500/15 border-success-500/30', label: 'Transaction' },
  ip: { icon: Globe, color: 'text-warning-400', bg: 'bg-warning-500/15 border-warning-500/30', label: 'IP Activity' },
  location: { icon: MapPin, color: 'text-brand-300', bg: 'bg-brand-500/15 border-brand-500/30', label: 'Location' },
  social: { icon: AtSign, color: 'text-pink-300', bg: 'bg-pink-500/15 border-pink-500/30', label: 'Social' },
};

const FILTERS: { key: TimelineEvent['type'] | 'all'; label: string }[] = [
  { key: 'all', label: 'All' },
  { key: 'call', label: 'Calls' },
  { key: 'transaction', label: 'Transactions' },
  { key: 'ip', label: 'IP Activity' },
  { key: 'location', label: 'Locations' },
  { key: 'social', label: 'Social Activity' },
];

interface Props {
  events?: TimelineEvent[];
  onSelect?: (e: TimelineEvent) => void;
  height?: 'auto' | number;
  showFilters?: boolean;
  compact?: boolean;
}

export function Timeline({ events = TIMELINE, onSelect, showFilters = true, compact = false }: Props) {
  const [filter, setFilter] = useState<TimelineEvent['type'] | 'all'>('all');
  const [selected, setSelected] = useState<string | null>(null);

  const filtered = useMemo(
    () => (filter === 'all' ? events : events.filter((e) => e.type === filter)),
    [events, filter],
  );

  return (
    <div>
      {showFilters && (
        <div className="flex flex-wrap items-center gap-1.5 mb-4">
          {FILTERS.map((f) => (
            <button
              key={f.key}
              onClick={() => setFilter(f.key)}
              className={`px-2.5 py-1 rounded-md text-xs font-medium border transition-colors ${
                filter === f.key
                  ? 'tab-active'
                  : 'tab-idle border-ink-700'
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>
      )}

      <div className="relative">
        <div className="absolute left-[18px] top-1 bottom-1 w-px bg-gradient-to-b from-ink-600 via-ink-600 to-transparent" />
        <div className="space-y-1">
          {filtered.map((e) => {
            const m = TYPE_META[e.type];
            const Icon = m.icon;
            const isSel = selected === e.id;
            return (
              <div
                key={e.id}
                onClick={() => {
                  setSelected(e.id);
                  onSelect?.(e);
                }}
                className={`group relative flex gap-3 pl-0 pr-3 py-2 rounded-lg cursor-pointer transition-colors ${
                  isSel ? 'bg-ink-700/50' : 'hover:bg-ink-800/50'
                }`}
              >
                <div
                  className={`relative z-10 shrink-0 w-9 h-9 rounded-lg flex items-center justify-center border ${m.bg}`}
                >
                  <Icon className={`w-4 h-4 ${m.color}`} />
                </div>
                <div className="flex-1 min-w-0 pt-0.5">
                  <div className="flex items-baseline justify-between gap-3">
                    <p className="text-sm font-medium text-slatey-100 truncate">{e.title}</p>
                    <span className="text-xs text-slatey-500 font-mono shrink-0">
                      {new Date(e.time).toLocaleTimeString('en-US', {
                        hour: '2-digit',
                        minute: '2-digit',
                        hour12: true,
                      })}
                    </span>
                  </div>
                  {!compact && <p className="text-xs text-slatey-400 mt-0.5">{e.detail}</p>}
                  <div className="flex items-center gap-2 mt-1">
                    <span className={`chip ${m.color} bg-ink-700/40 border border-ink-600 text-[10px]`}>
                      {m.label}
                    </span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

export function AnomalyChart({
  data,
  height = 200,
}: {
  data: { date: string; anomalies: number; alerts: number }[];
  height?: number;
}) {
  const max = Math.max(...data.map((d) => d.anomalies));
  const width = 100;
  const chartH = 70;
  const pad = 4;

  const points = (key: 'anomalies' | 'alerts') =>
    data
      .map((d, i) => {
        const x = pad + (i / (data.length - 1)) * (width - pad * 2);
        const y = chartH - (d[key] / max) * (chartH - 8) - 4;
        return `${x},${y}`;
      })
      .join(' ');

  const area = (key: 'anomalies' | 'alerts') => {
    const pts = data.map((d, i) => {
      const x = pad + (i / (data.length - 1)) * (width - pad * 2);
      const y = chartH - (d[key] / max) * (chartH - 8) - 4;
      return `${x},${y}`;
    });
    return `${pts.join(' ')} ${width - pad},${chartH} ${pad},${chartH}`;
  };

  return (
    <div className="w-full" style={{ height }}>
      <svg viewBox={`0 0 ${width} 100`} className="w-full h-full" preserveAspectRatio="none">
        <defs>
          <linearGradient id="anomGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#5a8cff" stopOpacity="0.35" />
            <stop offset="100%" stopColor="#5a8cff" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="alertGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#ef4444" stopOpacity="0.3" />
            <stop offset="100%" stopColor="#ef4444" stopOpacity="0" />
          </linearGradient>
        </defs>
        {[0.25, 0.5, 0.75].map((g) => (
          <line key={g} x1={pad} x2={width - pad} y1={chartH * g} y2={chartH * g} stroke="#1a2742" strokeWidth="0.2" />
        ))}
        <polygon points={area('anomalies')} fill="url(#anomGrad)" />
        <polygon points={area('alerts')} fill="url(#alertGrad)" />
        <polyline points={points('anomalies')} fill="none" stroke="#5a8cff" strokeWidth="0.6" strokeLinejoin="round" />
        <polyline points={points('alerts')} fill="none" stroke="#ef4444" strokeWidth="0.6" strokeLinejoin="round" />
        {data.map((d, i) => {
          const x = pad + (i / (data.length - 1)) * (width - pad * 2);
          const y = chartH - (d.anomalies / max) * (chartH - 8) - 4;
          return <circle key={i} cx={x} cy={y} r="0.8" fill="#5a8cff" />;
        })}
        {data.map((d, i) => (
          <text key={i} x={pad + (i / (data.length - 1)) * (width - pad * 2)} y={chartH + 6} fontSize="2.4" fill="#6f84a8" textAnchor="middle">
            {d.date}
          </text>
        ))}
      </svg>
      <div className="flex items-center gap-4 mt-1 text-xs">
        <span className="flex items-center gap-1.5 text-slatey-300">
          <span className="w-2 h-2 rounded-full bg-brand-500" /> Anomalies
        </span>
        <span className="flex items-center gap-1.5 text-slatey-300">
          <span className="w-2 h-2 rounded-full bg-danger-500" /> Alerts
        </span>
      </div>
    </div>
  );
}
