import { type Entity, entityById, ENTITIES, ENTITY_TYPE_META } from '@/data/mockData';
import { ENTITY_ICONS, RiskChip, RiskShield } from './ui';
import { X, Phone, Globe, Landmark, AtSign, Smartphone, MapPin, Clock, Network, ArrowLeftRight, FileText } from 'lucide-react';
import { type LucideIcon } from 'lucide-react';

interface Props {
  entity: Entity;
  onClose: () => void;
  onAction?: (action: string) => void;
}

export function EntityDrawer({ entity, onClose, onAction }: Props) {
  const Icon = ENTITY_ICONS[entity.type];
  const meta = ENTITY_TYPE_META[entity.type];

  // Find related entities from the graph edges
  const related = ENTITIES.filter(
    (e) => e.id !== entity.id && e.type !== entity.type,
  ).slice(0, 6);

  const actions: { label: string; icon: LucideIcon }[] = [
    { label: 'View Timeline', icon: Clock },
    { label: 'View Network', icon: Network },
    { label: 'View Transactions', icon: ArrowLeftRight },
    { label: 'View Locations', icon: MapPin },
  ];

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={onClose} />
      <div className="relative w-full max-w-md bg-ink-850 border-l border-ink-700 shadow-2xl overflow-y-auto animate-slide-in-right">
        {/* Header */}
        <div className="sticky top-0 z-10 bg-ink-850/95 backdrop-blur border-b border-ink-700 px-5 py-4">
          <div className="flex items-start justify-between">
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 rounded-lg bg-ink-700 border border-ink-600 flex items-center justify-center">
                <Icon className={`w-5 h-5 ${meta.color}`} />
              </div>
              <div>
                <h2 className="text-lg font-semibold text-slatey-50">{entity.label}</h2>
                {entity.sublabel && <p className="text-sm text-slatey-400">{entity.sublabel}</p>}
              </div>
            </div>
            <button onClick={onClose} className="btn-ghost p-1.5 -mr-1">
              <X className="w-4 h-4" />
            </button>
          </div>
          <div className="flex items-center gap-2 mt-3">
            <RiskShield risk={entity.risk} />
            <RiskChip risk={entity.risk} />
            <span className="text-xs text-slatey-500">{meta.label}</span>
          </div>
        </div>

        {/* Action buttons */}
        <div className="px-5 py-4 border-b border-ink-700/60">
          <div className="grid grid-cols-2 gap-2">
            {actions.map((a) => (
              <button
                key={a.label}
                onClick={() => onAction?.(a.label)}
                className="btn-outline justify-start text-xs"
              >
                <a.icon className="w-3.5 h-3.5" />
                {a.label}
              </button>
            ))}
          </div>
        </div>

        {/* Attributes */}
        <div className="px-5 py-4 border-b border-ink-700/60">
          <h3 className="text-xs font-semibold text-slatey-400 uppercase tracking-wider mb-3">Attributes</h3>
          <dl className="space-y-2.5">
            {Object.entries(entity.meta).map(([k, v]) => (
              <div key={k} className="flex justify-between gap-3 text-sm">
                <dt className="text-slatey-400 shrink-0">{k}</dt>
                <dd className="text-slatey-100 text-right font-mono text-xs">{v}</dd>
              </div>
            ))}
          </dl>
        </div>

        {/* Linked entities */}
        <div className="px-5 py-4 border-b border-ink-700/60">
          <h3 className="text-xs font-semibold text-slatey-400 uppercase tracking-wider mb-3">
            Linked Entities
          </h3>
          <div className="space-y-2">
            {related.map((r) => {
              const RIcon = ENTITY_ICONS[r.type];
              const rmeta = ENTITY_TYPE_META[r.type];
              return (
                <div key={r.id} className="flex items-center gap-2.5 p-2 rounded-lg hover:bg-ink-700/40 transition-colors">
                  <RIcon className={`w-4 h-4 ${rmeta.color} shrink-0`} />
                  <div className="flex-1 min-w-0">
                    <p className="text-sm text-slatey-100 truncate">{r.label}</p>
                    <p className="text-xs text-slatey-500">{rmeta.label}</p>
                  </div>
                  <RiskShield risk={r.risk} />
                </div>
              );
            })}
          </div>
        </div>

        {/* Quick stats by type */}
        <div className="px-5 py-4">
          <h3 className="text-xs font-semibold text-slatey-400 uppercase tracking-wider mb-3">
            Cross-Domain Footprint
          </h3>
          <div className="grid grid-cols-3 gap-2">
            {[
              { icon: Phone, label: 'Phones', val: 2 },
              { icon: Smartphone, label: 'Devices', val: 1 },
              { icon: Globe, label: 'IPs', val: 2 },
              { icon: Landmark, label: 'Accounts', val: 2 },
              { icon: AtSign, label: 'Social', val: 1 },
              { icon: MapPin, label: 'Locations', val: 4 },
            ].map((s) => (
              <div key={s.label} className="rounded-lg bg-ink-800 border border-ink-700 p-2.5 text-center">
                <s.icon className="w-4 h-4 text-slatey-400 mx-auto mb-1" />
                <p className="text-lg font-semibold text-slatey-100">{s.val}</p>
                <p className="text-[10px] text-slatey-500">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export function useEntityDrawer() {
  // Hook placeholder for future state lifting; components manage their own selected state.
  return null;
}
