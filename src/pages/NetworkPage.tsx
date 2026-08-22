import { useState } from 'react';
import { ENTITIES, ENTITY_TYPE_META, entityById, type Entity, type EntityType } from '@/data/mockData';
import { PageHeader, Card, RiskChip, RiskShield, EntityTypeChip, DemoBanner } from '@/components/ui';
import { ENTITY_ICONS } from '@/components/ui';
import { NetworkGraph, NetworkLegend } from '@/components/NetworkGraph';
import { EntityDrawer } from '@/components/EntityDrawer';
import { Network, Search, ZoomIn, ZoomOut, RotateCcw, Filter, Maximize2 } from 'lucide-react';

export function NetworkPage() {
  const [selected, setSelected] = useState<Entity | null>(null);
  const [filter, setFilter] = useState<EntityType[]>([]);
  const [q, setQ] = useState('');

  const filteredEntities = ENTITIES.filter((e) => {
    if (q && !e.label.toLowerCase().includes(q.toLowerCase())) return false;
    return true;
  });

  return (
    <div>
      <PageHeader
        title="Network Analysis"
        subtitle="Full-screen relationship graph across all entity types"
        actions={<DemoBanner />}
      />

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-4">
        {/* Controls + graph */}
        <div className="lg:col-span-3 space-y-3">
          <Card className="p-3">
            <div className="flex flex-wrap items-center gap-2">
              <div className="relative flex-1 min-w-[200px]">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slatey-500" />
                <input
                  value={q}
                  onChange={(e) => setQ(e.target.value)}
                  placeholder="Search entity..."
                  className="input w-full pl-10 py-2"
                />
              </div>
              <div className="flex items-center gap-1">
                <button className="btn-ghost p-2" title="Zoom in"><ZoomIn className="w-4 h-4" /></button>
                <button className="btn-ghost p-2" title="Zoom out"><ZoomOut className="w-4 h-4" /></button>
                <button onClick={() => setFilter([])} className="btn-ghost p-2" title="Reset"><RotateCcw className="w-4 h-4" /></button>
                <button className="btn-ghost p-2" title="Expand"><Maximize2 className="w-4 h-4" /></button>
              </div>
            </div>
            <div className="flex flex-wrap items-center gap-1.5 mt-3 pt-3 border-t border-ink-700/60">
              <span className="text-xs text-slatey-500 flex items-center gap-1 mr-1"><Filter className="w-3 h-3" /> Filter:</span>
              {(Object.keys(ENTITY_TYPE_META) as EntityType[]).map((t) => {
                const meta = ENTITY_TYPE_META[t];
                const Icon = ENTITY_ICONS[t];
                const active = filter.length === 0 || filter.includes(t);
                return (
                  <button
                    key={t}
                    onClick={() => {
                      if (filter.includes(t)) setFilter(filter.filter((x) => x !== t));
                      else setFilter([...filter, t]);
                    }}
                    className={`chip border transition-all ${active ? `${meta.color} bg-ink-700/60 border-ink-500` : 'text-slatey-600 bg-ink-800 border-ink-700'}`}
                  >
                    <Icon className="w-3 h-3" />
                    {meta.label}
                  </button>
                );
              })}
            </div>
          </Card>

          <Card className="p-4">
            <NetworkGraph
              height={620}
              filterTypes={filter.length ? filter : undefined}
              onSelect={(id) => setSelected(entityById(id) ?? null)}
            />
            <div className="mt-3 pt-3 border-t border-ink-700/60">
              <NetworkLegend />
            </div>
          </Card>
        </div>

        {/* Side panel */}
        <Card className="p-4 h-fit sticky top-20">
          <h3 className="text-sm font-semibold text-slatey-100 uppercase tracking-wider mb-3">Entity List</h3>
          <div className="space-y-1.5 max-h-[640px] overflow-y-auto">
            {filteredEntities.map((e) => {
              const Icon = ENTITY_ICONS[e.type];
              const meta = ENTITY_TYPE_META[e.type];
              return (
                <button
                  key={e.id}
                  onClick={() => setSelected(e)}
                  className={`w-full flex items-center gap-2.5 p-2.5 rounded-lg border transition-colors text-left ${
                    selected?.id === e.id ? 'bg-brand-500/10 border-brand-500/40' : 'border-transparent hover:bg-ink-800'
                  }`}
                >
                  <Icon className={`w-4 h-4 ${meta.color} shrink-0`} />
                  <div className="flex-1 min-w-0">
                    <p className="text-sm text-slatey-100 truncate">{e.label}</p>
                    <p className="text-[10px] text-slatey-500">{meta.label}</p>
                  </div>
                  <RiskShield risk={e.risk} />
                </button>
              );
            })}
          </div>
        </Card>
      </div>

      {selected && <EntityDrawer entity={selected} onClose={() => setSelected(null)} />}
    </div>
  );
}
