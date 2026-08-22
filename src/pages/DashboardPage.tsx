import {
  KPIS,
  ALERTS,
  ACTIVITY_FEED,
  ANOMALY_TREND,
  ENTITIES,
} from '@/data/mockData';
import {
  PageHeader,
  Card,
  SectionTitle,
  SeverityChip,
  DemoBanner,
  EntityTypeChip,
} from '@/components/ui';
import { NetworkGraph } from '@/components/NetworkGraph';
import { AnomalyChart } from '@/components/Timeline';
import {
  FolderKanban,
  Users,
  Network,
  ArrowLeftRight,
  Bell,
  Database,
  Activity,
  TrendingUp,
  ChevronRight,
  Zap,
  Radio,
  Sparkles,
  KeyRound,
  Bot,
  ShieldCheck,
} from 'lucide-react';
import { type LucideIcon } from 'lucide-react';

const KPI_DEFS: { key: keyof typeof KPIS; label: string; icon: LucideIcon; color: string; trend: string }[] = [
  { key: 'activeCases', label: 'Active Cases', icon: FolderKanban, color: 'text-brand-300', trend: '+1 this week' },
  { key: 'personsOfInterest', label: 'Persons of Interest', icon: Users, color: 'text-danger-400', trend: '+3 this week' },
  { key: 'connectedEntities', label: 'Connected Entities', icon: Network, color: 'text-accent-400', trend: '+12 this week' },
  { key: 'suspiciousTransactions', label: 'Suspicious Transactions', icon: ArrowLeftRight, color: 'text-warning-400', trend: '+8 today' },
  { key: 'activeAlerts', label: 'Active Alerts', icon: Bell, color: 'text-danger-400', trend: '3 unreviewed' },
  { key: 'dataSources', label: 'Data Sources', icon: Database, color: 'text-success-400', trend: 'All synced' },
];

export function DashboardPage({
  onScanNfc,
  onSimulateNfc,
  onSimulateInvestigatorNfc,
}: {
  onScanNfc?: () => void;
  onSimulateNfc?: () => void;
  onSimulateInvestigatorNfc?: () => void;
}) {
  return (
    <div>
      <PageHeader
        title="Investigation Intelligence Dashboard"
        subtitle="Cross-domain correlation across telecom, banking and social media signals"
        actions={<DemoBanner />}
      />

      {/* Investigator Quick Access NFC Banner (ATM-Style Auth) */}
      <div className="mb-4 p-4 rounded-xl bg-gradient-to-r from-amber-950/50 via-[#181102] to-cyan-950/50 border border-amber-500/40 shadow-[0_0_25px_rgba(245,158,11,0.12)] flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div className="flex items-center gap-3.5">
          <div className="relative w-11 h-11 rounded-xl bg-amber-500/15 border border-amber-400/50 flex items-center justify-center text-amber-300 shadow-[0_0_15px_rgba(245,158,11,0.3)] shrink-0">
            <KeyRound className="w-6 h-6 animate-pulse" />
            <span className="absolute -top-1 -right-1 w-3 h-3 rounded-full bg-amber-400 animate-ping" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-xs font-mono font-bold text-amber-300 uppercase tracking-widest">
                INVESTIGATOR QUICK ACCESS // NFC CREDENTIAL
              </span>
              <span className="text-[10px] bg-amber-500/20 text-amber-300 border border-amber-500/30 px-2 py-0.5 rounded font-mono font-semibold">
                CASE-2841
              </span>
            </div>
            <p className="text-sm font-semibold text-slatey-100 mt-0.5">
              Instant 2-Factor Authentication & Investigation Workspace Restoration
            </p>
            <p className="text-xs text-slatey-400 mt-0.5">
              Tap physical NFC credential card or simulate tap (DEMO-X7K29 ➔ PIN: 4826) to restore previous case graph position & launch Case Assistant.
            </p>
          </div>
        </div>

        <button
          onClick={onSimulateInvestigatorNfc}
          className="btn-primary bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-ink-950 font-bold px-4 py-2.5 text-xs font-mono shadow-[0_0_20px_rgba(245,158,11,0.4)] flex items-center gap-2 shrink-0"
        >
          <KeyRound className="w-4 h-4" />
          Simulate Investigator NFC (Officer Arjun)
        </button>
      </div>

      {/* Hero Crime Scene NFC Quick Trigger */}
      <div className="mb-6 p-4 rounded-xl bg-gradient-to-r from-cyan-950/60 via-[#0a152e] to-indigo-950/60 border border-cyan-500/40 shadow-[0_0_25px_rgba(6,182,212,0.15)] flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div className="flex items-center gap-3.5">
          <div className="relative w-11 h-11 rounded-xl bg-cyan-500/10 border border-cyan-400/40 flex items-center justify-center text-cyan-300 shadow-[0_0_15px_rgba(6,182,212,0.3)] shrink-0">
            <Radio className="w-6 h-6 animate-pulse" />
            <span className="absolute -top-1 -right-1 w-3 h-3 rounded-full bg-cyan-400 animate-ping" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-xs font-mono font-bold text-cyan-300 uppercase tracking-widest">
                CRIME SCENE EVIDENCE ACQUIRED
              </span>
              <span className="text-[10px] bg-red-500/20 text-red-300 border border-red-500/30 px-2 py-0.5 rounded font-mono">
                KIDNAPPING CASE
              </span>
            </div>
            <p className="text-sm font-semibold text-slatey-100 mt-0.5">
              Physical Metro Card (ID: MT-492817) Recovered at Kidnapping Scene
            </p>
            <p className="text-xs text-slatey-400 mt-0.5">
              Tap "Scan Physical NFC Card" on Android or "Simulate Tap" to run the 8-stage automated criminal identification sequence.
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <button
            onClick={onScanNfc}
            className="btn-primary bg-cyan-500 hover:bg-cyan-400 text-ink-950 font-bold px-4 py-2 text-xs shadow-[0_0_20px_rgba(6,182,212,0.4)] flex items-center gap-2"
          >
            <Radio className="w-4 h-4" />
            Scan Physical NFC Card
          </button>
          <button
            onClick={onSimulateNfc}
            className="btn-outline border-cyan-500/40 text-cyan-300 hover:bg-cyan-500/20 px-3.5 py-2 text-xs font-mono flex items-center gap-1.5"
          >
            <Zap className="w-3.5 h-3.5" />
            Simulate Tap
          </button>
        </div>
      </div>

      {/* KPI cards */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3 mb-6">
        {KPI_DEFS.map((k) => {
          const Icon = k.icon;
          return (
            <Card key={k.key} hover className="p-4">
              <div className="flex items-center justify-between mb-2">
                <Icon className={`w-5 h-5 ${k.color}`} />
                <TrendingUp className="w-3.5 h-3.5 text-slatey-600" />
              </div>
              <p className="text-2xl font-semibold text-slatey-50 tabular-nums">{KPIS[k.key]}</p>
              <p className="text-xs text-slatey-400 mt-0.5">{k.label}</p>
              <p className="text-[10px] text-slatey-500 mt-1.5">{k.trend}</p>
            </Card>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 mb-6">
        {/* Relationship snapshot */}
        <Card className="lg:col-span-2 p-4">
          <SectionTitle icon={Network} action={<span className="text-xs text-slatey-500">16 entities · 21 links</span>}>
            Relationship Snapshot
          </SectionTitle>
          <NetworkGraph height={320} compact />
          <p className="text-xs text-slatey-500 mt-2">
            Person → Phone → Device → IP → Bank Account → Social Handle. Click any node to inspect.
          </p>
        </Card>

        {/* Anomaly trends */}
        <Card className="p-4">
          <SectionTitle icon={Activity}>Anomaly Trends</SectionTitle>
          <AnomalyChart data={ANOMALY_TREND} height={260} />
          <div className="mt-3 pt-3 border-t border-ink-700/60 grid grid-cols-2 gap-3 text-center">
            <div>
              <p className="text-xl font-semibold text-brand-300">90</p>
              <p className="text-[10px] text-slatey-500 uppercase tracking-wider">Anomalies (7d)</p>
            </div>
            <div>
              <p className="text-xl font-semibold text-danger-400">24</p>
              <p className="text-[10px] text-slatey-500 uppercase tracking-wider">Alerts (7d)</p>
            </div>
          </div>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* Recent alerts */}
        <Card className="p-4">
          <SectionTitle icon={Bell}>Recent Alerts</SectionTitle>
          <div className="space-y-2">
            {ALERTS.slice(0, 5).map((a) => (
              <div
                key={a.id}
                className="flex items-start gap-3 p-2.5 rounded-lg hover:bg-ink-800/60 transition-colors cursor-pointer group"
              >
                <SeverityChip severity={a.severity} />
                <div className="flex-1 min-w-0">
                  <p className="text-sm text-slatey-100 font-medium truncate">{a.type}</p>
                  <p className="text-xs text-slatey-400 mt-0.5 line-clamp-2">{a.reason}</p>
                </div>
                <ChevronRight className="w-4 h-4 text-slatey-600 group-hover:text-slatey-400 shrink-0 mt-1" />
              </div>
            ))}
          </div>
        </Card>

        {/* Recent activity */}
        <Card className="p-4">
          <SectionTitle icon={Zap}>Recent Activity</SectionTitle>
          <div className="space-y-2.5">
            {ACTIVITY_FEED.map((a) => (
              <div key={a.id} className="flex items-start gap-3 text-sm">
                <div className="w-1.5 h-1.5 rounded-full bg-brand-500 mt-1.5 shrink-0" />
                <div className="flex-1">
                  <p className="text-slatey-200">
                    <span className="font-medium text-slatey-100">{a.actor}</span>{' '}
                    <span className="text-slatey-400">{a.action}</span>{' '}
                    <span className="font-mono text-xs text-brand-300">{a.target}</span>
                  </p>
                  <p className="text-[10px] text-slatey-500 mt-0.5">{a.time}</p>
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>

      {/* Cross-domain correlation strip */}
      <Card className="mt-4 p-4">
        <SectionTitle icon={Network}>Cross-Domain Correlation Flow</SectionTitle>
        <div className="flex flex-wrap items-center gap-2 text-xs">
          {[
            { label: 'Phone Call', color: 'text-accent-400 bg-accent-500/10 border-accent-500/30' },
            { label: 'Phone / Device', color: 'text-slatey-200 bg-ink-700/50 border-ink-600' },
            { label: 'IP Address', color: 'text-warning-400 bg-warning-500/10 border-warning-500/30' },
            { label: 'Bank Account', color: 'text-success-400 bg-success-500/10 border-success-500/30' },
            { label: 'Large Transaction', color: 'text-danger-400 bg-danger-500/10 border-danger-500/30' },
            { label: 'Social Activity', color: 'text-pink-300 bg-pink-500/10 border-pink-500/30' },
            { label: 'Location', color: 'text-brand-300 bg-brand-500/10 border-brand-500/30' },
            { label: 'Alert', color: 'text-danger-400 bg-danger-500/10 border-danger-500/30' },
            { label: 'Investigator Report', color: 'text-slatey-200 bg-ink-700/50 border-ink-600' },
          ].map((step, i, arr) => (
            <div key={step.label} className="flex items-center gap-2">
              <span className={`chip border ${step.color}`}>{step.label}</span>
              {i < arr.length - 1 && <ChevronRight className="w-3 h-3 text-slatey-600" />}
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}
