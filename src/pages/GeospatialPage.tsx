import { useState } from 'react';
import { LOCATIONS, ENTITIES, type LocationPoint } from '@/data/mockData';
import { PageHeader, Card, SectionTitle, DemoBanner } from '@/components/ui';
import { MapView } from '@/components/MapView';
import { Map as MapIcon, Calendar, Filter, Radio, Globe, ArrowLeftRight, AtSign, MapPin } from 'lucide-react';

const SOURCE_FILTERS = [
  { key: 'cell', label: 'Cell tower', icon: Radio, color: '#5a8cff' },
  { key: 'ip', label: 'IP-derived', icon: Globe, color: '#f59e0b' },
  { key: 'txn', label: 'Transaction', icon: ArrowLeftRight, color: '#10b981' },
  { key: 'social', label: 'Social geo-tag', icon: AtSign, color: '#ec4899' },
] as const;

export function GeospatialPage() {
  const [selected, setSelected] = useState<LocationPoint | null>(null);
  const [sources, setSources] = useState<string[]>([]);
  const [from, setFrom] = useState('');
  const [to, setTo] = useState('');

  const filtered = LOCATIONS.filter((p) => {
    if (sources.length && !sources.includes(p.source)) return false;
    if (from && new Date(p.time) < new Date(from)) return false;
    if (to && new Date(p.time) > new Date(to + 'T23:59:59')) return false;
    return true;
  });

  return (
    <div>
      <PageHeader
        title="Geospatial Analysis"
        subtitle="Cell-tower, IP, transaction and social-derived locations with movement paths"
        actions={<DemoBanner />}
      />

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-4">
        {/* Filters + map */}
        <div className="lg:col-span-3 space-y-3">
          <Card className="p-3">
            <div className="flex flex-wrap items-end gap-3">
              <div>
                <label className="text-xs text-slatey-400 block mb-1 flex items-center gap-1"><Calendar className="w-3 h-3" /> From</label>
                <input type="datetime-local" value={from} onChange={(e) => setFrom(e.target.value)} className="input" />
              </div>
              <div>
                <label className="text-xs text-slatey-400 block mb-1 flex items-center gap-1"><Calendar className="w-3 h-3" /> To</label>
                <input type="datetime-local" value={to} onChange={(e) => setTo(e.target.value)} className="input" />
              </div>
              <div className="flex-1">
                <label className="text-xs text-slatey-400 block mb-1 flex items-center gap-1"><Filter className="w-3 h-3" /> Location type</label>
                <div className="flex flex-wrap gap-1.5">
                  {SOURCE_FILTERS.map((s) => {
                    const active = sources.length === 0 || sources.includes(s.key);
                    return (
                      <button
                        key={s.key}
                        onClick={() => {
                          if (sources.includes(s.key)) setSources(sources.filter((x) => x !== s.key));
                          else setSources([...sources, s.key]);
                        }}
                        className={`chip border transition-all ${active ? 'text-slatey-200 bg-ink-700/60 border-ink-500' : 'text-slatey-600 bg-ink-800 border-ink-700'}`}
                      >
                        <s.icon className="w-3 h-3" style={{ color: s.color }} />
                        {s.label}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </Card>

          <Card className="p-4">
            <MapView points={filtered} height={560} selectedId={selected?.id} onSelect={setSelected} />
          </Card>
        </div>

        {/* Side panel */}
        <Card className="p-4 h-fit sticky top-20">
          <SectionTitle icon={MapPin}>Location Detail</SectionTitle>
          {selected ? (
            <div className="space-y-3 animate-fade-in">
              <div>
                <p className="text-xs text-slatey-500 uppercase tracking-wider">Label</p>
                <p className="text-sm text-slatey-100 mt-0.5">{selected.label}</p>
              </div>
              <div>
                <p className="text-xs text-slatey-500 uppercase tracking-wider">Coordinates</p>
                <p className="text-sm text-slatey-100 mt-0.5 font-mono">{selected.lat.toFixed(4)}, {selected.lng.toFixed(4)}</p>
              </div>
              <div>
                <p className="text-xs text-slatey-500 uppercase tracking-wider">Source</p>
                <p className="text-sm text-slatey-100 mt-0.5 capitalize">{selected.source}</p>
              </div>
              <div>
                <p className="text-xs text-slatey-500 uppercase tracking-wider">Accuracy</p>
                <p className="text-sm text-slatey-100 mt-0.5">±{selected.accuracy}m</p>
              </div>
              <div>
                <p className="text-xs text-slatey-500 uppercase tracking-wider">Time</p>
                <p className="text-sm text-slatey-100 mt-0.5 font-mono">{new Date(selected.time).toLocaleString('en-US', { dateStyle: 'medium', timeStyle: 'short' })}</p>
              </div>
              <div>
                <p className="text-xs text-slatey-500 uppercase tracking-wider">Entity</p>
                <p className="text-sm text-brand-300 mt-0.5 font-mono">{selected.entityId}</p>
              </div>
            </div>
          ) : (
            <p className="text-sm text-slatey-500 py-8 text-center">Select a location point to view details.</p>
          )}

          <div className="mt-4 pt-4 border-t border-ink-700/60">
            <h4 className="text-xs font-semibold text-slatey-400 uppercase tracking-wider mb-2">All Locations ({filtered.length})</h4>
            <div className="space-y-1.5 max-h-72 overflow-y-auto">
              {filtered.map((p) => (
                <button
                  key={p.id}
                  onClick={() => setSelected(p)}
                  className={`w-full flex items-center gap-2 p-2 rounded-lg text-left transition-colors ${selected?.id === p.id ? 'bg-brand-500/10' : 'hover:bg-ink-800'}`}
                >
                  <MapPin className="w-3.5 h-3.5 text-slatey-500 shrink-0" />
                  <div className="flex-1 min-w-0">
                    <p className="text-xs text-slatey-100 truncate">{p.label}</p>
                    <p className="text-[10px] text-slatey-500">{new Date(p.time).toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: true })}</p>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}
