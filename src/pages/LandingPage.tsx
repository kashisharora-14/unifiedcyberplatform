import { useState, useEffect, useLayoutEffect, useRef } from 'react';
import {
  ShieldCheck,
  Radio,
  Landmark,
  AtSign,
  ArrowRight,
  Phone,
  Globe,
  Smartphone,
  Network,
  Clock,
  MapPin,
  Bell,
  FileText,
  Search,
  Lock,
  Users,
  TrendingUp,
  Zap,
  Database,
  Layers,
  CheckCircle2,
  ChevronRight,
  Menu,
  X,
  Flag,
  CircleDot,
  KeyRound,
} from 'lucide-react';
import { type LucideIcon } from 'lucide-react';
import { LandingGlobe } from '@/components/LandingGlobe';
import gsap from 'gsap';

interface Props {
  onEnter: () => void;
  onSimulateInvestigatorNfc?: () => void;
}

const FLOW_STEPS = [
  { icon: Phone, label: 'Phone Call', color: 'text-accent-400', bg: 'bg-accent-500/10 border-accent-500/30' },
  { icon: Smartphone, label: 'Device / IMEI', color: 'text-slatey-200', bg: 'bg-ink-700/50 border-ink-600' },
  { icon: Globe, label: 'IP Address', color: 'text-warning-400', bg: 'bg-warning-500/10 border-warning-500/30' },
  { icon: Landmark, label: 'Bank Account', color: 'text-success-400', bg: 'bg-success-500/10 border-success-500/30' },
  { icon: TrendingUp, label: 'Large Transaction', color: 'text-danger-400', bg: 'bg-danger-500/10 border-danger-500/30' },
  { icon: AtSign, label: 'Social Activity', color: 'text-pink-300', bg: 'bg-pink-500/10 border-pink-500/30' },
  { icon: MapPin, label: 'Location', color: 'text-brand-300', bg: 'bg-brand-500/10 border-brand-500/30' },
  { icon: Bell, label: 'Alert', color: 'text-danger-400', bg: 'bg-danger-500/10 border-danger-500/30' },
  { icon: FileText, label: 'Investigator Report', color: 'text-slatey-200', bg: 'bg-ink-700/50 border-ink-600' },
];

const LANDING_TIMELINE = [
  { date: '17 Aug 2026', time: '10:02', type: 'Communication', title: 'Phone call recorded', detail: 'A four-minute call connected the primary subject to a known associate.', location: 'Andheri, Mumbai' },
  { date: '17 Aug 2026', time: '10:17', type: 'Device telemetry', title: 'New IP session established', detail: 'The registered device opened a session from a new network identifier.', location: 'Mumbai, Maharashtra' },
  { date: '17 Aug 2026', time: '10:25', type: 'Financial activity', title: 'Unusual transfer detected', detail: '₹4.8 lakh moved between linked accounts, 9.6 times above the 30-day average.', location: 'HDFC → ICICI' },
  { date: '17 Aug 2026', time: '10:31', type: 'Social activity', title: 'Geo-tagged post published', detail: 'A public post was published shortly after the transaction and matched the case alias.', location: 'Bandra, Mumbai' },
  { date: '17 Aug 2026', time: '11:42', type: 'Investigator alert', title: 'Cross-domain alert created', detail: 'Communication, account, device, and location signals were correlated into one alert.', location: 'Case CASE-0312' },
];

const SOURCES = [
  {
    icon: Radio,
    title: 'Telecom CDR / IPDR',
    desc: 'Call detail records, IP session logs, cell-tower handoffs, IMEI/IMSI tracking and SIM-swap detection across carriers.',
    points: ['Voice & SMS CDR analysis', 'IPDR session correlation', 'Cell-tower geolocation', 'SIM swap & dual-SIM detection'],
    color: 'text-accent-400',
    border: 'border-accent-500/30',
    glow: 'bg-accent-500/10',
  },
  {
    icon: Landmark,
    title: 'Banking & Transactions',
    desc: 'Statement ingestion, transaction graphing, velocity analysis, mule-account detection and wallet-to-bank layering traces.',
    points: ['Multi-bank statement ingestion', 'Velocity & outlier detection', 'Mule account networks', 'UPI / wallet / NEFT tracing'],
    color: 'text-success-400',
    border: 'border-success-500/30',
    glow: 'bg-success-500/10',
  },
  {
    icon: AtSign,
    title: 'Social Media Activity',
    desc: 'Handle resolution, posting-cadence anomaly detection, coordinated-activity scoring and geo-tagged movement extraction.',
    points: ['Multi-platform handle linking', 'Coordinated posting detection', 'Geo-tag location extraction', 'Alias & impersonator discovery'],
    color: 'text-pink-300',
    border: 'border-pink-500/30',
    glow: 'bg-pink-500/10',
  },
];

const FEATURES = [
  { icon: Network, title: 'Relationship Graph', desc: 'Interactive cross-domain entity graph linking persons, phones, devices, IPs, accounts and social handles into one connected footprint.' },
  { icon: Clock, title: 'Timeline Reconstruction', desc: 'Chronological fusion of calls, transactions, IP sessions, social posts and location changes into a single investigative timeline.' },
  { icon: Bell, title: 'Anomaly & Alert Engine', desc: 'Pattern-based detection that explains why something is suspicious — not just a label — with severity, related entities and the triggering sequence.' },
  { icon: MapPin, title: 'Geospatial Analysis', desc: 'Cell-tower, IP, transaction and social-derived locations plotted on a map with movement paths and co-location overlap detection.' },
  { icon: Search, title: 'Advanced Search', desc: 'Search any identifier — phone, account, IP, IMEI, IMSI, alias or handle — and get grouped results across all data domains instantly.' },
  { icon: FileText, title: 'Evidence & Reports', desc: 'Generate signed, hashed investigation reports with full chain-of-custody metadata for every piece of ingested evidence.' },
  { icon: Layers, title: 'Data Ingestion Pipeline', desc: 'Upload, validate, normalize, process and correlate raw files from different sources into a unified entity model.' },
  { icon: Lock, title: 'Security & Audit', desc: 'Role-based access control, MFA enforcement, row-level security and immutable audit logging for every read, write and export.' },
];

const STATS = [
  { value: '3', label: 'Data Domains' },
  { value: '6', label: 'Entity Types' },
  { value: '24/7', label: 'Monitoring' },
  { value: '7-yr', label: 'Audit Retention' },
];

const PIPELINE_STEPS = ['Upload', 'Validate', 'Normalize', 'Process', 'Correlate', 'Ready'];

export function LandingPage({ onEnter, onSimulateInvestigatorNfc }: Props) {
  const pageRef = useRef<HTMLDivElement>(null);
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 20);
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(docHeight > 0 ? Math.min(window.scrollY / docHeight, 1) : 0);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useLayoutEffect(() => {
    if (!pageRef.current || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const context = gsap.context(() => {
      gsap.to('.landing-wave', { y: -10, x: 8, rotation: 2, duration: 5.5, ease: 'sine.inOut', repeat: -1, yoyo: true, stagger: 0.8 });
      gsap.to('.landing-glow', { opacity: 0.62, scale: 1.08, duration: 4.5, ease: 'sine.inOut', repeat: -1, yoyo: true });
    }, pageRef);
    return () => context.revert();
  }, []);

  return (
    <div ref={pageRef} id="top" className="landing-page min-h-screen bg-ink-950 text-slatey-200 overflow-x-hidden">
      {/* Indian tricolor scroll progress rail */}
      <div className="hidden">
        {/* Saffron band */}
        <div className="hidden" />
        {/* White band */}
        <div className="hidden" />
        {/* Green band */}
        <div className="hidden" />
        {/* Filled progress — saffron */}
        <div className="absolute top-0 left-0 h-px bg-gradient-to-r from-fuchsia-400 via-brand-400 to-cyan-300 transition-[width] duration-75 ease-out" style={{ width: `${scrollProgress * 100}%` }} />
        {/* Filled progress — white */}
        <div className="hidden" />
        {/* Filled progress — green */}
        <div className="hidden" />
        {/* Ashoka Chakra marker */}
        <div
          className="absolute top-[1px] -translate-x-1/2 transition-[left] duration-75 ease-out"
          style={{ left: `${scrollProgress * 100}%` }}
        >
          <svg width="14" height="14" viewBox="0 0 24 24" className="text-brand-400 drop-shadow-[0_0_4px_rgba(86,140,255,0.6)]">
            <circle cx="12" cy="12" r="10" fill="none" stroke="currentColor" strokeWidth="1.5" />
            <circle cx="12" cy="12" r="1.5" fill="currentColor" />
            {[...Array(12)].map((_, i) => {
              const angle = (i * 30 * Math.PI) / 180;
              const x2 = 12 + 9 * Math.cos(angle);
              const y2 = 12 + 9 * Math.sin(angle);
              return <line key={i} x1="12" y1="12" x2={x2} y2={y2} stroke="currentColor" strokeWidth="0.6" />;
            })}
          </svg>
        </div>
      </div>

      {/* Floating pill navigation */}
      <nav className="fixed top-5 inset-x-0 z-50 px-4">
        <div className={`mx-auto flex h-14 max-w-5xl items-center justify-between rounded-full border px-3 pl-5 shadow-[0_10px_35px_rgba(0,0,0,.35)] backdrop-blur-xl transition-all duration-300 ${scrolled ? 'border-brand-500/30 bg-[#050a1a]/95' : 'border-white/10 bg-[#050a1a]/75'}`}>
          <a href="#top" className="flex items-center gap-2.5">
            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-brand-400 to-brand-700 shadow-glow"><ShieldCheck className="h-4 w-4 text-white" /></div>
            <span className="text-base font-semibold tracking-tight text-white">SENTINEL</span>
          </a>
          <div className="hidden items-center gap-1 md:flex">
            <a href="#correlation" className="rounded-full px-4 py-2 text-sm font-medium text-slatey-400 transition-colors hover:bg-white/5 hover:text-slatey-200">Correlation</a>
            <a href="#sources" className="rounded-full px-4 py-2 text-sm font-medium text-slatey-400 transition-colors hover:bg-white/5 hover:text-slatey-200">Data Sources</a>
            <a href="#features" className="rounded-full px-4 py-2 text-sm font-medium text-slatey-400 transition-colors hover:bg-white/5 hover:text-slatey-200">Capabilities</a>
            <a href="#security" className="rounded-full px-4 py-2 text-sm font-medium text-slatey-400 transition-colors hover:bg-white/5 hover:text-slatey-200">Security</a>
          </div>
          <div className="flex items-center gap-2">
            <button onClick={onEnter} className="rounded-full bg-gradient-to-r from-brand-600 to-brand-500 px-6 py-2.5 text-sm font-semibold text-slatey-100 shadow-[0_0_18px_rgba(86,140,255,.25)] transition-all hover:from-brand-500 hover:to-brand-400">Get Started</button>
            <button onClick={() => setMobileOpen(!mobileOpen)} className="rounded-full p-2 text-slatey-300 hover:bg-white/5 md:hidden">{mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}</button>
          </div>
        </div>
        {mobileOpen && <div className="mx-auto mt-2 max-w-sm rounded-2xl border border-white/10 bg-[#050a1a]/95 p-3 text-center shadow-xl backdrop-blur-xl md:hidden"><div className="grid gap-1"><a href="#correlation" onClick={() => setMobileOpen(false)} className="rounded-lg p-2 text-sm text-slatey-300">Correlation</a><a href="#sources" onClick={() => setMobileOpen(false)} className="rounded-lg p-2 text-sm text-slatey-300">Data Sources</a><a href="#features" onClick={() => setMobileOpen(false)} className="rounded-lg p-2 text-sm text-slatey-300">Capabilities</a><a href="#security" onClick={() => setMobileOpen(false)} className="rounded-lg p-2 text-sm text-slatey-300">Security</a></div></div>}
      </nav>

      {/* Hero */}
      <section className="landing-cosmic relative pt-32 pb-20 px-6 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-ink-950/40 via-transparent to-ink-950 pointer-events-none" />
        <div className="absolute top-20 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-brand-500/10 rounded-full blur-[120px] pointer-events-none" />
        <div className="max-w-7xl mx-auto relative grid items-center gap-4 xl:grid-cols-[minmax(0,0.8fr)_minmax(560px,1.2fr)]">
          <div className="min-w-0 text-center xl:text-left xl:pr-4">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-cyan-400/10 border border-cyan-300/25 text-cyan-200 text-xs font-medium mb-6 animate-fade-in">
            <span className="w-1.5 h-1.5 rounded-full bg-success-500 animate-pulse-soft" />
            Digital investigation platform
          </div>
          <h1 className="text-4xl md:text-6xl font-bold text-slatey-50 tracking-tight leading-[1.08] text-balance mb-5 animate-fade-in">
            <span className="hero-highlight">Sentinel —</span><br />
            Connected intelligence<br />
            for digital investigations
          </h1>
          <p className="text-base text-slatey-300/80 max-w-lg xl:mr-auto mb-8 leading-relaxed animate-fade-in">
            Link telecom, banking and social signals. Find the pattern faster.
          </p>
          <div className="flex flex-col sm:flex-row items-center xl:justify-start justify-center gap-3 mb-12 animate-fade-in">
            <button onClick={onEnter} className="btn-primary text-base px-6 py-3">
              Launch platform
              <ArrowRight className="w-4 h-4" />
            </button>
            {onSimulateInvestigatorNfc && <button onClick={onSimulateInvestigatorNfc} className="btn-outline text-base px-5 py-3 border-amber-400/40 text-amber-200"><KeyRound className="w-4 h-4" /> Investigator NFC</button>}
            <a href="#correlation" className="btn-outline text-base px-6 py-3">
              Explore intelligence
            </a>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-2xl xl:max-w-none mx-auto xl:mx-0">
            {STATS.map((s) => (
              <div key={s.label} className="text-center">
                <p className="text-3xl font-bold text-brand-300">{s.value}</p>
                <p className="text-xs text-slatey-500 mt-1 uppercase tracking-wider">{s.label}</p>
              </div>
            ))}
          </div>
          </div>
          <div className="w-full justify-self-center xl:-mr-32 xl:justify-self-end">
            <LandingGlobe />
          </div>
        </div>
      </section>

      {/* Cross-domain correlation flow */}
      <section id="correlation" className="py-20 px-6 border-t border-ink-800/60">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <p className="text-xs font-semibold text-brand-400 uppercase tracking-wider mb-2">The Core Concept</p>
            <h2 className="text-3xl font-bold text-slatey-50 mb-3">Cross-Domain Correlation</h2>
            <p className="text-slatey-400 max-w-2xl mx-auto">
              The central idea: information from three separate data sources becomes one connected investigation. A phone call leads to a device, to an IP, to a bank account, to a transaction, to a social post, to a location, to an alert, to a report.
            </p>
          </div>

          {/* Evidence timeline */}
          <div className="card overflow-hidden grid-bg">
            <div className="flex items-center justify-between border-b border-ink-700/70 px-5 py-4">
              <div><p className="text-sm font-semibold text-slatey-100">Unified evidence timeline</p><p className="mt-1 text-xs text-slatey-500">One sequence joining communications, devices, money, social activity, and alerts.</p></div>
              <span className="rounded-full border border-brand-500/30 bg-brand-500/10 px-2.5 py-1 text-[10px] font-medium text-brand-200">CASE-0312</span>
            </div>
            <div className="px-5 py-5 md:px-8">
              {LANDING_TIMELINE.map((event, index) => {
                const step = FLOW_STEPS[index];
                const Icon = step.icon;
                return <div key={`${event.date}-${event.time}`} className="relative grid grid-cols-[74px_18px_1fr] gap-3 pb-6 last:pb-0 md:grid-cols-[104px_22px_1fr] md:gap-4">
                  {index < LANDING_TIMELINE.length - 1 && <span className="absolute left-[82px] top-5 h-full w-px bg-gradient-to-b from-brand-400/60 to-ink-700 md:left-[115px]" />}
                  <div className="pt-0.5 text-right"><p className="text-[10px] font-semibold text-slatey-300">{event.date}</p><p className="mt-1 font-mono text-[11px] text-brand-300">{event.time}</p></div>
                  <div className={`relative z-10 mt-0.5 flex h-5 w-5 items-center justify-center rounded-full border ${step.bg}`}><span className="h-1.5 w-1.5 rounded-full bg-current" /></div>
                  <div className="rounded-lg border border-ink-700/70 bg-ink-900/55 px-3 py-2.5 transition-colors hover:border-brand-500/35"><div className="flex flex-wrap items-center justify-between gap-2"><div className="flex items-center gap-2"><Icon className={`h-3.5 w-3.5 ${step.color}`} /><p className="text-xs font-semibold text-slatey-100">{event.title}</p></div><span className="text-[10px] uppercase tracking-wide text-slatey-500">{event.type}</span></div><p className="mt-1.5 text-[11px] leading-relaxed text-slatey-400">{event.detail}</p><div className="mt-2 flex items-center gap-1.5 text-[10px] text-slatey-500"><MapPin className="h-3 w-3 text-brand-300" />{event.location}</div></div>
                </div>;
              })}
            </div>
          </div>

          {/* Example narrative */}
          <div className="mt-8 grid md:grid-cols-3 gap-4">
            {[
              { time: '10:02 AM', icon: Phone, text: 'Suspect makes a 4-minute call to a known associate', color: 'text-accent-400' },
              { time: '10:25 AM', icon: Landmark, text: '₹4.8L transferred from his HDFC account to the associate\'s ICICI account — 9.6× the 30-day average', color: 'text-success-400' },
              { time: '10:31 AM', icon: AtSign, text: 'Instagram post geo-tagged in Mumbai: "New venture dropping soon"', color: 'text-pink-300' },
            ].map((ex, i) => (
              <div key={i} className="card p-4">
                <div className="flex items-center gap-2 mb-2">
                  <ex.icon className={`w-4 h-4 ${ex.color}`} />
                  <span className="text-xs font-mono text-slatey-500">{ex.time}</span>
                </div>
                <p className="text-sm text-slatey-300">{ex.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Data sources */}
      <section id="sources" className="py-20 px-6 border-t border-ink-800/60">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <p className="text-xs font-semibold text-brand-400 uppercase tracking-wider mb-2">Three Data Domains</p>
            <h2 className="text-3xl font-bold text-slatey-50 mb-3">Unified From Raw Sources</h2>
            <p className="text-slatey-400 max-w-2xl mx-auto">
              Each domain is ingested, validated and normalized independently, then correlated into a shared entity model so a phone number, a bank account and a social handle trace back to one person.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-5">
            {SOURCES.map((s) => (
              <div key={s.title} className={`card card-hover p-6 border ${s.border}`}>
                <div className={`w-12 h-12 rounded-xl ${s.glow} border ${s.border} flex items-center justify-center mb-4`}>
                  <s.icon className={`w-6 h-6 ${s.color}`} />
                </div>
                <h3 className="text-lg font-semibold text-slatey-50 mb-2">{s.title}</h3>
                <p className="text-sm text-slatey-400 mb-4 leading-relaxed">{s.desc}</p>
                <ul className="space-y-2">
                  {s.points.map((p) => (
                    <li key={p} className="flex items-start gap-2 text-sm text-slatey-300">
                      <CheckCircle2 className={`w-4 h-4 ${s.color} shrink-0 mt-0.5`} />
                      {p}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Pipeline */}
          <div className="card p-6 mt-8">
            <div className="flex items-center gap-2 mb-4">
              <Layers className="w-4 h-4 text-slatey-400" />
              <h3 className="text-sm font-semibold text-slatey-100 uppercase tracking-wider">Ingestion Pipeline</h3>
            </div>
            <div className="flex items-center gap-1 overflow-x-auto pb-2">
              {PIPELINE_STEPS.map((step, i) => (
                <div key={step} className="flex items-center gap-1 shrink-0">
                  <div className="flex flex-col items-center gap-1.5">
                    <div className={`w-9 h-9 rounded-full flex items-center justify-center text-xs font-semibold border ${
                      i < 4 ? 'bg-success-500/15 text-success-400 border-success-500/40'
                        : i === 4 ? 'bg-warning-500/15 text-warning-400 border-warning-500/40'
                        : 'bg-ink-700 text-slatey-500 border-ink-600'
                    }`}>
                      {i < 4 ? <CheckCircle2 className="w-4 h-4" /> : i + 1}
                    </div>
                    <span className={`text-[11px] ${i < 5 ? 'text-slatey-300' : 'text-slatey-500'}`}>{step}</span>
                  </div>
                  {i < PIPELINE_STEPS.length - 1 && <ChevronRight className="w-3.5 h-3.5 text-slatey-600 mx-0.5" />}
                </div>
              ))}
            </div>
            <p className="text-xs text-slatey-500 mt-2">
              Raw files from different domains are normalized into shared entities, then correlated to build the cross-domain investigation graph.
            </p>
          </div>

          <div className="relative mt-8 overflow-hidden rounded-2xl border border-fuchsia-400/25 bg-[radial-gradient(circle_at_82%_20%,rgba(236,72,153,.28),transparent_26%),radial-gradient(circle_at_18%_80%,rgba(120,78,45,.3),transparent_32%),linear-gradient(115deg,#24102d,#11193b_55%,#0c2440)] p-6 md:p-8">
            <div className="landing-glow landing-wave pointer-events-none absolute -right-16 -top-20 h-56 w-56 rounded-full border border-orange-200/20 bg-[radial-gradient(circle_at_35%_30%,#9b7658,#3b3142_45%,#10162c_72%)] opacity-80 shadow-[0_0_70px_rgba(236,72,153,.22)]" />
            <div className="relative grid gap-6 md:grid-cols-[1.4fr_.8fr] md:items-center">
              <div><p className="text-[10px] font-semibold uppercase tracking-[.2em] text-pink-300">From raw signal to evidence</p><h3 className="mt-2 max-w-xl text-2xl font-semibold text-slatey-50">Every connection adds context to the investigation.</h3><p className="mt-3 max-w-xl text-sm leading-relaxed text-slatey-300">The platform brings scattered records together, preserves the source trail, and gives investigators one clear view of what happened, when it happened, and which entities were involved.</p><button onClick={onEnter} className="mt-5 btn-primary">Explore the workspace <ArrowRight className="h-4 w-4" /></button></div>
              <div className="grid grid-cols-3 gap-2 text-center"><div className="rounded-xl border border-white/10 bg-white/5 p-3"><p className="text-xl font-semibold text-pink-200">01</p><p className="mt-1 text-[10px] text-slatey-400">Ingest</p></div><div className="rounded-xl border border-white/10 bg-white/5 p-3"><p className="text-xl font-semibold text-orange-200">02</p><p className="mt-1 text-[10px] text-slatey-400">Correlate</p></div><div className="rounded-xl border border-white/10 bg-white/5 p-3"><p className="text-xl font-semibold text-brand-200">03</p><p className="mt-1 text-[10px] text-slatey-400">Explain</p></div></div>
            </div>
          </div>
        </div>
      </section>

      {/* Features grid */}
      <section id="features" className="py-20 px-6 border-t border-ink-800/60">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <p className="text-xs font-semibold text-brand-400 uppercase tracking-wider mb-2">Platform Capabilities</p>
            <h2 className="text-3xl font-bold text-slatey-50 mb-3">Everything an Investigation Needs</h2>
            <p className="text-slatey-400 max-w-2xl mx-auto">
              From the first data upload to the final evidence-backed report, Sentinel covers the full investigative workflow.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {FEATURES.map((f) => (
              <div key={f.title} className="card card-hover p-5">
                <div className="w-10 h-10 rounded-lg bg-brand-500/10 border border-brand-500/20 flex items-center justify-center mb-3">
                  <f.icon className="w-5 h-5 text-brand-300" />
                </div>
                <h3 className="text-sm font-semibold text-slatey-100 mb-1.5">{f.title}</h3>
                <p className="text-xs text-slatey-400 leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Dashboard preview mockup */}
      <section className="py-20 px-6 border-t border-ink-800/60">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-10">
            <p className="text-xs font-semibold text-brand-400 uppercase tracking-wider mb-2">The Workspace</p>
            <h2 className="text-3xl font-bold text-slatey-50 mb-3">Built for Investigators</h2>
            <p className="text-slatey-400 max-w-2xl mx-auto">
              A dark, high-density workspace designed for serious analytical work — not a generic admin dashboard.
            </p>
          </div>

          {/* Stylized dashboard mockup */}
          <div className="card p-2 overflow-hidden">
            <div className="rounded-lg overflow-hidden">
              {/* Mock topbar */}
              <div className="flex items-center gap-3 px-4 py-3 bg-ink-900 border-b border-ink-700/60">
                <div className="flex items-center gap-2">
                  <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-brand-500 to-brand-700 flex items-center justify-center">
                    <ShieldCheck className="w-4 h-4 text-white" />
                  </div>
                  <span className="text-xs font-semibold text-slatey-100">SENTINEL</span>
                </div>
                <div className="flex-1 max-w-md mx-auto">
                  <div className="h-7 rounded-lg bg-ink-800 border border-ink-600 flex items-center px-3">
                    <Search className="w-3 h-3 text-slatey-500 mr-2" />
                    <span className="text-[11px] text-slatey-500">Search phone, account, IP, IMEI, alias or handle...</span>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <div className="h-7 px-2.5 rounded-lg bg-ink-800 border border-ink-700 flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-danger-500" />
                    <span className="text-[10px] text-slatey-300">CASE-0241</span>
                  </div>
                  <div className="w-7 h-7 rounded-full bg-gradient-to-br from-brand-500 to-brand-700" />
                </div>
              </div>

              {/* Mock body */}
              <div className="flex bg-ink-850">
                {/* Sidebar */}
                <div className="w-44 shrink-0 border-r border-ink-700/60 p-2 space-y-1 hidden sm:block">
                  {['Dashboard', 'Cases', 'Data Ingestion', 'Investigation', 'Network Analysis', 'Timeline', 'Geospatial', 'Alerts', 'Search', 'Reports', 'Settings'].map((item, i) => (
                    <div key={item} className={`flex items-center gap-2 px-2.5 py-1.5 rounded-md text-[11px] ${i === 0 ? 'bg-brand-500/15 text-brand-200 border border-brand-500/30' : 'text-slatey-500'}`}>
                      <span className={`w-1 h-1 rounded-full ${i === 0 ? 'bg-brand-400' : 'bg-slatey-600'}`} />
                      {item}
                    </div>
                  ))}
                </div>

                {/* Content */}
                <div className="flex-1 p-4 space-y-3">
                  {/* KPI row */}
                  <div className="grid grid-cols-3 md:grid-cols-6 gap-2">
                    {[
                      { l: 'Active Cases', v: '4', c: 'text-brand-300' },
                      { l: 'Persons', v: '11', c: 'text-danger-400' },
                      { l: 'Entities', v: '38', c: 'text-accent-400' },
                      { l: 'Susp. Txns', v: '23', c: 'text-warning-400' },
                      { l: 'Alerts', v: '7', c: 'text-danger-400' },
                      { l: 'Sources', v: '3', c: 'text-success-400' },
                    ].map((k) => (
                      <div key={k.l} className="rounded-lg bg-ink-800 border border-ink-700 p-2.5">
                        <p className={`text-base font-bold ${k.c}`}>{k.v}</p>
                        <p className="text-[9px] text-slatey-500">{k.l}</p>
                      </div>
                    ))}
                  </div>

                  {/* Graph + chart row */}
                  <div className="grid md:grid-cols-3 gap-3">
                    <div className="md:col-span-2 rounded-lg bg-ink-800 border border-ink-700 p-3 grid-bg h-48">
                      <div className="flex items-center justify-center h-full">
                        <MiniGraph />
                      </div>
                    </div>
                    <div className="rounded-lg bg-ink-800 border border-ink-700 p-3 h-48">
                      <p className="text-[10px] text-slatey-500 uppercase tracking-wider mb-2">Anomaly Trends</p>
                      <MiniChart />
                    </div>
                  </div>

                  {/* Alert row */}
                  <div className="grid md:grid-cols-2 gap-3">
                    <div className="rounded-lg bg-ink-800 border border-ink-700 p-3 space-y-2">
                      <p className="text-[10px] text-slatey-500 uppercase tracking-wider">Recent Alerts</p>
                      {['Rapid fund transfer after communication', 'VPN exit-node banking access'].map((a, i) => (
                        <div key={a} className="flex items-center gap-2">
                          <span className={`w-1.5 h-1.5 rounded-full ${i === 0 ? 'bg-danger-500' : 'bg-warning-500'}`} />
                          <span className="text-[11px] text-slatey-300 truncate">{a}</span>
                        </div>
                      ))}
                    </div>
                    <div className="rounded-lg bg-ink-800 border border-ink-700 p-3 space-y-2">
                      <p className="text-[10px] text-slatey-500 uppercase tracking-wider">Recent Activity</p>
                      {['Insp. K. Rao flagged transaction', 'System generated alert ALR-1042'].map((a) => (
                        <div key={a} className="flex items-center gap-2">
                          <span className="w-1.5 h-1.5 rounded-full bg-brand-500" />
                          <span className="text-[11px] text-slatey-300 truncate">{a}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Security section */}
      <section id="security" className="py-20 px-6 border-t border-ink-800/60">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <p className="text-xs font-semibold text-brand-400 uppercase tracking-wider mb-2">Built for Sensitive Data</p>
            <h2 className="text-3xl font-bold text-slatey-50 mb-3">Security by Design</h2>
            <p className="text-slatey-400 max-w-2xl mx-auto">
              Sensitive investigative data is protected at every layer — from encryption to access control to immutable audit logging.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              { icon: Lock, title: 'Encryption', desc: 'AES-256 at rest, TLS 1.3 in transit across all data stores and connections.' },
              { icon: Users, title: 'Role-Based Access', desc: 'Lead Investigator, Investigator, Analyst and Auditor roles with scoped permissions.' },
              { icon: ShieldCheck, title: 'Row-Level Security', desc: 'Database-level enforcement ensures investigators only see their assigned cases.' },
              { icon: Database, title: 'Immutable Audit Log', desc: 'Every read, write, export and admin action is logged and retained for 7 years.' },
            ].map((s) => (
              <div key={s.title} className="card p-5">
                <div className="w-10 h-10 rounded-lg bg-success-500/10 border border-success-500/20 flex items-center justify-center mb-3">
                  <s.icon className="w-5 h-5 text-success-400" />
                </div>
                <h3 className="text-sm font-semibold text-slatey-100 mb-1.5">{s.title}</h3>
                <p className="text-xs text-slatey-400 leading-relaxed">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 px-6 border-t border-ink-800/60 relative overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-brand-500/10 rounded-full blur-[120px] pointer-events-none" />
        <div className="max-w-3xl mx-auto text-center relative">
          <Zap className="w-10 h-10 text-brand-400 mx-auto mb-4" />
          <h2 className="text-3xl md:text-4xl font-bold text-slatey-50 mb-4 text-balance">
            Ready to investigate with cross-domain intelligence?
          </h2>
          <p className="text-slatey-400 mb-8 max-w-xl mx-auto">
            Launch the demo platform and explore a fully simulated cyber-fraud investigation across telecom, banking and social data.
          </p>
          <button onClick={onEnter} className="btn-primary text-base px-6 py-3">
            Launch Investigation Dashboard
            <ArrowRight className="w-4 h-4" />
          </button>
          <p className="text-xs text-slatey-600 mt-4">
            Simulated demo data — no real personal information. For demonstration only.
          </p>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-ink-800/60 px-6 py-8">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-brand-500 to-brand-700 flex items-center justify-center">
              <ShieldCheck className="w-4 h-4 text-white" />
            </div>
            <div>
              <p className="text-sm font-semibold text-slatey-100">SENTINEL</p>
              <p className="text-[10px] text-slatey-500">Digital Investigation & Multi-Source Analytics Platform</p>
            </div>
          </div>
          <div className="flex items-center gap-6 text-xs text-slatey-500">
            <a href="#sources" className="hover:text-slatey-300 transition-colors">Data Sources</a>
            <a href="#features" className="hover:text-slatey-300 transition-colors">Capabilities</a>
            <a href="#security" className="hover:text-slatey-300 transition-colors">Security</a>
          </div>
          <p className="text-xs text-slatey-600">Simulated demo environment</p>
        </div>
      </footer>

      {/* Floating scroll progress badge */}
      {false && scrollProgress > 0.02 && scrollProgress < 0.98 && (
        <div className="fixed bottom-6 right-6 z-50 animate-fade-in">
          <div className="card px-3 py-2.5 flex items-center gap-2.5 shadow-card-hover">
            <div className="flex flex-col gap-px">
              <div className="w-6 h-[3px] rounded-full bg-[#FF9933]" style={{ opacity: 0.3 + scrollProgress * 0.7 }} />
              <div className="w-6 h-[3px] rounded-full bg-slatey-50" style={{ opacity: 0.3 + scrollProgress * 0.7 }} />
              <div className="w-6 h-[3px] rounded-full bg-[#138808]" style={{ opacity: 0.3 + scrollProgress * 0.7 }} />
            </div>
            <div className="text-center">
              <p className="text-sm font-bold text-slatey-100 tabular-nums leading-none">{Math.round(scrollProgress * 100)}<span className="text-xs text-slatey-500">%</span></p>
              <p className="text-[9px] text-slatey-500 mt-0.5">scroll</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function MiniGraph() {
  const nodes = [
    { x: 50, y: 20, c: '#5a8cff', r: 4 },
    { x: 28, y: 45, c: '#22d3ee', r: 3 },
    { x: 72, y: 40, c: '#f59e0b', r: 3 },
    { x: 45, y: 65, c: '#10b981', r: 3 },
    { x: 65, y: 70, c: '#ec4899', r: 3 },
    { x: 20, y: 75, c: '#9fb0cc', r: 2.5 },
  ];
  const edges = [[0,1],[0,2],[0,3],[1,5],[2,3],[3,4],[2,4]];
  return (
    <svg viewBox="0 0 100 100" className="w-full h-full" preserveAspectRatio="xMidYMid meet">
      {edges.map((e, i) => (
        <line key={i} x1={nodes[e[0]].x} y1={nodes[e[0]].y} x2={nodes[e[1]].x} y2={nodes[e[1]].y} stroke="#243352" strokeWidth="0.4" />
      ))}
      {nodes.map((n, i) => (
        <g key={i}>
          <circle cx={n.x} cy={n.y} r={n.r + 2} fill={n.c} fillOpacity="0.12" />
          <circle cx={n.x} cy={n.y} r={n.r} fill={n.c} fillOpacity="0.4" stroke={n.c} strokeWidth="0.5" />
        </g>
      ))}
    </svg>
  );
}

function MiniChart() {
  const data = [8, 12, 6, 15, 9, 18, 22];
  const max = Math.max(...data);
  return (
    <svg viewBox="0 0 100 40" className="w-full h-32" preserveAspectRatio="none">
      <defs>
        <linearGradient id="miniGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#5a8cff" stopOpacity="0.4" />
          <stop offset="100%" stopColor="#5a8cff" stopOpacity="0" />
        </linearGradient>
      </defs>
      {(() => {
        const pts = data.map((d, i) => `${(i / (data.length - 1)) * 92 + 4},${36 - (d / max) * 28}`);
        return <polygon points={`${pts.join(' ')} 96,36 4,36`} fill="url(#miniGrad)" />;
      })()}
      {data.map((d, i) => {
        const x = (i / (data.length - 1)) * 92 + 4;
        const y = 36 - (d / max) * 28;
        return <circle key={i} cx={x} cy={y} r="1" fill="#5a8cff" />;
      })}
      {(() => {
        const pts = data.map((d, i) => `${(i / (data.length - 1)) * 92 + 4},${36 - (d / max) * 28}`);
        return <polyline points={pts.join(' ')} fill="none" stroke="#5a8cff" strokeWidth="0.8" />;
      })()}
    </svg>
  );
}
