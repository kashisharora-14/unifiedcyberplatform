import { useState } from 'react';
import {
  ENTITIES,
  ALERTS,
  TRANSACTIONS,
  CALLS,
  SOCIAL,
  LOCATIONS,
  TIMELINE,
  entityById,
  fmtMoney,
  fmtDuration,
  type Entity,
  type EntityType,
  ENTITY_TYPE_META,
} from '@/data/mockData';
import {
  PageHeader,
  Card,
  SectionTitle,
  SeverityChip,
  StatusChip,
  RiskChip,
  RiskShield,
  EntityTypeChip,
  DemoBanner,
} from '@/components/ui';
import { ENTITY_ICONS } from '@/components/ui';
import { NetworkGraph } from '@/components/NetworkGraph';
import { Timeline } from '@/components/Timeline';
import { MapView } from '@/components/MapView';
import { EntityDrawer } from '@/components/EntityDrawer';
import {
  Users,
  Phone,
  Smartphone,
  Globe,
  Landmark,
  AtSign,
  Network,
  ArrowLeftRight,
  Clock,
  Map as MapIcon,
  Bell,
  Search,
  ZoomIn,
  ZoomOut,
  RotateCcw,
  Filter,
  Maximize2,
  Eye,
  EyeOff,
  AlertTriangle,
  MapPin,
  Radio,
  Zap,
  Bot,
} from 'lucide-react';
import { type LucideIcon } from 'lucide-react';
import { RestoredSessionBanner } from '@/components/RestoredSessionBanner';
import { type DemoCaseData, type DemoInvestigator } from '@/data/investigatorAuthData';

const TABS = ['Overview', 'Entities', 'Network', 'Timeline', 'Transactions', 'Calls', 'Social', 'Locations', 'Alerts'] as const;
type Tab = (typeof TABS)[number];

const ENTITY_SUMMARY: { type: EntityType; icon: LucideIcon; count: number }[] = [
  { type: 'person', icon: Users, count: 3 },
  { type: 'phone', icon: Phone, count: 3 },
  { type: 'device', icon: Smartphone, count: 2 },
  { type: 'ip', icon: Globe, count: 3 },
  { type: 'bank', icon: Landmark, count: 3 },
  { type: 'social', icon: AtSign, count: 3 },
];

export function InvestigationPage({
  onScanNfc,
  onSimulateNfc,
  restoredCase,
  currentInvestigator,
  onOpenAssistant,
}: {
  onScanNfc?: () => void;
  onSimulateNfc?: () => void;
  restoredCase?: DemoCaseData | null;
  currentInvestigator?: DemoInvestigator | null;
  onOpenAssistant?: () => void;
}) {
  const [tab, setTab] = useState<Tab>('Overview');
  const [selectedEntity, setSelectedEntity] = useState<Entity | null>(null);
  const [networkFilter, setNetworkFilter] = useState<EntityType[]>([]);
  const [hideUnrelated, setHideUnrelated] = useState(false);

  const pageTitle = restoredCase
    ? `${restoredCase.id} — ${restoredCase.title}`
    : 'Case #0241 — Kidnapping & Cyber Fraud Investigation';

  const pageSubtitle = restoredCase
    ? `Assigned: ${restoredCase.investigatorName} (${restoredCase.investigatorId}) • Session Resumed at ${restoredCase.lastSession.location}`
    : 'Physical NFC Evidence & Cross-domain correlation across telecom, banking and social signals';

  return (
    <div>
      <PageHeader
        title={pageTitle}
        subtitle={pageSubtitle}
        actions={
          <div className="flex items-center gap-2">
            <DemoBanner />
            <StatusChip status={restoredCase?.status || 'active'} />
            {onOpenAssistant && (
              <button
                onClick={onOpenAssistant}
                className="btn-primary bg-cyan-500 hover:bg-cyan-400 text-ink-950 font-bold px-3 py-1.5 text-xs font-mono flex items-center gap-1.5 shadow-[0_0_12px_rgba(6,182,212,0.3)]"
              >
                <Bot className="w-3.5 h-3.5" />
                Case Assistant
              </button>
            )}
          </div>
        }
      />

      {/* Restored Session Banner */}
      {restoredCase && currentInvestigator && (
        <RestoredSessionBanner
          caseData={restoredCase}
          investigator={currentInvestigator}
          onOpenAssistant={() => onOpenAssistant?.()}
          onSelectNode={(nodeId) => setSelectedEntity(entityById(nodeId) ?? null)}
        />
      )}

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

      {/* OVERVIEW */}
      {tab === 'Overview' && (
        <div className="space-y-4">
          {/* Crime Scene Evidence Hero Callout */}
          <div className="p-4 rounded-xl bg-gradient-to-r from-cyan-950/50 via-[#070e24] to-red-950/40 border border-cyan-500/40 shadow-[0_0_20px_rgba(6,182,212,0.12)] flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
            <div className="flex items-center gap-3.5">
              <div className="w-10 h-10 rounded-xl bg-cyan-500/10 border border-cyan-400/40 flex items-center justify-center text-cyan-300 shadow-[0_0_12px_rgba(6,182,212,0.3)] shrink-0">
                <Radio className="w-5 h-5 animate-pulse" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <span className="text-xs font-mono font-bold text-cyan-400 uppercase tracking-wider">
                    CRIME SCENE EVIDENCE // NFC PROP
                  </span>
                  <span className="text-[10px] bg-red-500/20 text-red-300 border border-red-500/30 px-2 py-0.5 rounded font-mono font-semibold">
                    METRO CARD: MT-492817
                  </span>
                </div>
                <p className="text-xs text-slatey-300 mt-1">
                  Card left at kidnapping scene. Tap "Scan NFC Card" on your phone or "Simulate Tap" to execute the 8-stage automated criminal identification pipeline.
                </p>
              </div>
            </div>
            <div className="flex items-center gap-2 shrink-0">
              <button
                onClick={onScanNfc}
                className="btn-primary bg-cyan-500 hover:bg-cyan-400 text-ink-950 font-bold px-4 py-2 text-xs flex items-center gap-2 shadow-[0_0_15px_rgba(6,182,212,0.4)]"
              >
                <Radio className="w-3.5 h-3.5" />
                Scan NFC Card
              </button>
              <button
                onClick={onSimulateNfc}
                className="btn-outline border-cyan-500/40 text-cyan-300 hover:bg-cyan-500/20 px-3.5 py-2 text-xs font-mono flex items-center gap-1.5"
              >
                <Zap className="w-3.5 h-3.5" />
                Simulate
              </button>
            </div>
          </div>

          {/* Entity summary */}
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
            {ENTITY_SUMMARY.map((e) => {
              const meta = ENTITY_TYPE_META[e.type];
              return (
                <Card key={e.type} hover className="p-4">
                  <div className="flex items-center justify-between mb-2">
                    <e.icon className={`w-5 h-5 ${meta.color}`} />
                    <RiskShield risk="critical" />
                  </div>
                  <p className="text-2xl font-semibold text-slatey-50">{e.count}</p>
                  <p className="text-xs text-slatey-400 mt-0.5">{meta.label}s</p>
                </Card>
              );
            })}
          </div>

          {/* Relationship graph */}
          <Card className="p-4">
            <SectionTitle
              icon={Network}
              action={<button onClick={() => setTab('Network')} className="text-xs text-brand-300 hover:text-brand-200">Open full graph →</button>}
            >
              Relationship Graph
            </SectionTitle>
            <NetworkGraph
              height={460}
              focusNodeId={restoredCase?.lastSession?.focusNode}
              zoom={restoredCase?.lastSession?.zoom}
              onSelect={(id) => setSelectedEntity(entityById(id) ?? null)}
            />
            <p className="text-xs text-slatey-500 mt-2">
              Person A → Phone → IMEI → IP → Bank Account. Person A also connects to Person B, a social handle and an additional bank account. Click a node to open the entity profile.
            </p>
          </Card>

          {/* Cross-domain correlation flow */}
          <Card className="p-4">
            <SectionTitle icon={ArrowLeftRight}>Cross-Domain Correlation</SectionTitle>
            <div className="flex flex-wrap items-center gap-2 text-xs">
              {[
                { label: 'Phone Call 10:02', color: 'text-accent-400 bg-accent-500/10 border-accent-500/30' },
                { label: 'Phone +91 98200 41187', color: 'text-slatey-200 bg-ink-700/50 border-ink-600' },
                { label: 'IMEI 356938…', color: 'text-slatey-200 bg-ink-700/50 border-ink-600' },
                { label: 'IP 103.21.58.42', color: 'text-warning-400 bg-warning-500/10 border-warning-500/30' },
                { label: 'HDFC •••• 4421', color: 'text-success-400 bg-success-500/10 border-success-500/30' },
                { label: '₹4.8L Transfer 10:25', color: 'text-danger-400 bg-danger-500/10 border-danger-500/30' },
                { label: '@rohanm post 10:31', color: 'text-pink-300 bg-pink-500/10 border-pink-500/30' },
                { label: 'Location → Bandra 11:05', color: 'text-brand-300 bg-brand-500/10 border-brand-500/30' },
                { label: 'Alert ALR-1042', color: 'text-danger-400 bg-danger-500/10 border-danger-500/30' },
              ].map((s, i, arr) => (
                <div key={s.label} className="flex items-center gap-2">
                  <span className={`chip border ${s.color}`}>{s.label}</span>
                  {i < arr.length - 1 && <span className="text-slatey-600">→</span>}
                </div>
              ))}
            </div>
          </Card>
        </div>
      )}

      {/* ENTITIES */}
      {tab === 'Entities' && (
        <Card className="p-4">
          <SectionTitle icon={Users} action={<span className="text-xs text-slatey-500">{ENTITIES.length} entities</span>}>
            All Entities
          </SectionTitle>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
            {ENTITIES.map((e) => {
              const Icon = ENTITY_ICONS[e.type];
              const meta = ENTITY_TYPE_META[e.type];
              return (
                <div
                  key={e.id}
                  onClick={() => setSelectedEntity(e)}
                  className="card card-hover p-3.5 cursor-pointer"
                >
                  <div className="flex items-start gap-3">
                    <div className="w-9 h-9 rounded-lg bg-ink-700 border border-ink-600 flex items-center justify-center shrink-0">
                      <Icon className={`w-4.5 h-4.5 ${meta.color}`} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between gap-2">
                        <p className="text-sm font-medium text-slatey-100 truncate">{e.label}</p>
                        <RiskShield risk={e.risk} />
                      </div>
                      {e.sublabel && <p className="text-xs text-slatey-400 truncate">{e.sublabel}</p>}
                      <div className="mt-2"><EntityTypeChip type={e.type} /></div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </Card>
      )}

      {/* NETWORK */}
      {tab === 'Network' && (
        <Card className="p-4">
          <SectionTitle icon={Network} action={
            <div className="flex items-center gap-1.5">
              <button onClick={() => setNetworkFilter([])} className="btn-ghost p-1.5" title="Reset filter"><RotateCcw className="w-4 h-4" /></button>
              <button onClick={() => setHideUnrelated(!hideUnrelated)} className="btn-ghost p-1.5" title="Toggle unrelated">
                {hideUnrelated ? <Eye className="w-4 h-4" /> : <EyeOff className="w-4 h-4" />}
              </button>
            </div>
          }>
            Relationship Graph
          </SectionTitle>
          {/* Filter chips */}
          <div className="flex flex-wrap items-center gap-1.5 mb-3">
            {(Object.keys(ENTITY_TYPE_META) as EntityType[]).map((t) => {
              const meta = ENTITY_TYPE_META[t];
              const Icon = ENTITY_ICONS[t];
              const active = networkFilter.length === 0 || networkFilter.includes(t);
              return (
                <button
                  key={t}
                  onClick={() => {
                    if (networkFilter.includes(t)) setNetworkFilter(networkFilter.filter((x) => x !== t));
                    else setNetworkFilter([...networkFilter, t]);
                  }}
                  className={`chip border transition-all ${active ? `${meta.color} bg-ink-700/60 border-ink-500` : 'text-slatey-600 bg-ink-800 border-ink-700'}`}
                >
                  <Icon className="w-3 h-3" />
                  {meta.label}
                </button>
              );
            })}
          </div>
          <NetworkGraph
            height={560}
            focusNodeId={restoredCase?.lastSession?.focusNode}
            zoom={restoredCase?.lastSession?.zoom}
            filterTypes={networkFilter.length ? networkFilter : undefined}
            onSelect={(id) => setSelectedEntity(entityById(id) ?? null)}
          />
        </Card>
      )}

      {/* TIMELINE */}
      {tab === 'Timeline' && (
        <Card className="p-4">
          <SectionTitle icon={Clock}>Chronological Timeline</SectionTitle>
          <Timeline onSelect={(ev) => setSelectedEntity(entityById(ev.entityId) ?? null)} />
        </Card>
      )}

      {/* TRANSACTIONS */}
      {tab === 'Transactions' && (
        <Card className="overflow-hidden">
          <div className="px-4 py-3 border-b border-ink-700/60">
            <SectionTitle icon={ArrowLeftRight}>Bank Transactions</SectionTitle>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-ink-700/60 bg-ink-800/40">
                  <th className="text-left font-semibold text-slatey-400 uppercase text-xs tracking-wider px-4 py-3">Time</th>
                  <th className="text-left font-semibold text-slatey-400 uppercase text-xs tracking-wider px-4 py-3">From</th>
                  <th className="text-left font-semibold text-slatey-400 uppercase text-xs tracking-wider px-4 py-3">To</th>
                  <th className="text-right font-semibold text-slatey-400 uppercase text-xs tracking-wider px-4 py-3">Amount</th>
                  <th className="text-left font-semibold text-slatey-400 uppercase text-xs tracking-wider px-4 py-3">Channel</th>
                  <th className="text-left font-semibold text-slatey-400 uppercase text-xs tracking-wider px-4 py-3">Location</th>
                  <th className="text-left font-semibold text-slatey-400 uppercase text-xs tracking-wider px-4 py-3">Status</th>
                </tr>
              </thead>
              <tbody>
                {TRANSACTIONS.map((t) => (
                  <tr key={t.id} className="border-b border-ink-800 hover:bg-ink-800/40 transition-colors">
                    <td className="px-4 py-3 text-slatey-300 font-mono text-xs">{new Date(t.time).toLocaleString('en-US', { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit', hour12: true })}</td>
                    <td className="px-4 py-3 text-slatey-200 font-mono text-xs">{t.fromAccount}</td>
                    <td className="px-4 py-3 text-slatey-200 font-mono text-xs">{t.toAccount}</td>
                    <td className={`px-4 py-3 text-right font-semibold tabular-nums ${t.direction === 'out' ? 'text-danger-400' : 'text-success-400'}`}>
                      {t.direction === 'out' ? '-' : '+'}{fmtMoney(t.amount)}
                    </td>
                    <td className="px-4 py-3 text-slatey-300">{t.channel}</td>
                    <td className="px-4 py-3 text-slatey-300">{t.location}</td>
                    <td className="px-4 py-3">
                      {t.flagged ? (
                        <span className="flex items-center gap-1 text-danger-400 text-xs"><AlertTriangle className="w-3.5 h-3.5" /> Flagged</span>
                      ) : (
                        <span className="text-slatey-500 text-xs">Normal</span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      )}

      {/* CALLS */}
      {tab === 'Calls' && (
        <Card className="overflow-hidden">
          <div className="px-4 py-3 border-b border-ink-700/60">
            <SectionTitle icon={Phone}>CDR / Call Records</SectionTitle>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-ink-700/60 bg-ink-800/40">
                  <th className="text-left font-semibold text-slatey-400 uppercase text-xs tracking-wider px-4 py-3">Time</th>
                  <th className="text-left font-semibold text-slatey-400 uppercase text-xs tracking-wider px-4 py-3">From</th>
                  <th className="text-left font-semibold text-slatey-400 uppercase text-xs tracking-wider px-4 py-3">To</th>
                  <th className="text-left font-semibold text-slatey-400 uppercase text-xs tracking-wider px-4 py-3">Type</th>
                  <th className="text-right font-semibold text-slatey-400 uppercase text-xs tracking-wider px-4 py-3">Duration</th>
                  <th className="text-left font-semibold text-slatey-400 uppercase text-xs tracking-wider px-4 py-3">Cell Tower</th>
                  <th className="text-left font-semibold text-slatey-400 uppercase text-xs tracking-wider px-4 py-3">Status</th>
                </tr>
              </thead>
              <tbody>
                {CALLS.map((c) => (
                  <tr key={c.id} className="border-b border-ink-800 hover:bg-ink-800/40 transition-colors">
                    <td className="px-4 py-3 text-slatey-300 font-mono text-xs">{new Date(c.time).toLocaleString('en-US', { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit', hour12: true })}</td>
                    <td className="px-4 py-3 text-slatey-200 font-mono text-xs">{c.from}</td>
                    <td className="px-4 py-3 text-slatey-200 font-mono text-xs">{c.to}</td>
                    <td className="px-4 py-3">
                      <span className={`chip ${c.type === 'voice' ? 'text-accent-400' : c.type === 'sms' ? 'text-slatey-300' : 'text-warning-400'} bg-ink-700/40 border border-ink-600`}>
                        {c.type.toUpperCase()}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-right text-slatey-200 tabular-nums">{c.type === 'data' ? '—' : fmtDuration(c.duration)}</td>
                    <td className="px-4 py-3 text-slatey-300">{c.cellTower}</td>
                    <td className="px-4 py-3">
                      {c.flagged ? (
                        <span className="flex items-center gap-1 text-danger-400 text-xs"><AlertTriangle className="w-3.5 h-3.5" /> Flagged</span>
                      ) : <span className="text-slatey-500 text-xs">Normal</span>}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      )}

      {/* SOCIAL */}
      {tab === 'Social' && (
        <Card className="p-4">
          <SectionTitle icon={AtSign}>Social Media Activity</SectionTitle>
          <div className="space-y-3">
            {SOCIAL.map((s) => (
              <div key={s.id} className={`rounded-lg border p-3.5 ${s.flagged ? 'border-danger-500/30 bg-danger-500/5' : 'border-ink-700 bg-ink-800/40'}`}>
                <div className="flex items-start gap-3">
                  <div className="w-9 h-9 rounded-full bg-gradient-to-br from-pink-500 to-pink-700 flex items-center justify-center text-xs font-semibold text-white shrink-0">
                    {s.handle.slice(1, 3).toUpperCase()}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-medium text-slatey-100">{s.handle}</span>
                      <span className="chip text-pink-300 bg-pink-500/10 border border-pink-500/30 text-[10px]">{s.platform}</span>
                      {s.flagged && <AlertTriangle className="w-3.5 h-3.5 text-danger-400" />}
                    </div>
                    <p className="text-sm text-slatey-200 mt-1">{s.content}</p>
                    <div className="flex items-center gap-3 mt-2 text-xs text-slatey-500">
                      <span>{new Date(s.time).toLocaleString('en-US', { hour: '2-digit', minute: '2-digit', hour12: true })}</span>
                      <span className="flex items-center gap-1"><MapPin className="w-3 h-3" /> {s.location}</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </Card>
      )}

      {/* LOCATIONS */}
      {tab === 'Locations' && (
        <Card className="p-4">
          <SectionTitle icon={MapIcon}>Geospatial Activity</SectionTitle>
          <MapView height={500} onSelect={() => {}} />
        </Card>
      )}

      {/* ALERTS */}
      {tab === 'Alerts' && (
        <div className="space-y-3">
          {ALERTS.map((a) => (
            <Card key={a.id} hover className="p-4">
              <div className="flex items-start gap-3">
                <SeverityChip severity={a.severity} />
                <div className="flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <p className="text-sm font-semibold text-slatey-100">{a.type}</p>
                    <span className="text-xs text-slatey-500 font-mono">{a.id} · {new Date(a.timestamp).toLocaleString('en-US', { hour: '2-digit', minute: '2-digit', hour12: true })}</span>
                  </div>
                  <p className="text-sm text-slatey-300 mt-1.5">{a.reason}</p>
                  <div className="flex items-center gap-2 mt-3">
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
                    <div className="ml-auto"><StatusChip status={a.status} /></div>
                  </div>
                </div>
              </div>
            </Card>
          ))}
        </div>
      )}

      {/* Entity drawer */}
      {selectedEntity && (
        <EntityDrawer entity={selectedEntity} onClose={() => setSelectedEntity(null)} />
      )}
    </div>
  );
}
