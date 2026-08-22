import { useState } from 'react';
import { ALERTS, entityById, type Severity } from '@/data/mockData';
import { PageHeader, Card, SectionTitle, SeverityChip, StatusChip, DemoBanner, EmptyState } from '@/components/ui';
import { ENTITY_ICONS } from '@/components/ui';
import { Bell, Search, Filter, AlertTriangle, FolderKanban, Eye, ArrowRight, X } from 'lucide-react';

const SEVERITIES: (Severity | 'all')[] = ['all', 'HIGH', 'MEDIUM', 'LOW'];

export function AlertsPage() {
  const [q, setQ] = useState('');
  const [sev, setSev] = useState<Severity | 'all'>('all');
  const [status, setStatus] = useState<string>('all');
  const [selected, setSelected] = useState<string | null>(null);

  const filtered = ALERTS.filter((a) => {
    if (q && !a.type.toLowerCase().includes(q.toLowerCase()) && !a.reason.toLowerCase().includes(q.toLowerCase())) return false;
    if (sev !== 'all' && a.severity !== sev) return false;
    if (status !== 'all' && a.status !== status) return false;
    return true;
  });

  const selectedAlert = ALERTS.find((a) => a.id === selected);

  return (
    <div>
      <PageHeader
        title="Alert Center"
        subtitle="Anomaly-driven alerts with cross-domain explanations"
        actions={<DemoBanner />}
      />

      {/* KPI strip */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-4">
        {[
          { label: 'High severity', val: ALERTS.filter((a) => a.severity === 'HIGH').length, color: 'text-danger-400' },
          { label: 'Medium severity', val: ALERTS.filter((a) => a.severity === 'MEDIUM').length, color: 'text-warning-400' },
          { label: 'Low severity', val: ALERTS.filter((a) => a.severity === 'LOW').length, color: 'text-accent-400' },
          { label: 'Unreviewed', val: ALERTS.filter((a) => a.status === 'new').length, color: 'text-slatey-100' },
        ].map((k) => (
          <Card key={k.label} className="p-4">
            <p className={`text-2xl font-semibold ${k.color}`}>{k.val}</p>
            <p className="text-xs text-slatey-400 mt-0.5">{k.label}</p>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {/* Alert list */}
        <div className="lg:col-span-2 space-y-3">
          {/* Filters */}
          <Card className="p-3">
            <div className="flex flex-wrap items-center gap-2">
              <div className="relative flex-1 min-w-[200px]">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slatey-500" />
                <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search alerts..." className="input w-full pl-10" />
              </div>
              <div className="flex items-center gap-1">
                {SEVERITIES.map((s) => (
                  <button
                    key={s}
                    onClick={() => setSev(s)}
                    className={`px-2.5 py-1.5 rounded-md text-xs font-medium border transition-colors ${sev === s ? 'tab-active' : 'tab-idle border-ink-700'}`}
                  >
                    {s === 'all' ? 'All' : s}
                  </button>
                ))}
              </div>
            </div>
          </Card>

          {filtered.map((a) => (
            <Card key={a.id} hover className="p-4 cursor-pointer" >
              <div onClick={() => setSelected(a.id)}>
                <div className="flex items-start gap-3">
                  <SeverityChip severity={a.severity} />
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between gap-2">
                      <p className="text-sm font-semibold text-slatey-100">{a.type}</p>
                      <span className="text-xs text-slatey-500 font-mono shrink-0">{a.id}</span>
                    </div>
                    <p className="text-sm text-slatey-300 mt-1.5">{a.reason}</p>
                    <div className="flex items-center gap-2 mt-3 flex-wrap">
                      {a.entities.map((eid) => {
                        const e = entityById(eid);
                        if (!e) return null;
                        const Icon = ENTITY_ICONS[e.type];
                        return (
                          <span key={eid} className="chip text-slatey-300 bg-ink-700/40 border border-ink-600 text-[10px]">
                            <Icon className="w-3 h-3" /> {e.label}
                          </span>
                        );
                      })}
                    </div>
                    <div className="flex items-center justify-between gap-2 mt-3 pt-3 border-t border-ink-700/60">
                      <div className="flex items-center gap-2">
                        <StatusChip status={a.status} />
                        <span className="text-xs text-slatey-500">{new Date(a.timestamp).toLocaleString('en-US', { dateStyle: 'medium', timeStyle: 'short' })}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <button className="btn-ghost text-xs px-2 py-1"><Eye className="w-3.5 h-3.5" /> Investigate</button>
                        <button className="btn-ghost text-xs px-2 py-1"><FolderKanban className="w-3.5 h-3.5" /> Assign</button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </Card>
          ))}
          {filtered.length === 0 && <Card className="p-4"><EmptyState icon={Bell} title="No alerts match your filters" /></Card>}
        </div>

        {/* Detail panel */}
        <Card className="p-4 h-fit sticky top-20">
          <SectionTitle icon={AlertTriangle}>Alert Detail</SectionTitle>
          {selectedAlert ? (
            <div className="space-y-3 animate-fade-in">
              <SeverityChip severity={selectedAlert.severity} />
              <div>
                <p className="text-xs text-slatey-500 uppercase tracking-wider">Type</p>
                <p className="text-sm text-slatey-100 mt-0.5">{selectedAlert.type}</p>
              </div>
              <div>
                <p className="text-xs text-slatey-500 uppercase tracking-wider">Reason for detection</p>
                <p className="text-sm text-slatey-300 mt-0.5">{selectedAlert.reason}</p>
              </div>
              <div>
                <p className="text-xs text-slatey-500 uppercase tracking-wider">Related entities</p>
                <div className="flex flex-wrap gap-1.5 mt-1">
                  {selectedAlert.entities.map((eid) => {
                    const e = entityById(eid);
                    if (!e) return null;
                    const Icon = ENTITY_ICONS[e.type];
                    return (
                      <span key={eid} className="chip text-slatey-300 bg-ink-700/40 border border-ink-600 text-[10px]">
                        <Icon className="w-3 h-3" /> {e.label}
                      </span>
                    );
                  })}
                </div>
              </div>
              <div>
                <p className="text-xs text-slatey-500 uppercase tracking-wider">Status</p>
                <div className="mt-1"><StatusChip status={selectedAlert.status} /></div>
              </div>
              <div>
                <p className="text-xs text-slatey-500 uppercase tracking-wider">Timestamp</p>
                <p className="text-sm text-slatey-100 mt-0.5 font-mono">{new Date(selectedAlert.timestamp).toLocaleString('en-US', { dateStyle: 'medium', timeStyle: 'short' })}</p>
              </div>
              <div className="pt-3 border-t border-ink-700/60 space-y-2">
                <button className="btn-primary w-full justify-center text-xs">Investigate</button>
                <button className="btn-outline w-full justify-center text-xs">Mark Reviewed</button>
                <button className="btn-outline w-full justify-center text-xs">Assign to Case</button>
                <button className="btn-ghost w-full justify-center text-xs">View Related Entities <ArrowRight className="w-3.5 h-3.5" /></button>
              </div>
            </div>
          ) : (
            <p className="text-sm text-slatey-500 py-8 text-center">Select an alert to view full details and actions.</p>
          )}
        </Card>
      </div>
    </div>
  );
}
