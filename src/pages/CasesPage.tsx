import { useState } from 'react';
import { CASES, type CaseRecord } from '@/data/mockData';
import {
  PageHeader,
  Card,
  SectionTitle,
  StatusChip,
  SeverityChip,
  DemoBanner,
  EmptyState,
} from '@/components/ui';
import { NetworkGraph } from '@/components/NetworkGraph';
import { Timeline } from '@/components/Timeline';
import { MapView } from '@/components/MapView';
import {
  Plus,
  Search,
  Archive,
  FolderKanban,
  Users,
  Bell,
  ChevronRight,
  X,
  Network,
  Clock,
  Map as MapIcon,
  FileText,
  Database,
  Upload,
} from 'lucide-react';

const TABS = ['Overview', 'Entities', 'Data Sources', 'Alerts', 'Timeline', 'Network', 'Locations', 'Reports'] as const;
type Tab = (typeof TABS)[number];

export function CasesPage({ onOpenCase }: { onOpenCase?: (c: CaseRecord) => void }) {
  const [q, setQ] = useState('');
  const [status, setStatus] = useState<string>('all');

  const filtered = CASES.filter((c) => {
    if (q && !c.name.toLowerCase().includes(q.toLowerCase()) && !c.id.toLowerCase().includes(q.toLowerCase()))
      return false;
    if (status !== 'all' && c.status !== status) return false;
    return true;
  });

  return (
    <div>
      <PageHeader
        title="Case Management"
        subtitle="All investigation cases across the platform"
        actions={
          <div className="flex items-center gap-2">
            <DemoBanner />
            <button className="btn-primary">
              <Plus className="w-4 h-4" />
              Create Case
            </button>
          </div>
        }
      />

      {/* Filters */}
      <Card className="p-3 mb-4">
        <div className="flex flex-wrap items-center gap-3">
          <div className="relative flex-1 min-w-[240px]">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slatey-500" />
            <input
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Search by case name or ID..."
              className="input w-full pl-10"
            />
          </div>
          <div className="flex items-center gap-1.5">
            {['all', 'active', 'pending', 'closed', 'archived'].map((s) => (
              <button
                key={s}
                onClick={() => setStatus(s)}
                className={`px-2.5 py-1.5 rounded-md text-xs font-medium border transition-colors capitalize ${
                  status === s ? 'tab-active' : 'tab-idle border-ink-700'
                }`}
              >
                {s}
              </button>
            ))}
          </div>
        </div>
      </Card>

      {/* Cases table */}
      <Card className="overflow-hidden">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-ink-700/60 bg-ink-800/40">
              <th className="text-left font-semibold text-slatey-400 uppercase text-xs tracking-wider px-4 py-3">Case</th>
              <th className="text-left font-semibold text-slatey-400 uppercase text-xs tracking-wider px-4 py-3">Status</th>
              <th className="text-left font-semibold text-slatey-400 uppercase text-xs tracking-wider px-4 py-3">Priority</th>
              <th className="text-left font-semibold text-slatey-400 uppercase text-xs tracking-wider px-4 py-3">Investigator</th>
              <th className="text-right font-semibold text-slatey-400 uppercase text-xs tracking-wider px-4 py-3">Entities</th>
              <th className="text-right font-semibold text-slatey-400 uppercase text-xs tracking-wider px-4 py-3">Alerts</th>
              <th className="text-left font-semibold text-slatey-400 uppercase text-xs tracking-wider px-4 py-3">Last Activity</th>
              <th className="px-4 py-3"></th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((c) => (
              <tr
                key={c.id}
                onClick={() => onOpenCase?.(c)}
                className="border-b border-ink-800 hover:bg-ink-800/40 cursor-pointer transition-colors group"
              >
                <td className="px-4 py-3">
                  <div className="flex items-center gap-2.5">
                    <div className="w-8 h-8 rounded-lg bg-ink-700 border border-ink-600 flex items-center justify-center">
                      <FolderKanban className="w-4 h-4 text-brand-300" />
                    </div>
                    <div>
                      <p className="text-slatey-100 font-medium">{c.name}</p>
                      <p className="text-xs text-slatey-500 font-mono">{c.id}</p>
                    </div>
                  </div>
                </td>
                <td className="px-4 py-3"><StatusChip status={c.status} /></td>
                <td className="px-4 py-3"><SeverityChip severity={c.priority} /></td>
                <td className="px-4 py-3 text-slatey-300">{c.investigator}</td>
                <td className="px-4 py-3 text-right text-slatey-200 tabular-nums">{c.entities}</td>
                <td className="px-4 py-3 text-right">
                  <span className="text-slatey-200 tabular-nums">{c.alerts}</span>
                </td>
                <td className="px-4 py-3 text-slatey-400 text-xs">{c.lastActivity}</td>
                <td className="px-4 py-3">
                  <ChevronRight className="w-4 h-4 text-slatey-600 group-hover:text-slatey-300" />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {filtered.length === 0 && <EmptyState title="No cases match your filters" />}
      </Card>
    </div>
  );
}

export function CaseDetailPage({ caseRecord }: { caseRecord: CaseRecord }) {
  const [tab, setTab] = useState<Tab>('Overview');

  return (
    <div>
      <PageHeader
        title={caseRecord.name}
        subtitle={`${caseRecord.id} · opened ${caseRecord.created} · ${caseRecord.investigator}`}
        actions={
          <div className="flex items-center gap-2">
            <StatusChip status={caseRecord.status} />
            <SeverityChip severity={caseRecord.priority} />
            <button className="btn-outline">
              <Archive className="w-4 h-4" />
              Archive
            </button>
          </div>
        }
      />

      <p className="text-sm text-slatey-300 mb-4 max-w-3xl">{caseRecord.summary}</p>

      {/* Tabs */}
      <div className="flex items-center gap-1 mb-4 border-b border-ink-700/60 overflow-x-auto">
        {TABS.map((t) => (
          <button
            key={t}
            onClick={() => setTab(t)}
            className={`px-3.5 py-2.5 text-sm font-medium border-b-2 transition-colors whitespace-nowrap ${
              tab === t ? 'tab-active' : 'tab-idle'
            }`}
          >
            {t}
          </button>
        ))}
      </div>

      {tab === 'Overview' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          <Card className="p-4">
            <SectionTitle icon={Users}>Entities</SectionTitle>
            <p className="text-3xl font-semibold text-slatey-50">{caseRecord.entities}</p>
            <p className="text-xs text-slatey-500 mt-1">across 3 data domains</p>
          </Card>
          <Card className="p-4">
            <SectionTitle icon={Bell}>Alerts</SectionTitle>
            <p className="text-3xl font-semibold text-danger-400">{caseRecord.alerts}</p>
            <p className="text-xs text-slatey-500 mt-1">3 unreviewed</p>
          </Card>
          <Card className="p-4">
            <SectionTitle icon={FileText}>Reports</SectionTitle>
            <p className="text-3xl font-semibold text-slatey-50">2</p>
            <p className="text-xs text-slatey-500 mt-1">1 draft, 1 final</p>
          </Card>
          <Card className="lg:col-span-3 p-4">
            <SectionTitle icon={Network}>Relationship Graph</SectionTitle>
            <NetworkGraph height={380} />
          </Card>
        </div>
      )}

      {tab === 'Entities' && (
        <Card className="p-4">
          <SectionTitle icon={Users}>Case Entities</SectionTitle>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
            {[
              { type: 'Persons', count: 3, icon: Users },
              { type: 'Phones', count: 3, icon: FolderKanban },
              { type: 'Devices', count: 2, icon: FolderKanban },
              { type: 'IP Addresses', count: 3, icon: Network },
              { type: 'Bank Accounts', count: 3, icon: FolderKanban },
              { type: 'Social Handles', count: 3, icon: FolderKanban },
            ].map((e) => (
              <div key={e.type} className="rounded-lg bg-ink-800 border border-ink-700 p-4 flex items-center justify-between">
                <div>
                  <p className="text-sm text-slatey-400">{e.type}</p>
                  <p className="text-2xl font-semibold text-slatey-50 mt-1">{e.count}</p>
                </div>
                <e.icon className="w-6 h-6 text-slatey-600" />
              </div>
            ))}
          </div>
        </Card>
      )}

      {tab === 'Data Sources' && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {['Telecom (CDR/IPDR)', 'Banking', 'Social Media'].map((s, i) => (
            <Card key={s} className="p-4">
              <SectionTitle icon={Database}>{s}</SectionTitle>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between"><span className="text-slatey-400">Files</span><span className="text-slatey-100">{[2, 2, 2][i]}</span></div>
                <div className="flex justify-between"><span className="text-slatey-400">Records</span><span className="text-slatey-100">{['60.6K', '510', '2.1K'][i]}</span></div>
                <div className="flex justify-between"><span className="text-slatey-400">Status</span><span className="text-success-400">Synced</span></div>
              </div>
            </Card>
          ))}
        </div>
      )}

      {tab === 'Alerts' && (
        <Card className="p-4">
          <SectionTitle icon={Bell}>Case Alerts</SectionTitle>
          <p className="text-sm text-slatey-400">{caseRecord.alerts} alerts on this case. See the Alert Center for full details.</p>
        </Card>
      )}

      {tab === 'Timeline' && (
        <Card className="p-4">
          <SectionTitle icon={Clock}>Case Timeline</SectionTitle>
          <Timeline />
        </Card>
      )}

      {tab === 'Network' && (
        <Card className="p-4">
          <SectionTitle icon={Network}>Network Analysis</SectionTitle>
          <NetworkGraph height={500} />
        </Card>
      )}

      {tab === 'Locations' && (
        <Card className="p-4">
          <SectionTitle icon={MapIcon}>Location Data</SectionTitle>
          <MapView height={460} />
        </Card>
      )}

      {tab === 'Reports' && (
        <Card className="p-4">
          <SectionTitle icon={FileText}>Case Reports</SectionTitle>
          <p className="text-sm text-slatey-400">1 draft report and 1 final report available. Generate a new report from the Reports section.</p>
        </Card>
      )}
    </div>
  );
}
