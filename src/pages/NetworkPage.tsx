import { useState } from 'react';
import { ENTITIES, ENTITY_TYPE_META, entityById, type Entity, type EntityType } from '@/data/mockData';
import { PageHeader, Card, RiskShield, DemoBanner } from '@/components/ui';
import { ENTITY_ICONS } from '@/components/ui';
import { NetworkGraph, NetworkLegend } from '@/components/NetworkGraph';
import { EntityDrawer } from '@/components/EntityDrawer';
import { Network, Search, ZoomIn, ZoomOut, RotateCcw, Filter, Maximize2 } from 'lucide-react';

const ENTITY_HELP: Record<EntityType, string> = {
  person: 'People and suspects identified in the investigation',
  phone: 'Phone numbers and communication endpoints',
  device: 'IMEI-linked phones, computers, and hardware',
  ip: 'IP addresses, sessions, and network infrastructure',
  bank: 'Accounts, wallets, and financial instruments',
  social: 'Social handles, profiles, and digital identities',
};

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
        <div className="lg:col-span-3 space-y-3">
          <Card className="network-control-panel p-3">
            <div className="mb-3 flex items-start justify-between gap-3"><div><p className="text-[10px] font-semibold uppercase tracking-[.18em] text-brand-300">Graph intelligence</p><p className="mt-1 text-xs text-slatey-500">Select an entity type to isolate its relationships and connected evidence.</p></div><span className="hidden rounded border border-success-500/25 bg-success-500/10 px-2 py-1 text-[9px] text-success-300 sm:block">LIVE DATASET</span></div>
            <div className="flex flex-wrap items-center gap-2">
              <div className="relative flex-1 min-w-[200px]">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slatey-500" />
                <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search entity..." className="input w-full pl-10 py-2" />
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
                const count = ENTITIES.filter((entity) => entity.type === t).length;
                return <button key={t} title={ENTITY_HELP[t]} onClick={() => { if (filter.includes(t)) setFilter(filter.filter((x) => x !== t)); else setFilter([...filter, t]); }} className={`group flex min-w-[108px] flex-1 items-center gap-1.5 rounded-lg border px-2 py-1.5 text-left transition-all ${active ? `${meta.color} border-brand-500/35 bg-brand-500/10` : 'border-ink-700 bg-ink-800/60 text-slatey-600'}`}><Icon className="h-3.5 w-3.5 shrink-0" /><span className="min-w-0 flex-1 truncate text-[10px]">{meta.label}</span><span className="rounded bg-ink-950/50 px-1.5 text-[9px] text-slatey-400">{count}</span></button>;
              })}
            </div>
          </Card>

          <Card className="network-visual-panel p-3 sm:p-4">
            <div className="mb-3 flex flex-wrap items-center justify-between gap-2"><div><p className="text-[10px] uppercase tracking-[.16em] text-slatey-500">Relationship matrix</p><p className="mt-1 text-xs text-slatey-400">Lines represent ownership, calls, transactions, sessions, and linked identities.</p></div><span className="text-[10px] text-brand-300">{filter.length ? `${filter.length} FILTERS ACTIVE` : 'ALL ENTITIES'}</span></div>
            <NetworkGraph height={620} filterTypes={filter.length ? filter : undefined} onSelect={(id) => setSelected(entityById(id) ?? null)} />
            <div className="mt-3 pt-3 border-t border-ink-700/60"><NetworkLegend /></div>
          </Card>
        </div>

        <Card className="p-4 h-fit sticky top-20">
          <div className="mb-3 flex items-center justify-between"><div><h3 className="text-sm font-semibold text-slatey-100 uppercase tracking-wider">Entity List</h3><p className="mt-1 text-[10px] text-slatey-500">{filteredEntities.length} entities in view</p></div><Network className="h-4 w-4 text-brand-300" /></div>
          <div className="space-y-1.5 max-h-[640px] overflow-y-auto">
            {filteredEntities.map((e) => {
              const Icon = ENTITY_ICONS[e.type];
              const meta = ENTITY_TYPE_META[e.type];
              return <button key={e.id} onClick={() => setSelected(e)} className={`w-full flex items-center gap-2.5 p-2.5 rounded-lg border transition-colors text-left ${selected?.id === e.id ? 'bg-brand-500/10 border-brand-500/40' : 'border-transparent hover:bg-ink-800'}`}><Icon className={`w-4 h-4 ${meta.color} shrink-0`} /><div className="flex-1 min-w-0"><p className="text-sm text-slatey-100 truncate">{e.label}</p><p className="text-[10px] text-slatey-500">{meta.label}</p></div><RiskShield risk={e.risk} /></button>;
            })}
          </div>
        </Card>
      </div>

      {selected && <EntityDrawer entity={selected} onClose={() => setSelected(null)} />}
    </div>
  );
}
