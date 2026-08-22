import { useEffect, useState } from 'react';
import { jsPDF } from 'jspdf';
import { ALERTS, CASES, GRAPH_EDGES, GRAPH_NODES, LOCATIONS, TIMELINE, type CaseRecord } from '@/data/mockData';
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
  CheckCircle2,
  type LucideIcon,
  Printer,
  Share2,
  Download,
  BarChart3,
  ShieldAlert,
  Link2,
} from 'lucide-react';

const TABS = ['Overview', 'Entities', 'Data Sources', 'Alerts', 'Timeline', 'Network', 'Locations', 'Reports'] as const;
type Tab = (typeof TABS)[number];

export function LegacyCasesPage({ onOpenCase }: { onOpenCase?: (c: CaseRecord) => void }) {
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

const CASE_TOOLS = [
  { label: 'Reports', description: 'Generate and review case reports', icon: FileText, route: 'reports' },
  { label: 'Timeline', description: 'Trace events across the case', icon: Clock, route: 'timeline' },
  { label: 'Alerts', description: 'Review priority case signals', icon: Bell, route: 'alerts' },
  { label: 'Geospatial Analysis', description: 'Explore locations and movement', icon: MapIcon, route: 'geospatial' },
  { label: 'Network Analysis', description: 'Follow connected entities', icon: Network, route: 'network' },
];
const CASE_SUMMARY: { label: string; value: number; change: string; icon: LucideIcon; color: string; wash: string }[] = [
  { label: 'Total Cases', value: CASES.length, change: '12% from last week', icon: FolderKanban, color: 'text-brand-300', wash: 'bg-brand-500/15' },
  { label: 'Under Investigation', value: CASES.filter((c) => c.status === 'active').length, change: '8% from last week', icon: Search, color: 'text-danger-300', wash: 'bg-danger-500/15' },
  { label: 'Pending Review', value: CASES.filter((c) => c.status === 'pending').length, change: '5% from last week', icon: Clock, color: 'text-warning-300', wash: 'bg-warning-500/15' },
  { label: 'Closed Cases', value: CASES.filter((c) => c.status === 'closed').length, change: '15% from last week', icon: CheckCircle2, color: 'text-success-300', wash: 'bg-success-500/15' },
];

function LegacyCaseNetworkConsole({ caseId }: { caseId: string }) {
  const seed = [...caseId].reduce((sum, char) => sum + char.charCodeAt(0), 0);
  const nodes = GRAPH_NODES.filter((_, index) => (index + seed) % 4 !== 0);
  const ids = new Set(nodes.map((node) => node.id));
  const edges = GRAPH_EDGES.filter((edge) => ids.has(edge.from) && ids.has(edge.to));
  const byId = new Map(nodes.map((node) => [node.id, node]));
  const color = (risk: string) => risk === 'critical' ? '#ff4f68' : risk === 'high' ? '#ffad56' : '#5de5f7';
  return <div className="relative h-[500px] overflow-hidden rounded-xl border border-cyan-300/20 bg-[#03090d]" style={{ backgroundImage: 'radial-gradient(circle at 50% 45%, rgba(23,126,151,.14), transparent 42%), linear-gradient(rgba(74,184,204,.055) 1px, transparent 1px), linear-gradient(90deg, rgba(74,184,204,.055) 1px, transparent 1px)', backgroundSize: 'auto, 42px 42px, 42px 42px' }}><div className="absolute left-3 top-3 z-10 text-[10px] tracking-[.18em] text-cyan-100/80">CASE NETWORK · {caseId}</div><div className="absolute right-3 top-3 z-10 text-[9px] tracking-widest text-cyan-200/70"><span className="mr-1 inline-block h-1.5 w-1.5 animate-pulse rounded-full bg-red-400" /> LIVE GRAPH</div><svg viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-0 h-full w-full"><g opacity=".2" fill="none" stroke="#5de5f7" strokeWidth=".25"><ellipse cx="50" cy="50" rx="37" ry="32" /><ellipse cx="50" cy="50" rx="25" ry="21" /><path d="M10 50h80M50 12v76" /></g>{edges.map((edge, index) => { const a = byId.get(edge.from); const b = byId.get(edge.to); if (!a || !b) return null; return <line key={`${edge.from}-${edge.to}-${index}`} x1={a.x} y1={a.y} x2={b.x} y2={b.y} stroke={edge.kind === 'transacts' ? '#ffad56' : '#5de5f7'} strokeOpacity=".62" strokeWidth=".55" strokeDasharray="2 1.5" className="network-edge-flow" />; })}{nodes.map((node) => <g key={node.id}><circle cx={node.x} cy={node.y} r="4.5" fill={color(node.risk)} fillOpacity=".12" stroke={color(node.risk)} strokeOpacity=".45" /><circle cx={node.x} cy={node.y} r="2" fill={color(node.risk)} stroke="#e6fcff" strokeOpacity=".6" strokeWidth=".3" /><text x={node.x + 3.5} y={node.y - 2} fill="#d7eef3" fontSize="2.2">{node.label.length > 16 ? `${node.label.slice(0, 16)}…` : node.label}</text></g>)}</svg><div className="absolute bottom-3 left-3 rounded border border-cyan-300/15 bg-[#061319]/85 px-2 py-1 text-[8px] tracking-wider text-cyan-100/65">{nodes.length} NODES · {edges.length} RELATIONSHIPS</div></div>;
}

function personPortrait(name: string, accent: string) {
  const initials = name.split(' ').map((part) => part[0]).join('');
  return `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop stop-color="${accent}"/><stop offset="1" stop-color="#071116"/></linearGradient></defs><rect width="100" height="100" rx="50" fill="url(#g)"/><circle cx="50" cy="40" r="19" fill="#c98668"/><path d="M29 40c3-23 39-31 43 1-8-8-14-11-23-10-9 0-14 4-20 9z" fill="#171217"/><path d="M21 96c4-25 18-38 29-38 13 0 27 13 30 38" fill="#132c38"/><text x="50" y="88" text-anchor="middle" font-family="Arial" font-size="10" fill="#d9f7fb" letter-spacing="2">${initials}</text></svg>`)}`;
}

function CaseNetworkConsole({ caseId }: { caseId: string }) {
  const [selected, setSelected] = useState<string | null>(null);
  const [phase, setPhase] = useState('READY');
  const [revealed, setRevealed] = useState<string[]>([]);
  const [relationship, setRelationship] = useState<string | null>(null);
  const people = [
    { id: 'raj', name: 'Raj Sharma', city: 'Delhi', x: 55, y: 25, risk: 'HIGH', role: 'PRIMARY SUSPECT', accent: '#7c3aed' },
    { id: 'arjun', name: 'Arjun Narang', city: 'Mumbai', x: 32, y: 57, risk: 'MEDIUM', role: 'ASSOCIATE', accent: '#0e7490' },
    { id: 'priya', name: 'Priya Gupta', city: 'Hyderabad', x: 58, y: 54, risk: 'HIGH', role: 'FINANCIAL LINK', accent: '#be185d' },
    { id: 'rajeev', name: 'Rajeev Singh', city: 'Bengaluru', x: 54, y: 84, risk: 'MEDIUM', role: 'CONTACT', accent: '#047857' },
    { id: 'kiran', name: 'Kiran Bhat', city: 'Kolkata', x: 76, y: 58, risk: 'MEDIUM', role: 'ASSOCIATE', accent: '#b45309' },
  ];
  const links = [
    { from: 'raj', to: 'arjun', type: 'PHONE CALL', detail: '12 calls · 41m 22s · CDR / TELECOM' },
    { from: 'raj', to: 'priya', type: 'BANK TRANSACTION', detail: '₹4,85,000 · HDFC •••• 9921 · BANK / FINANCE' },
    { from: 'raj', to: 'rajeev', type: 'DEVICE HANDSHAKE', detail: '4 sessions · IMEI 3547•••921 · DEVICE / OSINT' },
    { from: 'raj', to: 'kiran', type: 'LOCATION CO-OCCURRENCE', detail: '600m radius · 8 events · GEO / DEVICE' },
  ];
  const beginScan = (id: string) => {
    setSelected(id); setRelationship(null); setRevealed([]); setPhase('SEARCHING');
    window.setTimeout(() => setPhase('NETWORK FOUND'), 900);
    links.forEach((link, index) => window.setTimeout(() => setRevealed((current) => [...current, link.to]), 1200 + index * 380));
    window.setTimeout(() => setPhase('TRAVERSAL COMPLETE'), 2800);
  };
  const active = people.find((person) => person.id === selected);
  return <div className="case-network-canvas relative grid min-h-[500px] grid-cols-1 overflow-hidden rounded-xl border border-cyan-300/20 bg-[#02080b] lg:grid-cols-[minmax(0,1fr)_250px]" style={{ backgroundImage: 'radial-gradient(circle at 48% 46%, rgba(12,102,127,.1), transparent 45%)' }}>
    <div className="relative min-h-[500px] overflow-hidden" style={{ backgroundImage: 'linear-gradient(rgba(83,180,205,.045) 1px, transparent 1px), linear-gradient(90deg, rgba(83,180,205,.045) 1px, transparent 1px)', backgroundSize: '38px 38px' }}>
      <div className="absolute left-3 top-3 z-20 text-[10px] tracking-[.18em] text-cyan-100/80">CASE NETWORK · {caseId}</div><div className="absolute right-3 top-3 z-20 flex items-center gap-2 text-[9px] tracking-widest text-cyan-200/70"><span className="h-1.5 w-1.5 animate-pulse rounded-full bg-red-400" /> {phase}</div>
      <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-0 h-full w-full"><path d="M43 9 51 7 57 12 65 11 69 17 76 20 73 27 84 31 82 38 89 43 83 49 78 49 75 56 68 59 65 67 61 69 57 78 54 95 49 87 45 79 40 70 35 65 28 60 25 54 20 50 23 43 28 38 30 31 34 27 33 20 39 16Z" fill="#18313a" fillOpacity=".34" stroke="#70dff3" strokeOpacity=".25" strokeWidth=".55" />{selected && <g className="case-radar"><circle cx="55" cy="50" r="19" fill="none" stroke="#59e3f5" strokeOpacity=".28" strokeWidth=".5" strokeDasharray="2 2" /><path d="M55 50 72 31" stroke="#59e3f5" strokeOpacity=".7" strokeWidth=".7" /></g>}{selected && links.map((link, index) => { const a = people.find((p) => p.id === link.from); const b = people.find((p) => p.id === link.to); if (!a || !b || !revealed.includes(link.to)) return null; return <line key={link.to} x1={a.x} y1={a.y} x2={b.x} y2={b.y} stroke={index === 1 ? '#ffad56' : '#ff596e'} strokeWidth=".7" strokeDasharray="2 1.5" className="network-edge-flow" />; })}{people.map((person) => { const isPrimary = person.id === 'raj'; const visible = isPrimary || revealed.includes(person.id); const isSelected = selected === person.id; return <g key={person.id} onClick={() => isPrimary || visible ? (isPrimary ? beginScan(person.id) : setRelationship(person.id)) : undefined} className={visible ? 'cursor-pointer' : ''} opacity={visible ? 1 : .22}><circle cx={person.x} cy={person.y} r={isSelected ? 6 : 5} fill={person.risk === 'HIGH' ? '#ff4f68' : '#ffad56'} fillOpacity=".12" stroke={person.risk === 'HIGH' ? '#ff4f68' : '#ffad56'} strokeWidth=".8" /><circle cx={person.x} cy={person.y} r="2.8" fill={person.risk === 'HIGH' ? '#ff4f68' : '#ffad56'} /><text x={person.x + 4} y={person.y - 2} fill="#d7eef3" fontSize="2.5" fontWeight="600">{person.name}</text><text x={person.x + 4} y={person.y + 1} fill="#78a6b2" fontSize="1.8">{person.role}</text></g>; })}</svg>
      <div className="pointer-events-none absolute inset-0">{people.map((person) => { const visible = !selected || person.id === 'raj' || revealed.includes(person.id); return <button key={person.id} onClick={() => !selected ? beginScan(person.id) : person.id !== 'raj' && visible ? setRelationship(person.id) : undefined} className={`pointer-events-auto absolute -translate-x-1/2 -translate-y-1/2 transition-all duration-500 ${visible ? 'opacity-100' : 'pointer-events-none opacity-0'}`} style={{ left: `${person.x}%`, top: `${person.y}%` }}><span className={`block rounded-full p-0.5 ${selected === person.id ? 'bg-cyan-300 shadow-[0_0_24px_#5de5f7]' : 'bg-red-400/80 shadow-[0_0_18px_#ff4f68]'}`}><img src={personPortrait(person.name, person.accent)} alt={person.name} className="h-10 w-10 rounded-full border border-white/70 object-cover" /></span><span className="mt-1 block whitespace-nowrap rounded bg-[#061319]/90 px-1.5 py-0.5 text-[8px] text-cyan-50">{person.name}</span></button>; })}</div>
      <div className="absolute bottom-3 left-3 rounded border border-cyan-300/15 bg-[#061319]/85 px-2 py-1 text-[8px] tracking-wider text-cyan-100/65">NEO4J · {revealed.length ? `${revealed.length} CONNECTIONS REVEALED` : '5 TARGETS DETECTED'}</div>
    </div>
    <aside className="border-t border-cyan-300/15 bg-[#050f14]/95 p-3 lg:border-l lg:border-t-0"><div className="mb-3 text-[10px] tracking-[.16em] text-cyan-100/75">LIVE SUBJECT ANALYSIS</div>{active ? <><div className="mb-3 flex items-center gap-2"><div className="flex h-10 w-10 items-center justify-center rounded-full border border-red-400/60 bg-red-400/15 text-xs text-red-200">{active.name.split(' ').map((part) => part[0]).join('')}</div><div><p className="text-xs font-semibold text-slatey-100">{active.name}</p><p className="text-[9px] text-slatey-500">{active.role} · {active.city}</p></div></div><div className="grid grid-cols-2 gap-1.5 text-[9px]"><div className="rounded border border-cyan-300/10 bg-cyan-300/[0.04] p-2"><span className="block text-slatey-500">NETWORK DEGREE</span><b className="text-cyan-200">{revealed.length + 2}</b></div><div className="rounded border border-cyan-300/10 bg-cyan-300/[0.04] p-2"><span className="block text-slatey-500">RISK SCORE</span><b className="text-red-300">92</b></div><div className="rounded border border-cyan-300/10 bg-cyan-300/[0.04] p-2"><span className="block text-slatey-500">EXPOSURE</span><b className="text-orange-300">₹18.4L</b></div><div className="rounded border border-cyan-300/10 bg-cyan-300/[0.04] p-2"><span className="block text-slatey-500">DEVICES</span><b className="text-cyan-200">4</b></div></div></> : <div className="rounded border border-cyan-300/10 bg-cyan-300/[0.04] p-3 text-[10px] text-slatey-500">Select a glowing suspect target to begin network traversal.</div>}{relationship && <div className="mt-3 rounded border border-orange-300/25 bg-orange-300/[0.05] p-3"><div className="text-[9px] tracking-widest text-orange-200">RELATIONSHIP EVIDENCE</div><p className="mt-2 text-xs font-semibold text-slatey-100">{links.find((link) => link.to === relationship)?.type}</p><p className="mt-1 text-[10px] leading-relaxed text-slatey-400">{links.find((link) => link.to === relationship)?.detail}</p></div>}<div className="mt-4 border-t border-cyan-300/10 pt-3 text-[9px] text-slatey-500">Click connected people after traversal to inspect calls, transactions, locations, and device evidence.</div></aside>
  </div>;
}

export function CasesPage({ onOpenCase }: { onOpenCase?: (c: CaseRecord) => void }) {
  const [q, setQ] = useState('');
  const [status, setStatus] = useState('all');
  const [dragging, setDragging] = useState(false);
  const [queuedFiles, setQueuedFiles] = useState<string[]>([]);
  const [showCreate, setShowCreate] = useState(false);
  useEffect(() => {
    document.getElementById('case-ingestion')?.classList.toggle('hidden', !showCreate);
  }, [showCreate]);
  const filtered = CASES.filter((c) => {
    const matchesQuery = !q || `${c.id} ${c.name}`.toLowerCase().includes(q.toLowerCase());
    return matchesQuery && (status === 'all' || c.status === status);
  });
  const addFiles = (files: FileList | null) => {
    if (!files) return;
    setQueuedFiles((current) => [...current, ...Array.from(files).map((file) => file.name)]);
  };
  const openTool = (route: string) => { window.location.hash = route; };

  return <div className="space-y-4">
    <PageHeader title="Cases" subtitle="Manage and monitor all investigation cases" actions={<button onClick={() => setShowCreate((current) => !current)} className="btn-primary"><Plus className="w-4 h-4" /> New Case</button>} />

    <div className="grid grid-cols-2 gap-3 xl:grid-cols-4">{CASE_SUMMARY.map(({ label, value, change, icon: Icon, color, wash }) => <Card key={label} className="p-4"><div className="flex items-center gap-3"><div className={`flex h-10 w-10 items-center justify-center rounded-full ${wash}`}><Icon className={`h-5 w-5 ${color}`} /></div><div><p className="text-xs text-slatey-400">{label}</p><p className="mt-0.5 text-2xl font-semibold text-slatey-50">{value}</p><p className="mt-1 text-[10px] text-success-300">↗ {change}</p></div></div></Card>)}</div>

    <Card id="case-ingestion" className="p-4 border-brand-500/25 bg-brand-500/[0.03]"><div className="flex items-center justify-between mb-3"><div><h2 className="text-sm font-semibold text-slatey-100">Create a new case</h2><p className="text-xs text-slatey-500 mt-1">Drop your investigation files here to start data ingestion.</p></div><div className="hidden sm:flex items-center gap-2 text-[10px] text-slatey-500"><Database className="w-4 h-4 text-brand-300" /> CDR · IPDR · Banking · Social</div></div><label onDragOver={(e) => { e.preventDefault(); setDragging(true); }} onDragLeave={() => setDragging(false)} onDrop={(e) => { e.preventDefault(); setDragging(false); addFiles(e.dataTransfer.files); }} className={`flex min-h-[128px] cursor-pointer flex-col items-center justify-center rounded-xl border border-dashed transition-colors ${dragging ? 'border-brand-300 bg-brand-500/10' : 'border-ink-600 bg-ink-900/40 hover:border-brand-500/50 hover:bg-ink-800/50'}`}><input type="file" multiple className="hidden" onChange={(e) => addFiles(e.target.files)} /><div className="mb-2 flex h-10 w-10 items-center justify-center rounded-full bg-brand-500/15 text-brand-300"><Upload className="h-5 w-5" /></div><p className="text-sm font-medium text-slatey-200">Drag and drop files here</p><p className="mt-1 text-[11px] text-slatey-500">or click to browse · CSV, JSON, XLSX, PDF</p></label>{queuedFiles.length > 0 && <div className="mt-3 flex flex-wrap gap-2">{queuedFiles.map((file, index) => <span key={`${file}-${index}`} className="chip border border-success-500/30 bg-success-500/10 text-success-300"><CheckCircle2 className="h-3 w-3" />{file}</span>)}</div>}</Card>

    <div className="flex flex-wrap items-center gap-2"><div className="relative min-w-[220px] flex-1"><Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slatey-500" /><input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search cases..." className="input w-full pl-10" /></div>{['all', 'active', 'pending', 'closed', 'archived'].map((value) => <button key={value} onClick={() => setStatus(value)} className={`rounded-md border px-2.5 py-1.5 text-xs font-medium capitalize ${status === value ? 'tab-active' : 'tab-idle border-ink-700'}`}>{value}</button>)}</div>

    <div><div className="mb-2 flex items-center justify-between"><h2 className="text-sm font-semibold text-slatey-100">Your cases <span className="ml-1 text-xs font-normal text-slatey-500">{filtered.length} total</span></h2><span className="text-[10px] text-slatey-500">Select a case to open its workspace</span></div><div className="grid grid-cols-1 gap-3 md:grid-cols-2 xl:grid-cols-3">{filtered.map((c) => <button key={c.id} onClick={() => onOpenCase?.(c)} className="card card-hover p-4 text-left transition-all"><div className="flex items-start justify-between gap-3"><div className="flex min-w-0 items-center gap-2.5"><div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-brand-500/25 bg-brand-500/10"><FolderKanban className="h-4 w-4 text-brand-300" /></div><div className="min-w-0"><p className="truncate text-sm font-semibold text-slatey-100">{c.name}</p><p className="mt-0.5 font-mono text-[10px] text-slatey-500">{c.id}</p></div></div><ChevronRight className="h-4 w-4 shrink-0 text-slatey-600" /></div><p className="mt-3 line-clamp-2 text-xs leading-relaxed text-slatey-400">{c.summary}</p><div className="mt-4 flex items-center gap-2"><StatusChip status={c.status} /><SeverityChip severity={c.priority} /></div><div className="mt-4 flex items-center justify-between border-t border-ink-700/60 pt-3 text-[10px] text-slatey-500"><span>{c.entities} entities · {c.alerts} alerts</span><span>{c.lastActivity}</span></div></button>)}</div>{filtered.length === 0 && <Card className="p-8"><EmptyState title="No cases match your filters" /></Card>}</div>

    <div><h2 className="mb-2 text-sm font-semibold text-slatey-100">Case workspace tools</h2><div className="grid grid-cols-2 gap-2 md:grid-cols-3 xl:grid-cols-5">{CASE_TOOLS.map(({ label, description, icon: Icon, route }) => <button key={label} onClick={() => openTool(route)} className="card card-hover flex items-center gap-3 p-3 text-left"><span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-ink-700/70 text-brand-300"><Icon className="h-4 w-4" /></span><span className="min-w-0"><span className="block truncate text-xs font-medium text-slatey-200">{label}</span><span className="mt-0.5 block truncate text-[10px] text-slatey-500">{description}</span></span></button>)}</div></div>
  </div>;
}

export function CaseDetailPage({ caseRecord }: { caseRecord: CaseRecord }) {
  const [tab, setTab] = useState<Tab>('Overview');
  const caseSeed = [...caseRecord.id].reduce((sum, char) => sum + char.charCodeAt(0), 0);
  const investigatorPhoto = `https://randomuser.me/api/portraits/${caseSeed % 2 === 0 ? 'women' : 'men'}/${(caseSeed % 60) + 1}.jpg`;
  const caseLocations = LOCATIONS.filter((_, index) => (index + caseSeed) % 3 !== 0);
  const caseTimeline = TIMELINE.map((event) => ({ ...event, caseId: caseRecord.id }));
  const caseAlerts = ALERTS.slice(0, Math.max(3, Math.min(caseRecord.alerts, ALERTS.length)));
  useEffect(() => {
    const legacyPrintButton = Array.from(document.querySelectorAll('button')).find((button) => button.textContent?.includes('Save as PDF')) as HTMLButtonElement | undefined;
    if (legacyPrintButton) legacyPrintButton.style.display = 'none';
    const shareButton = Array.from(document.querySelectorAll('button')).find((button) => button.textContent?.includes('Share')) as HTMLButtonElement | undefined;
    if (shareButton && !shareButton.parentElement?.querySelector('[data-report-download]')) {
      const downloadButton = document.createElement('button');
      downloadButton.dataset.reportDownload = 'true';
      downloadButton.className = 'btn-primary text-xs';
      downloadButton.textContent = 'Download PDF';
      downloadButton.addEventListener('click', downloadReport);
      shareButton.parentElement?.insertBefore(downloadButton, shareButton);
    }
    const evidenceHeading = Array.from(document.querySelectorAll('h3')).find((heading) => heading.textContent?.includes('Chronology & Location Evidence'));
    evidenceHeading?.closest('.card')?.classList.add('report-evidence-appendix');
    const reportPhoto = document.querySelector('.printable-report img') as HTMLImageElement | null;
    if (reportPhoto) {
      reportPhoto.src = investigatorPhoto;
      reportPhoto.onerror = () => {
        reportPhoto.onerror = null;
        reportPhoto.src = personPortrait(caseRecord.investigator, '#4338ca');
      };
    }
  }, [tab]);
  const [exporting, setExporting] = useState(false);
  const downloadReport = async () => {
    if (exporting) return;
    setExporting(true);
    try {
      const pdf = new jsPDF({ orientation: 'portrait', unit: 'mm', format: 'a4' });
      const left = 16; const right = 194; let y = 18;
      const dossierSection = (title: string, body: string) => { heading(title); paragraph(body, 8.5); };
      const page = () => { pdf.setFillColor(7, 17, 22); pdf.rect(0, 0, 210, 297, 'F'); };
      const heading = (title: string) => { if (y > 260) { pdf.addPage(); page(); y = 18; } pdf.setFillColor(93, 229, 247); pdf.setFont('helvetica', 'bold'); pdf.setFontSize(12); pdf.text(title, left, y); y += 7; };
      const paragraph = (text: string, size = 9) => { pdf.setFont('helvetica', 'normal'); pdf.setFontSize(size); pdf.setTextColor(180, 211, 220); const lines = pdf.splitTextToSize(text, right - left); if (y + lines.length * (size * .48) > 276) { pdf.addPage(); page(); y = 18; } pdf.text(lines, left, y); y += lines.length * (size * .48) + 5; };
      const card = (label: string, value: string, x: number, width: number) => { pdf.setFillColor(13, 27, 36); pdf.setDrawColor(35, 89, 106); pdf.roundedRect(x, y, width, 20, 2, 2, 'FD'); pdf.setFont('helvetica', 'normal'); pdf.setFontSize(7); pdf.setTextColor(112, 157, 169); pdf.text(label.toUpperCase(), x + 4, y + 7); pdf.setFont('helvetica', 'bold'); pdf.setFontSize(10); pdf.setTextColor(225, 247, 250); pdf.text(value, x + 4, y + 15); };
      page(); pdf.setFont('helvetica', 'bold'); pdf.setFontSize(8); pdf.setTextColor(93, 229, 247); pdf.text('DIGITAL INVESTIGATION REPORT', left, y); y += 9; pdf.setFontSize(21); pdf.setTextColor(225, 247, 250); pdf.text(caseRecord.name, left, y); y += 7; pdf.setFont('helvetica', 'normal'); pdf.setFontSize(9); pdf.setTextColor(112, 157, 169); pdf.text(`${caseRecord.id} · Opened ${caseRecord.created} · Investigator ${caseRecord.investigator}`, left, y); try { pdf.addSvgAsImage(personPortrait(caseRecord.investigator, '#4338ca'), 170, 15, 24, 24); } catch { /* omit portrait if rendering is unavailable */ }
      y += 14; const cardWidth = 42; card('Status', caseRecord.status, left, cardWidth); card('Priority', caseRecord.priority, left + 45, cardWidth); card('Entities', String(caseRecord.entities), left + 90, cardWidth); card('Alerts', String(caseRecord.alerts), left + 135, cardWidth); y += 28;
      heading('Executive Summary'); paragraph(caseRecord.summary, 10); heading('Investigation Scope'); paragraph('Cross-domain review of people, communications, devices, financial activity, IP sessions, locations, and social identities linked to this case.'); heading('Key Findings'); paragraph(`${caseRecord.entities} linked entities and ${caseRecord.alerts} alerts require correlation across the evidence timeline. High-priority relationships should be validated before the case is closed.`); heading('Evidence Sources'); paragraph('Telecom CDR/IPDR records · Banking statements and transactions · Device and IP session data · Social media activity · Geospatial observations.');
      dossierSection('1. Case Metadata & Legal Classification', `This case is ${caseRecord.id}, marked ${caseRecord.priority.toLowerCase()} priority and currently ${caseRecord.status}. It was opened on ${caseRecord.created} and is assigned to ${caseRecord.investigator}. This report summarises the available investigation data; original evidence remains the authority.`);
      dossierSection('2. Section 63 BSA / 65B IEA Electronic Evidence Certificate', 'This certificate section is ready for the authorised officer to complete. Record where each file came from, when it was collected, its hash value, the software used, where it is stored, and who kept it. The downloaded report is not a substitute for the signed statutory certificate.' );
      dossierSection('3. Executive Synopsis & Modus Operandi', `${caseRecord.summary} The suspected activity is being reviewed across messages, money movement, devices, locations, and online identities. These are working findings and must be checked against the original records before they are treated as proof.`);
      dossierSection('4. Entity Resolution Findings (Golden Profiles & Alias Clusters)', `The case currently contains ${caseRecord.entities} linked entities. The system groups names, phone numbers, accounts, devices, and locations that may belong together. Each suggested match should be confirmed with reliable identity or subscriber records.`);
      dossierSection('5. Network Graph & GDS Algorithmic Analysis (PageRank & Louvain)', `The graph contains ${GRAPH_NODES.length} nodes and ${GRAPH_EDGES.length} connections. Centrality and PageRank highlight the most connected or influential entities, while Louvain groups closely connected communities. These scores help investigators decide where to look first; they do not prove criminal responsibility.`);
      dossierSection('6. Financial Flow & Money Mule Layering Trail', 'Follow each transfer from sender to receiver and record the amount, time, account, and next destination. Look for fast pass-through transfers, repeated beneficiaries, circular movement, or accounts shared with devices and people. Confirm every financial finding with bank-issued records.' );
      dossierSection('7. Geospatial Movement & Telemetry Tracking (Cell Tower / IPDR / RFID)', `${caseLocations.length} location records are available. Each record should be read with its timestamp, accuracy range, source, and collection method. A tower or device location shows an estimated area, not an exact address or automatic proof that a person was present.`);
      heading('8. Unified Chronological Forensic Timeline');
      caseTimeline.slice(0, 8).forEach((event, index) => { if (y > 270) { pdf.addPage(); page(); y = 18; heading('Chronology · Continued'); } pdf.setFillColor(90, 140, 255); pdf.circle(left + 2, y - 1, 1.4, 'F'); pdf.setFont('helvetica', 'bold'); pdf.setFontSize(8.5); pdf.setTextColor(225, 247, 250); pdf.text(`${index + 1}. ${event.title}`, left + 7, y); pdf.setFont('helvetica', 'normal'); pdf.setFontSize(7.5); pdf.setTextColor(112, 157, 169); pdf.text(new Date(event.time).toLocaleString('en-IN', { day: '2-digit', month: 'short', hour: '2-digit', minute: '2-digit' }), 150, y); y += 4; const lines = pdf.splitTextToSize(event.detail, 164); pdf.text(lines, left + 7, y); y += lines.length * 3.5 + 5; });
      heading('Location Trace'); caseLocations.slice(0, 6).forEach((point) => { pdf.setFillColor(13, 27, 36); pdf.setDrawColor(35, 89, 106); pdf.roundedRect(left, y, right - left, 13, 1.5, 1.5, 'FD'); pdf.setFont('helvetica', 'bold'); pdf.setFontSize(8); pdf.setTextColor(225, 247, 250); pdf.text(point.label, left + 4, y + 5); pdf.setFont('helvetica', 'normal'); pdf.setFontSize(7); pdf.setTextColor(150, 190, 200); pdf.text(`${point.source.toUpperCase()} · ±${point.accuracy}m · ${new Date(point.time).toLocaleString('en-IN', { day: '2-digit', month: 'short', hour: '2-digit', minute: '2-digit' })}`, left + 4, y + 10); y += 16; });
      dossierSection('9. Evidentiary Matrix & Statutory Offenses', 'Map every finding to its source exhibit, hash, custodian, collection method, corroborating record, and applicable statutory provision. Potential offences and legal classifications must be entered by the investigating or prosecuting authority after reviewing the facts and jurisdiction-specific law.' );
      heading('Recommended Next Actions'); paragraph('Validate high-risk relationships, review linked account and communication evidence, attach verified source files, and obtain investigator approval before issuing the final report.');
      dossierSection('10. Attestation & Sign-off', `Prepared for review by ${caseRecord.investigator}. Examiner signature: ____________________    Date: ____________________. Supervising officer: ____________________    Date: ____________________. The signer confirms that the report has been reviewed against preserved source evidence and that limitations or pending certificates are disclosed.`);
      pdf.setFontSize(7); pdf.setTextColor(90, 140, 150); pdf.text(`Generated by Sentinel · ${new Date().toLocaleString()}`, left, 287);
      pdf.setFillColor(7, 17, 22); pdf.rect(166, 12, 32, 32, 'F');
      pdf.save(`${caseRecord.id}-investigation-report.pdf`);
    } finally { setExporting(false); }
  };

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
      <div className="mb-4 grid gap-3 md:grid-cols-3"><Card className="p-3"><p className="text-[10px] uppercase tracking-wider text-brand-300">Investigation scope</p><p className="mt-2 text-xs leading-relaxed text-slatey-400">Cross-domain review of people, communications, devices, financial activity, locations, and social identities linked to this case.</p></Card><Card className="p-3"><p className="text-[10px] uppercase tracking-wider text-warning-300">Key findings</p><p className="mt-2 text-xs leading-relaxed text-slatey-400">{caseRecord.entities} entities and {caseRecord.alerts} alerts require correlation across the evidence timeline.</p></Card><Card className="p-3"><p className="text-[10px] uppercase tracking-wider text-success-300">Next actions</p><p className="mt-2 text-xs leading-relaxed text-slatey-400">Validate high-risk relationships, attach verified evidence, and prepare the final report.</p></Card></div>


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
            <NetworkGraph height={380} caseId={caseRecord.id} />
          </Card>
        </div>
      )}

      {tab === 'Entities' && (
        <Card className="p-4">
          <SectionTitle icon={Users}>Case Entities</SectionTitle>
          <p className="mb-4 text-xs text-slatey-500">Entities linked to {caseRecord.id} across telecom, banking, device, network, and social evidence.</p>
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
        <div><div className="mb-3 flex items-center justify-between"><div><h3 className="text-sm font-semibold text-slatey-100">Ingested case evidence</h3><p className="mt-1 text-xs text-slatey-500">Source files normalized and correlated for this case.</p></div><span className="chip border border-success-500/30 bg-success-500/10 text-success-300">All synced</span></div><div className="grid grid-cols-1 gap-4 md:grid-cols-3">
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
        </div></div>
      )}

      {tab === 'Alerts' && (
        <Card className="p-4">
          <SectionTitle icon={Bell}>Case Alerts</SectionTitle>
          <p className="mb-3 text-xs text-slatey-500">{caseRecord.alerts} alerts associated with {caseRecord.id}. Select an alert to review the evidence that generated it.</p><div className="space-y-2">{caseAlerts.map((alert) => <div key={alert.id} className="flex items-start gap-3 rounded-lg border border-ink-700 bg-ink-800/40 p-3"><ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-danger-300" /><div className="min-w-0 flex-1"><div className="flex flex-wrap items-center gap-2"><span className="font-mono text-xs text-slatey-200">{alert.id}</span><SeverityChip severity={alert.severity} /><span className="text-[10px] text-slatey-500">{alert.status}</span></div><p className="mt-1 text-xs font-medium text-slatey-200">{alert.type}</p><p className="mt-1 text-[10px] leading-relaxed text-slatey-500">{alert.reason}</p></div></div>)}</div>
        </Card>
      )}

      {tab === 'Timeline' && (
        <Card className="p-4">
          <SectionTitle icon={Clock}>Case Timeline</SectionTitle>
          <Timeline events={caseTimeline} />
        </Card>
      )}

      {tab === 'Network' && (
        <Card className="p-4">
          <SectionTitle icon={Network}>Network Analysis</SectionTitle>
          <NetworkGraph height={620} caseId={caseRecord.id} />
        </Card>
      )}

      {tab === 'Locations' && (
        <Card className="p-4">
          <SectionTitle icon={MapIcon}>Location Data</SectionTitle>
          <MapView height={460} points={caseLocations} />
        </Card>
      )}

      {tab === 'Reports' && (
        <Card className="p-4">
          <div className="flex flex-wrap items-center justify-between gap-3"><SectionTitle icon={FileText}>Case Report</SectionTitle><div className="flex gap-2"><button onClick={() => window.print()} className="btn-outline text-xs"><Printer className="h-3.5 w-3.5" /> Save as PDF</button><button onClick={() => navigator.share?.({ title: `${caseRecord.id} Investigation Report`, text: `${caseRecord.name} · ${caseRecord.id}` })} className="btn-ghost text-xs"><Share2 className="h-3.5 w-3.5" /> Share</button></div></div><article className="printable-report rounded-xl border border-ink-700 bg-ink-900/60 p-5"><div className="flex items-start justify-between gap-4 border-b border-ink-700 pb-4"><div><p className="text-[10px] uppercase tracking-[.18em] text-brand-300">Digital Investigation Report</p><h2 className="mt-1 text-xl font-semibold text-slatey-50">{caseRecord.name}</h2><p className="mt-1 font-mono text-xs text-slatey-500">{caseRecord.id} · opened {caseRecord.created}</p></div><img src="https://i.pravatar.cc/80?img=12" alt="Assigned investigator" className="h-12 w-12 rounded-full border border-brand-500/40 object-cover" /></div><div className="mt-4 grid grid-cols-2 gap-3 md:grid-cols-4">{[['Status', caseRecord.status], ['Priority', caseRecord.priority], ['Entities', String(caseRecord.entities)], ['Alerts', String(caseRecord.alerts)]].map(([label, value]) => <div key={label} className="rounded-lg border border-ink-700 bg-ink-800/50 p-3"><p className="text-[10px] uppercase text-slatey-500">{label}</p><p className="mt-1 text-sm font-semibold text-slatey-100">{value}</p></div>)}</div><div className="mt-5 grid gap-5 md:grid-cols-2"><div><h3 className="text-sm font-semibold text-slatey-100">Executive summary</h3><p className="mt-2 text-xs leading-relaxed text-slatey-400">{caseRecord.summary}</p></div><div><h3 className="text-sm font-semibold text-slatey-100">Investigator</h3><p className="mt-2 text-xs text-slatey-400">{caseRecord.investigator}</p><p className="mt-1 text-xs text-slatey-500">Last activity: {caseRecord.lastActivity}</p></div></div><div className="mt-5 border-t border-ink-700 pt-4"><h3 className="text-sm font-semibold text-slatey-100">Evidence overview</h3><div className="mt-2 grid gap-2 text-xs text-slatey-400 md:grid-cols-3"><span><Link2 className="mr-1 inline h-3.5 w-3.5 text-brand-300" />{caseRecord.entities} linked entities</span><span><ShieldAlert className="mr-1 inline h-3.5 w-3.5 text-danger-300" />{caseRecord.alerts} alerts reviewed</span><span><BarChart3 className="mr-1 inline h-3.5 w-3.5 text-success-300" />{caseTimeline.length} timeline events</span></div></div></article>
        </Card>
      )}
      {tab === 'Reports' && <Card className="mt-4 p-4"><SectionTitle icon={Clock}>Chronology & Location Evidence</SectionTitle><div className="grid gap-5 lg:grid-cols-2"><div className="relative ml-2 border-l border-brand-500/25 pl-5">{caseTimeline.slice(0, 7).map((event) => <div key={event.id} className="relative pb-4 last:pb-0"><span className="absolute -left-[25px] top-1 h-3 w-3 rounded-full border-2 border-ink-900 bg-brand-400 shadow-[0_0_10px_rgba(90,140,255,.7)]" /><div className="flex flex-wrap justify-between gap-2"><p className="text-xs font-medium text-slatey-100">{event.title}</p><time className="font-mono text-[10px] text-slatey-500">{new Date(event.time).toLocaleString('en-IN', { day: '2-digit', month: 'short', hour: '2-digit', minute: '2-digit' })}</time></div><p className="mt-1 text-[10px] leading-relaxed text-slatey-500">{event.detail}</p></div>)}</div><div className="grid gap-2 sm:grid-cols-2">{caseLocations.slice(0, 4).map((point) => <div key={point.id} className="rounded-lg border border-ink-700 bg-ink-800/40 p-3"><div className="flex items-center gap-2"><MapIcon className="h-3.5 w-3.5 text-success-300" /><p className="truncate text-xs font-medium text-slatey-200">{point.label}</p></div><p className="mt-2 text-[10px] text-slatey-500">{new Date(point.time).toLocaleString('en-IN', { day: '2-digit', month: 'short', hour: '2-digit', minute: '2-digit' })}</p><p className="mt-1 text-[10px] text-slatey-500">{point.source.toUpperCase()} · ±{point.accuracy}m</p></div>)}</div></div></Card>}
    </div>
  );
}
