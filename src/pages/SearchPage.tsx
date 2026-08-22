import { useState, useMemo } from 'react';
import { ENTITIES, CASES, ENTITY_TYPE_META, type EntityType } from '@/data/mockData';
import { PageHeader, Card, SectionTitle, RiskChip, RiskShield, DemoBanner, EmptyState } from '@/components/ui';
import { ENTITY_ICONS } from '@/components/ui';
import { ScanSearch, Search, ChevronRight, FolderKanban } from 'lucide-react';

const GROUPS: { type: EntityType; label: string }[] = [
  { type: 'person', label: 'People' },
  { type: 'phone', label: 'Phones' },
  { type: 'device', label: 'Devices' },
  { type: 'bank', label: 'Accounts' },
  { type: 'ip', label: 'IP Addresses' },
  { type: 'social', label: 'Social Accounts' },
];

export function SearchPage({ initialQuery = '' }: { initialQuery?: string }) {
  const [q, setQ] = useState(initialQuery);
  const [type, setType] = useState<EntityType | 'all'>('all');

  const results = useMemo(() => {
    if (!q.trim()) return [];
    const ql = q.toLowerCase();
    return ENTITIES.filter((e) => {
      if (type !== 'all' && e.type !== type) return false;
      return (
        e.label.toLowerCase().includes(ql) ||
        e.sublabel?.toLowerCase().includes(ql) ||
        Object.values(e.meta).some((v) => v.toLowerCase().includes(ql))
      );
    });
  }, [q, type]);

  const grouped = GROUPS.map((g) => ({
    ...g,
    items: results.filter((r) => r.type === g.type),
  })).filter((g) => g.items.length > 0);

  const caseResults = q.trim()
    ? CASES.filter((c) => c.name.toLowerCase().includes(q.toLowerCase()) || c.id.toLowerCase().includes(q.toLowerCase()))
    : [];

  return (
    <div>
      <PageHeader
        title="Advanced Search"
        subtitle="Search across phone numbers, accounts, IPs, IMEI/IMSI, aliases and social handles"
        actions={<DemoBanner />}
      />

      <Card className="p-4 mb-4">
        <div className="relative">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-5 h-5 text-slatey-500" />
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            autoFocus
            placeholder="Search phone number, account number, IP address, IMEI, IMSI, alias or social handle..."
            className="input w-full pl-11 pr-4 py-3 text-base"
          />
        </div>
        <div className="flex flex-wrap items-center gap-1.5 mt-3">
          <button
            onClick={() => setType('all')}
            className={`px-2.5 py-1.5 rounded-md text-xs font-medium border transition-colors ${type === 'all' ? 'tab-active' : 'tab-idle border-ink-700'}`}
          >
            All types
          </button>
          {GROUPS.map((g) => {
            const Icon = ENTITY_ICONS[g.type];
            return (
              <button
                key={g.type}
                onClick={() => setType(g.type)}
                className={`px-2.5 py-1.5 rounded-md text-xs font-medium border transition-colors flex items-center gap-1.5 ${type === g.type ? 'tab-active' : 'tab-idle border-ink-700'}`}
              >
                <Icon className="w-3.5 h-3.5" />
                {g.label}
              </button>
            );
          })}
        </div>
      </Card>

      {!q.trim() && (
        <Card className="p-4">
          <EmptyState icon={ScanSearch} title="Start typing to search across all data domains" hint="Try a phone number, IMEI, bank account, IP address or social handle" />
        </Card>
      )}

      {q.trim() && results.length === 0 && caseResults.length === 0 && (
        <Card className="p-4">
          <EmptyState icon={Search} title={`No results for "${q}"`} hint="Try a different identifier or alias" />
        </Card>
      )}

      <div className="space-y-4">
        {grouped.map((g) => {
          const Icon = ENTITY_ICONS[g.type];
          const meta = ENTITY_TYPE_META[g.type];
          return (
            <Card key={g.type} className="p-4">
              <SectionTitle icon={Icon}>{g.label} <span className="text-slatey-500 normal-case font-normal">({g.items.length})</span></SectionTitle>
              <div className="space-y-1.5">
                {g.items.map((e) => (
                  <button
                    key={e.id}
                    className="w-full flex items-center gap-3 p-2.5 rounded-lg hover:bg-ink-800 transition-colors text-left group"
                  >
                    <div className="w-9 h-9 rounded-lg bg-ink-700 border border-ink-600 flex items-center justify-center shrink-0">
                      <Icon className={`w-4.5 h-4.5 ${meta.color}`} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm text-slatey-100 font-medium truncate">{e.label}</p>
                      <p className="text-xs text-slatey-500 truncate">
                        {e.sublabel} {Object.values(e.meta).slice(0, 2).join(' · ')}
                      </p>
                    </div>
                    <RiskShield risk={e.risk} />
                    <ChevronRight className="w-4 h-4 text-slatey-600 group-hover:text-slatey-300" />
                  </button>
                ))}
              </div>
            </Card>
          );
        })}

        {caseResults.length > 0 && (
          <Card className="p-4">
            <SectionTitle icon={FolderKanban}>Cases <span className="text-slatey-500 normal-case font-normal">({caseResults.length})</span></SectionTitle>
            <div className="space-y-1.5">
              {caseResults.map((c) => (
                <button key={c.id} className="w-full flex items-center gap-3 p-2.5 rounded-lg hover:bg-ink-800 transition-colors text-left group">
                  <div className="w-9 h-9 rounded-lg bg-ink-700 border border-ink-600 flex items-center justify-center shrink-0">
                    <FolderKanban className="w-4.5 h-4.5 text-brand-300" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm text-slatey-100 font-medium truncate">{c.name}</p>
                    <p className="text-xs text-slatey-500 font-mono">{c.id}</p>
                  </div>
                  <ChevronRight className="w-4 h-4 text-slatey-600 group-hover:text-slatey-300" />
                </button>
              ))}
            </div>
          </Card>
        )}
      </div>
    </div>
  );
}
