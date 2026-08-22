import { useState } from 'react';
import { Activity, ArrowDownRight, ArrowUpRight, Bell, CalendarDays, CheckCircle2, ChevronDown, CircleAlert, Clock3, Database, FileText, FolderOpen, Landmark, MapPin, Network, Plus, ShieldCheck, Radio, KeyRound, UserRound, X, type LucideIcon } from 'lucide-react';
import { Card, PageHeader, StatusChip } from '@/components/ui';

type Metric = { label: string; value: string; change: string; direction: 'up' | 'down'; icon: LucideIcon; color: string; wash: string };

const METRICS: Metric[] = [
  { label: 'Active Cases', value: '24', change: '12% from last week', direction: 'up', icon: FolderOpen, color: 'text-brand-300', wash: 'bg-brand-500/15' },
  { label: 'New Alerts', value: '18', change: '8% from last week', direction: 'up', icon: Bell, color: 'text-danger-300', wash: 'bg-danger-500/15' },
  { label: 'High Priority Alerts', value: '5', change: '25% from last week', direction: 'up', icon: ShieldCheck, color: 'text-warning-300', wash: 'bg-warning-500/15' },
  { label: 'Tasks Pending', value: '32', change: '5% from last week', direction: 'down', icon: CheckCircle2, color: 'text-success-300', wash: 'bg-success-500/15' },
  { label: 'Reports Generated', value: '9', change: '11% from last week', direction: 'up', icon: FileText, color: 'text-accent-300', wash: 'bg-accent-500/15' },
];

const attentionCases = [
  ['CASE-2024-104', 'Money transfer after frequent calls', 'HIGH', '2h ago'],
  ['CASE-2024-108', 'Multiple accounts linked', 'MEDIUM', '5h ago'],
  ['CASE-2024-112', 'Suspicious social activity', 'HIGH', '1d ago'],
  ['CASE-2024-098', 'Unusual location changes', 'MEDIUM', '2d ago'],
];
const recentCases = [
  ['CASE-2024-104', 'Fraudulent Transaction Network', 'Investigation', '2h ago'],
  ['CASE-2024-108', 'Cross-Domain Link Analysis', 'Under Review', '5h ago'],
  ['CASE-2024-112', 'Social Media Coordination', 'Investigation', '1d ago'],
  ['CASE-2024-098', 'IMEI & Location Tracking', 'Open', '2d ago'],
  ['CASE-2024-085', 'High Value Transaction', 'Closed', '3d ago'],
];
const activity = [
  ['New alert generated for CASE-2024-104', '2h ago', Bell, 'text-danger-300'],
  ['Case CASE-2024-108 updated', '5h ago', Activity, 'text-brand-300'],
  ['Bank statement data imported', '6h ago', Landmark, 'text-success-300'],
  ['Social media data synced', '8h ago', CircleAlert, 'text-pink-300'],
  ['Report generated for CASE-2024-098', '1d ago', FileText, 'text-accent-300'],
] as const;
const ingestion = [
  ['CDR/IPDR Data', '5 min ago', '2.4M', Database, 'text-brand-300', 'bg-brand-500/15'],
  ['Bank Statements', '15 min ago', '1.8M', Landmark, 'text-success-300', 'bg-success-500/15'],
  ['Social Media Data', '10 min ago', '3.2M', Activity, 'text-danger-300', 'bg-danger-500/15'],
  ['IPDR Data', '20 min ago', '1.1M', Network, 'text-accent-300', 'bg-accent-500/15'],
] as const;

function Trend({ direction, children }: { direction: 'up' | 'down'; children: string }) {
  const Icon = direction === 'up' ? ArrowUpRight : ArrowDownRight;
  return <span className="text-success-300"><Icon className="inline w-3.5 h-3.5" /> {children}</span>;
}
function DashboardMetric({ metric }: { metric: Metric }) {
  const Icon = metric.icon;
  return <Card className="p-2.5"><div className="flex items-center gap-2"><div className={`w-8 h-8 rounded-full ${metric.wash} flex items-center justify-center shrink-0`}><Icon className={`w-4 h-4 ${metric.color}`} /></div><div className="min-w-0"><p className="text-[10px] text-slatey-400 truncate">{metric.label}</p><p className="text-lg font-semibold text-slatey-50 leading-tight tabular-nums">{metric.value}</p><p className="text-[8px] text-slatey-500 mt-0.5 truncate"><Trend direction={metric.direction}>{metric.change}</Trend></p></div></div></Card>;
}

function LegacyAlertMapVisual() {
  const hotspots = [
    { x: 52, y: 20, icon: '▣' },
    { x: 27, y: 53, icon: '♜' },
    { x: 50, y: 49, icon: '●' },
    { x: 70, y: 55, icon: '✉' },
    { x: 52, y: 87, icon: '▣' },
  ];
  return <div className="relative overflow-hidden rounded-lg border border-ink-700/60 bg-ink-950/70" style={{ height: 175 }}>
    <svg viewBox="0 0 100 100" preserveAspectRatio="xMidYMid meet" className="absolute inset-0 h-full w-full">
      <defs>
        <filter id="alert-glow"><feGaussianBlur stdDeviation="2.5" result="blur" /><feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge></filter>
        <linearGradient id="india-fill" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#64748b" stopOpacity=".22" /><stop offset="1" stopColor="#334155" stopOpacity=".08" /></linearGradient>
      </defs>
      <path d="M39 7 48 5 55 10 62 9 66 15 73 18 72 24 83 28 81 34 88 40 83 47 78 47 74 54 68 56 65 64 60 66 57 75 53 94 48 84 43 78 39 69 34 63 27 58 23 51 18 48 21 41 26 36 28 29 32 25 31 18 36 14Z" fill="url(#india-fill)" stroke="#94a3b8" strokeOpacity=".35" strokeWidth=".55" />
      <path d="M39 22 47 27 55 25 63 31 59 38 68 42 62 49 55 46 48 52 41 46 34 49 28 43 35 36Z" fill="none" stroke="#94a3b8" strokeOpacity=".18" strokeWidth=".35" />
      <path d="M52 20 27 53M52 20 50 49M50 49 70 55M50 49 52 87" fill="none" stroke="#fb7185" strokeOpacity=".45" strokeWidth=".45" strokeDasharray="1.5 1.2" />
      {hotspots.map((point, index) => <g key={`${point.x}-${point.y}`} className="alert-hotspot" style={{ animationDelay: `${index * 220}ms` }} transform={`translate(${point.x} ${point.y})`}>
        <circle r="6" fill="#fb7185" fillOpacity=".14" filter="url(#alert-glow)" /><circle r="3.2" fill="#fb7185" fillOpacity=".95" stroke="#fecdd3" strokeWidth=".45" /><text x="0" y="1.3" textAnchor="middle" fontSize="2.7" fill="white">{point.icon}</text>
      </g>)}
    </svg>
    <div className="absolute top-2 left-2 text-[9px] font-semibold text-slatey-200">High-alert regions</div>
    <div className="absolute top-2 right-2 flex items-center gap-1 text-[9px] text-brand-300"><span className="h-1.5 w-1.5 rounded-full bg-brand-300 animate-pulse" />Live Feed</div>
  </div>;
}

function LegacyAlertMapVisual2() {
  const hotspots = [
    { x: 54, y: 25, label: 'Delhi', count: '24' },
    { x: 31, y: 57, label: 'Mumbai', count: '19' },
    { x: 57, y: 52, label: 'Bhopal', count: '17' },
    { x: 74, y: 59, label: 'Kolkata', count: '14' },
    { x: 55, y: 86, label: 'Bengaluru', count: '11' },
  ];
  return <div className="relative overflow-hidden rounded-lg border border-ink-700/60 bg-gradient-to-br from-ink-900 via-ink-950 to-[#111832]" style={{ height: 175 }}>
    <svg viewBox="0 0 100 100" preserveAspectRatio="xMidYMid meet" className="absolute inset-0 h-full w-full">
      <defs><pattern id="alert-grid-clean" width="8" height="8" patternUnits="userSpaceOnUse"><path d="M8 0H0V8" fill="none" stroke="#64748b" strokeOpacity=".08" strokeWidth=".25" /></pattern><filter id="alert-glow-clean"><feGaussianBlur stdDeviation="2.8" result="blur" /><feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge></filter><linearGradient id="india-fill-clean" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#64748b" stopOpacity=".27" /><stop offset="1" stopColor="#1e293b" stopOpacity=".52" /></linearGradient></defs>
      <rect width="100" height="100" fill="url(#alert-grid-clean)" />
      <path d="M43 9 51 7 57 12 65 11 69 17 76 20 73 27 84 31 82 38 89 43 83 49 78 49 75 56 68 59 65 67 61 69 57 78 54 95 49 87 45 79 40 70 35 65 28 60 25 54 20 50 23 43 28 38 30 31 34 27 33 20 39 16Z" fill="url(#india-fill-clean)" stroke="#a5b4fc" strokeOpacity=".34" strokeWidth=".6" />
      <path d="M39 25 48 29 56 27 63 33 60 40 68 44 63 51 55 48 49 54 42 49 35 52 29 46 36 39ZM44 17 52 19 58 16M58 61 65 65 62 72M35 57 42 63" fill="none" stroke="#94a3b8" strokeOpacity=".2" strokeWidth=".35" /><path d="M54 25 31 57M54 25 57 52M57 52 74 59M57 52 55 86" fill="none" stroke="#fda4af" strokeOpacity=".42" strokeWidth=".5" strokeDasharray="1.8 1.4" />
      {hotspots.map((point, index) => <g key={point.label} className="alert-hotspot" style={{ animationDelay: `${index * 220}ms` }} transform={`translate(${point.x} ${point.y})`}><circle r="6.5" fill="#fb7185" fillOpacity=".12" filter="url(#alert-glow-clean)" /><circle r="3.3" fill="#fb7185" fillOpacity=".95" stroke="#ffe4e6" strokeWidth=".55" /><circle r="1" fill="#fff1f2" /><g transform="translate(4 -5)"><rect width="15" height="5.5" rx="1.5" fill="#0f172a" fillOpacity=".9" stroke="#fb7185" strokeOpacity=".35" strokeWidth=".3" /><text x="1.5" y="3.7" fontSize="2.3" fill="#fda4af">{point.label}</text><text x="13.5" y="3.7" textAnchor="end" fontSize="2.3" fill="#f8fafc">{point.count}</text></g></g>)}
    </svg><div className="absolute top-2 left-2 text-[9px] font-semibold text-slatey-200">High-alert regions</div><div className="absolute top-2 right-2 flex items-center gap-1 text-[9px] text-brand-300"><span className="h-1.5 w-1.5 rounded-full bg-brand-300 animate-pulse" />Live Feed</div>
  </div>;
}

function AlertMapVisual() {
  const regions = [
    { name: 'Delhi', count: 24, x: '54%', y: '24%', tone: 'bg-danger-400' },
    { name: 'Mumbai', count: 19, x: '30%', y: '57%', tone: 'bg-danger-400' },
    { name: 'Bhopal', count: 17, x: '54%', y: '51%', tone: 'bg-warning-400' },
    { name: 'Kolkata', count: 14, x: '75%', y: '58%', tone: 'bg-warning-400' },
    { name: 'Bengaluru', count: 11, x: '54%', y: '84%', tone: 'bg-warning-400' },
  ];
  return <div className="relative h-[175px] overflow-hidden rounded-lg border border-ink-700/60 bg-[#0d1328]">
    <div className="absolute inset-0 opacity-60" style={{ backgroundImage: 'linear-gradient(rgba(148,163,184,.07) 1px, transparent 1px), linear-gradient(90deg, rgba(148,163,184,.07) 1px, transparent 1px)', backgroundSize: '22px 22px' }} />
    <div className="absolute left-[18%] top-[14%] h-[70%] w-[62%] rotate-[8deg] rounded-[46%_54%_48%_52%] border border-indigo-300/20 bg-indigo-300/[0.04]" />
    <div className="absolute left-[32%] top-[29%] h-[35%] w-[31%] rounded-[48%_40%_55%_44%] border border-slate-400/10 bg-slate-300/[0.04]" />
    <div className="absolute left-2 top-2 z-10 text-[9px] font-semibold text-slatey-200">High-alert regions</div><div className="absolute right-2 top-2 z-10 flex items-center gap-1 text-[9px] text-brand-300"><span className="h-1.5 w-1.5 animate-pulse rounded-full bg-brand-300" />Live Feed</div>
    <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-0 h-full w-full opacity-70"><path d="M54 24 30 57M54 24 54 51M54 51 75 58M54 51 54 84" fill="none" stroke="#fb7185" strokeOpacity=".42" strokeWidth=".45" strokeDasharray="1.5 1.5" /></svg>
    {regions.map((region, index) => <div key={region.name} className="absolute z-10 -translate-x-1/2 -translate-y-1/2" style={{ left: region.x, top: region.y }}><span className={`absolute -inset-2 rounded-full ${region.tone} opacity-20 blur-md animate-pulse`} style={{ animationDelay: `${index * 180}ms` }} /><span className={`relative flex h-4 w-4 items-center justify-center rounded-full border border-white/70 ${region.tone} shadow-[0_0_12px_rgba(251,113,133,.7)]`}><span className="h-1.5 w-1.5 rounded-full bg-white" /></span><span className="absolute left-5 top-[-3px] whitespace-nowrap rounded bg-ink-950/90 px-1.5 py-0.5 text-[8px] text-slatey-200 shadow-lg"><b>{region.name}</b> <span className="text-slatey-400">{region.count}</span></span></div>)}
  </div>;
}

export function DashboardPage({ onScanNfc, onSimulateNfc, onSimulateInvestigatorNfc }: { onScanNfc?: () => void; onSimulateNfc?: () => void; onSimulateInvestigatorNfc?: () => void }) {
  const [statusOpen, setStatusOpen] = useState(false);
  return <div className="dashboard-page space-y-3">
    <PageHeader title="Dashboard" subtitle="Welcome back, Sarah! Here’s what’s happening today." actions={<div className="flex items-center gap-2"><button onClick={() => setStatusOpen(true)} className="btn-outline flex items-center gap-2 text-xs"><UserRound className="h-4 w-4 text-brand-300" /><span className="hidden sm:inline">Investigator Status</span><span className="h-2 w-2 rounded-full bg-success-400 animate-pulse" /></button><button className="btn-ghost hidden sm:flex items-center gap-2 text-xs"><CalendarDays className="w-4 h-4" /> Last 7 Days <ChevronDown className="w-3.5 h-3.5" /></button></div>} />
    {statusOpen && <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/65 p-4 backdrop-blur-sm" role="dialog" aria-modal="true" aria-label="Investigator live status"><div className="w-full max-w-lg overflow-hidden rounded-2xl border border-brand-400/30 bg-ink-900 shadow-[0_0_50px_rgba(92,109,246,.25)]"><div className="flex items-center justify-between border-b border-ink-700 px-5 py-4"><div className="flex items-center gap-3"><div className="flex h-10 w-10 items-center justify-center rounded-full bg-brand-500/15 text-brand-300"><UserRound className="h-5 w-5" /></div><div><p className="text-sm font-semibold text-slatey-100">Investigator Live Status</p><p className="mt-0.5 text-[10px] text-success-300">● Online · Active duty</p></div></div><button onClick={() => setStatusOpen(false)} className="btn-ghost p-2" aria-label="Close status"><X className="h-4 w-4" /></button></div><div className="space-y-4 p-5"><div className="grid grid-cols-2 gap-3 rounded-xl border border-ink-700 bg-ink-800/40 p-3 text-xs"><div><p className="text-[10px] uppercase tracking-wider text-slatey-500">Investigator ID</p><p className="mt-1 font-mono font-semibold text-brand-200">INV-2024-001</p></div><div><p className="text-[10px] uppercase tracking-wider text-slatey-500">Police ID</p><p className="mt-1 font-mono font-semibold text-brand-200">POL-CHD-042</p></div><div><p className="text-[10px] uppercase tracking-wider text-slatey-500">Officer</p><p className="mt-1 font-medium text-slatey-200">Sarah Connor</p></div><div><p className="text-[10px] uppercase tracking-wider text-slatey-500">Last active</p><p className="mt-1 text-slatey-300">Just now</p></div></div><div className="grid grid-cols-2 gap-3 sm:grid-cols-4">{[['Cases solved','18','text-success-300'],['Active cases','6','text-brand-300'],['Reports filed','24','text-accent-300'],['Alerts reviewed','42','text-warning-300']].map(([label, value, color]) => <div key={label} className="rounded-xl border border-ink-700 bg-ink-800/40 p-3"><p className="text-[10px] leading-tight text-slatey-500">{label}</p><p className={`mt-2 text-xl font-semibold ${color}`}>{value}</p></div>)}</div><div className="rounded-xl border border-brand-500/20 bg-brand-500/5 p-3"><p className="text-[10px] uppercase tracking-wider text-brand-300">Current assignment</p><p className="mt-1 text-sm font-medium text-slatey-100">Cross-domain investigation desk</p><p className="mt-1 text-xs text-slatey-400">Monitoring 6 active cases, 5 priority alerts, and pending evidence reports.</p></div></div></div></div>}
    {(onScanNfc || onSimulateNfc || onSimulateInvestigatorNfc) && <Card className="flex flex-wrap items-center justify-between gap-2 border-cyan-500/25 bg-cyan-950/20 p-3"><div><p className="text-[10px] font-mono uppercase tracking-wider text-cyan-300">Investigator quick access</p><p className="mt-1 text-xs text-slatey-400">Scan or simulate an NFC credential without leaving the dashboard.</p></div><div className="flex flex-wrap gap-2">{onScanNfc && <button onClick={onScanNfc} className="btn-outline border-cyan-500/40 px-2.5 py-1.5 text-[10px] text-cyan-300"><Radio className="h-3.5 w-3.5" /> Scan Evidence</button>}{onSimulateNfc && <button onClick={onSimulateNfc} className="btn-outline px-2.5 py-1.5 text-[10px]"><Radio className="h-3.5 w-3.5" /> Simulate Evidence</button>}{onSimulateInvestigatorNfc && <button onClick={onSimulateInvestigatorNfc} className="btn-primary px-2.5 py-1.5 text-[10px]"><KeyRound className="h-3.5 w-3.5" /> Investigator NFC</button>}</div></Card>}
    <div className="grid grid-cols-5 gap-2">{METRICS.map((metric) => <div key={metric.label} className="min-w-0"><DashboardMetric metric={metric} /></div>)}</div>

    <div className="grid grid-cols-3 gap-2">
      <div className="min-w-0 overflow-hidden"><Card className="h-full overflow-hidden p-2.5"><div className="flex items-center justify-between mb-1.5"><h3 className="text-xs font-semibold text-slatey-100 truncate">Alert Map (Highest Alerts)</h3></div><AlertMapVisual /><div className="mt-1.5 grid grid-cols-2 gap-1 text-[8px] text-slatey-400"><span><i className="inline-block w-2 h-2 rounded-full bg-danger-500 mr-1" />High Alerts <b className="float-right text-slatey-200">95</b></span><span><i className="inline-block w-2 h-2 rounded-full bg-warning-500 mr-1" />Medium Alerts <b className="float-right text-slatey-200">72</b></span><span><i className="inline-block w-2 h-2 rounded-full bg-yellow-400 mr-1" />Low Alerts <b className="float-right text-slatey-200">42</b></span><span><i className="inline-block w-2 h-2 rounded-full bg-accent-500 mr-1" />Informational <b className="float-right text-slatey-200">18</b></span></div></Card></div>
      <div className="min-w-0 overflow-hidden"><Card className="h-full overflow-hidden p-2.5"><div className="flex items-center justify-between mb-1.5"><h3 className="text-xs font-semibold text-slatey-100 truncate">Cases Requiring Attention</h3><button className="text-[10px] text-brand-300 whitespace-nowrap">View All</button></div><div className="space-y-0">{attentionCases.map(([id, title, severity, time]) => <div key={id} className="flex items-start gap-1.5 py-1.5 border-b border-ink-700/50 last:border-0"><div className={`w-5 h-5 rounded-md flex items-center justify-center shrink-0 ${severity === 'HIGH' ? 'bg-danger-500/15 text-danger-300' : 'bg-warning-500/15 text-warning-300'}`}><FolderOpen className="w-2.5 h-2.5" /></div><div className="flex-1 min-w-0"><div className="flex gap-1 items-center min-w-0"><span className="text-[10px] font-semibold text-slatey-100 truncate">{id}</span><span className={`text-[7px] chip border shrink-0 ${severity === 'HIGH' ? 'text-danger-300 border-danger-500/30 bg-danger-500/10' : 'text-warning-300 border-warning-500/30 bg-warning-500/10'}`}>{severity}</span></div><p className="text-[8px] text-slatey-500 truncate">{title}</p></div><span className="text-[8px] text-slatey-500 whitespace-nowrap shrink-0">{time}</span></div>)}</div></Card></div>
      <div className="min-w-0 overflow-hidden"><Card className="h-full overflow-hidden p-2.5"><h3 className="text-xs font-semibold text-slatey-100 mb-1.5 truncate">Alert Distribution</h3><div className="flex items-center gap-2 justify-center py-1 min-w-0"><svg viewBox="0 0 40 40" className="w-20 h-20 shrink-0 -rotate-90" aria-label="Alert distribution donut chart"><circle cx="20" cy="20" r="15.5" fill="none" stroke="currentColor" strokeWidth="6" className="text-ink-700" /><circle cx="20" cy="20" r="15.5" fill="none" stroke="#ef4444" strokeWidth="6" strokeDasharray="27.4 72.6" /><circle cx="20" cy="20" r="15.5" fill="none" stroke="#f97316" strokeWidth="6" strokeDasharray="42.9 57.1" strokeDashoffset="-27.4" /><circle cx="20" cy="20" r="15.5" fill="none" stroke="#eab308" strokeWidth="6" strokeDasharray="16.6 83.4" strokeDashoffset="-70.3" /><circle cx="20" cy="20" r="15.5" fill="none" stroke="#3b82f6" strokeWidth="6" strokeDasharray="10.7 89.3" strokeDashoffset="-86.9" /></svg><div className="space-y-1.5 text-[8px] min-w-0 flex-1">{[['High Priority', '5 (28%)', 'bg-danger-500'], ['Medium Priority', '8 (44%)', 'bg-warning-500'], ['Low Priority', '3 (17%)', 'bg-yellow-400'], ['Informational', '2 (11%)', 'bg-accent-500']].map(([label, value, color]) => <div key={label} className="flex items-center gap-1 min-w-0"><i className={`w-1.5 h-1.5 rounded-full shrink-0 ${color}`} /><span className="text-slatey-400 truncate flex-1">{label}</span><b className="text-slatey-200 shrink-0">{value}</b></div>)}</div></div></Card></div>
    </div>

    <div className="grid grid-cols-12 gap-2">
      <Card className="lg:col-span-5 p-2.5"><div className="flex justify-between mb-1.5"><h3 className="text-xs font-semibold text-slatey-100">Recent Cases</h3><button className="text-[10px] text-brand-300">View All</button></div><div className="overflow-x-auto"><table className="w-full text-[8px]"><thead><tr className="text-left text-slatey-500 uppercase tracking-wider border-b border-ink-700"><th className="pb-1">Case ID</th><th className="pb-1">Title</th><th className="pb-1">Status</th><th className="pb-1">Updated</th></tr></thead><tbody>{recentCases.map(([id, title, status, time]) => <tr key={id} className="border-b border-ink-700/50 last:border-0"><td className="py-1 font-mono text-slatey-300 whitespace-nowrap">{id}</td><td className="py-1 text-slatey-400 max-w-[130px] truncate">{title}</td><td className="py-1"><StatusChip status={status === 'Investigation' ? 'reviewing' : status === 'Under Review' ? 'pending' : status.toLowerCase()} /></td><td className="py-1 text-slatey-500 whitespace-nowrap">{time}</td></tr>)}</tbody></table></div></Card>
      <Card className="lg:col-span-3 p-2.5"><h3 className="text-xs font-semibold text-slatey-100 mb-1.5">Recent Activity</h3><div className="space-y-1.5">{activity.map(([label, time, Icon, color]) => <div key={label} className="flex gap-1.5"><Icon className={`w-3 h-3 ${color} shrink-0 mt-0.5`} /><div><p className="text-[10px] text-slatey-300">{label}</p><p className="text-[8px] text-slatey-500">{time}</p></div></div>)}</div></Card>
      <Card className="lg:col-span-4 p-2.5"><h3 className="text-xs font-semibold text-slatey-100 mb-1.5">Quick Actions</h3><div className="grid grid-cols-2 gap-1">{[[Plus, 'Create Case', 'text-brand-300'], [Bell, 'View Alerts', 'text-danger-300'], [Network, 'Network Analysis', 'text-accent-300'], [MapPin, 'Geospatial Analysis', 'text-success-300'], [Clock3, 'Timeline', 'text-warning-300'], [FileText, 'Reports', 'text-accent-300']].map(([Icon, label, color]) => <button key={label as string} className="flex items-center gap-1.5 p-1.5 rounded-lg border border-ink-700 hover:border-brand-500/40 bg-ink-800/40 text-left"><span className={`w-5 h-5 rounded-full bg-ink-700/70 flex items-center justify-center ${color as string}`}><Icon className="w-3 h-3" /></span><span className="text-[9px] text-slatey-300">{label as string}</span></button>)}</div></Card>
    </div>

    <Card className="p-3"><h3 className="text-sm font-semibold text-slatey-100 mb-2">Data Ingestion Overview</h3><div className="grid grid-cols-4 gap-2">{ingestion.map(([label, time, records, Icon, color, wash]) => <div key={label} className="flex items-center gap-2.5 rounded-lg border border-ink-700/70 bg-ink-800/30 p-2.5 min-w-0"><div className={`w-8 h-8 rounded-full ${wash} flex items-center justify-center shrink-0`}><Icon className={`w-4 h-4 ${color}`} /></div><div className="flex-1 min-w-0"><div className="flex justify-between gap-2"><p className="text-[11px] font-medium text-slatey-200 truncate">{label}</p><CheckCircle2 className="w-3 h-3 text-success-300 shrink-0" /></div><p className="text-[9px] text-slatey-500 mt-0.5 truncate">Last ingestion <span className="text-slatey-300">{time}</span></p><p className="text-[9px] text-slatey-500">Records <b className="text-slatey-200 text-xs float-right">{records}</b></p></div></div>)}</div></Card>
  </div>;
}
