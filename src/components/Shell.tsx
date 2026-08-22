import { useState, useEffect, type ReactNode } from 'react';
import {
  LayoutDashboard,
  FolderKanban,
  Upload,
  Search as SearchIcon,
  Network,
  Clock,
  Map,
  Bell,
  ScanSearch,
  FileText,
  Settings,
  ShieldCheck,
  ChevronRight,
  LogOut,
  type LucideIcon,
} from 'lucide-react';

export type RouteKey =
  | 'dashboard'
  | 'cases'
  | 'ingestion'
  | 'investigation'
  | 'network'
  | 'timeline'
  | 'geospatial'
  | 'alerts'
  | 'search'
  | 'reports'
  | 'settings';

interface NavItem {
  key: RouteKey;
  label: string;
  icon: LucideIcon;
}

const NAV: NavItem[] = [
  { key: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { key: 'cases', label: 'Cases', icon: FolderKanban },
  { key: 'ingestion', label: 'Data Ingestion', icon: Upload },
  { key: 'investigation', label: 'Investigation', icon: SearchIcon },
  { key: 'network', label: 'Network Analysis', icon: Network },
  { key: 'timeline', label: 'Timeline', icon: Clock },
  { key: 'geospatial', label: 'Geospatial Analysis', icon: Map },
  { key: 'alerts', label: 'Alerts', icon: Bell },
  { key: 'search', label: 'Advanced Search', icon: ScanSearch },
  { key: 'reports', label: 'Reports', icon: FileText },
  { key: 'settings', label: 'Settings', icon: Settings },
];

export function useRoute(): [RouteKey, (r: RouteKey) => void] {
  const [route, setRoute] = useState<RouteKey>(() => {
    const h = window.location.hash.replace('#', '') as RouteKey;
    return NAV.some((n) => n.key === h) ? h : 'dashboard';
  });

  useEffect(() => {
    const onHash = () => {
      const h = window.location.hash.replace('#', '') as RouteKey;
      setRoute(NAV.some((n) => n.key === h) ? h : 'dashboard');
    };
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, []);

  const go = (r: RouteKey) => {
    window.location.hash = r;
    setRoute(r);
  };

  return [route, go];
}

export function Sidebar({
  route,
  onNavigate,
}: {
  route: RouteKey;
  onNavigate: (r: RouteKey) => void;
}) {
  return (
    <aside className="w-60 shrink-0 bg-ink-900 border-r border-ink-700/60 flex flex-col h-screen sticky top-0">
      {/* Logo */}
      <div className="px-5 py-4 border-b border-ink-700/60">
        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-brand-500 to-brand-700 flex items-center justify-center shadow-glow">
            <ShieldCheck className="w-5 h-5 text-white" />
          </div>
          <div>
            <p className="text-base font-semibold text-slatey-50 tracking-tight leading-none">SENTINEL</p>
            <p className="text-[10px] text-slatey-500 mt-1 tracking-wider uppercase">Investigation Platform</p>
          </div>
        </div>
      </div>

      {/* Nav */}
      <nav className="flex-1 overflow-y-auto py-3 px-2">
        <p className="px-3 mb-2 text-[10px] font-semibold text-slatey-500 uppercase tracking-wider">
          Workspace
        </p>
        <ul className="space-y-0.5">
          {NAV.map((item) => {
            const active = route === item.key;
            return (
              <li key={item.key}>
                <button
                  onClick={() => onNavigate(item.key)}
                  className={`w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-sm transition-all duration-150 group ${
                    active
                      ? 'bg-brand-500/15 text-brand-200 border border-brand-500/30'
                      : 'text-slatey-400 hover:bg-ink-800 hover:text-slatey-200 border border-transparent'
                  }`}
                >
                  <item.icon className={`w-4 h-4 shrink-0 ${active ? 'text-brand-300' : ''}`} />
                  <span className="flex-1 text-left">{item.label}</span>
                  {active && <ChevronRight className="w-3.5 h-3.5 text-brand-300" />}
                </button>
              </li>
            );
          })}
        </ul>
      </nav>

      {/* Footer status */}
      <div className="px-3 py-3 border-t border-ink-700/60">
        <div className="rounded-lg bg-ink-800 border border-ink-700 p-3">
          <div className="flex items-center gap-2 mb-1.5">
            <span className="w-2 h-2 rounded-full bg-success-500 animate-pulse-soft" />
            <span className="text-xs text-slatey-300 font-medium">All systems operational</span>
          </div>
          <p className="text-[10px] text-slatey-500">3 data sources synced</p>
        </div>
      </div>
    </aside>
  );
}

export function Topbar({
  onNavigate,
  onSearch,
  onExit,
  onTriggerNfc,
  nfcActive,
}: {
  onNavigate: (r: RouteKey) => void;
  onSearch?: (q: string) => void;
  onExit?: () => void;
  onTriggerNfc?: () => void;
  nfcActive?: boolean;
}) {
  const [q, setQ] = useState('');
  return (
    <header className="sticky top-0 z-30 bg-ink-900/90 backdrop-blur border-b border-ink-700/60">
      <div className="flex items-center gap-4 px-6 h-16">
        {/* Global search */}
        <div className="flex-1 max-w-xl">
          <div className="relative">
            <SearchIcon className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slatey-500" />
            <input
              value={q}
              onChange={(e) => setQ(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter') {
                  onSearch?.(q);
                  onNavigate('search');
                }
              }}
              placeholder="Search phone, account, IP, IMEI, alias or handle..."
              className="input w-full pl-10 pr-4 py-2 text-sm"
            />
          </div>
        </div>

        {/* Center / Right cluster */}
        <div className="flex items-center gap-3 shrink-0 ml-auto">
          {/* NFC Crime Scene Tap Trigger */}
          <button
            onClick={onTriggerNfc}
            className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-cyan-950/40 border border-cyan-500/40 text-cyan-300 hover:bg-cyan-500/20 hover:border-cyan-400 text-xs font-medium transition-all shadow-[0_0_12px_rgba(6,182,212,0.15)] group"
            title="Tap physical NFC card or simulate scan"
          >
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-cyan-500"></span>
            </span>
            <span className="font-mono font-semibold">Simulate NFC Scan</span>
            <span className="text-[9px] bg-cyan-500/20 text-cyan-200 border border-cyan-500/30 px-1.5 py-0.2 rounded uppercase tracking-wider hidden sm:inline">
              Metro Card
            </span>
          </button>

          {/* Current case */}
          <button
            onClick={() => onNavigate('investigation')}
            className="hidden lg:flex items-center gap-2 px-3 py-1.5 rounded-lg bg-ink-800 border border-ink-700 hover:border-brand-500/40 transition-colors"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-danger-500 animate-pulse-soft" />
            <span className="text-xs text-slatey-400">Current case</span>
            <span className="text-xs font-medium text-slatey-100">CASE-0241</span>
          </button>

          {/* Notifications */}
          <button className="relative p-2 rounded-lg hover:bg-ink-800 transition-colors">
            <Bell className="w-4.5 h-4.5 text-slatey-300" />
            <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-danger-500 ring-2 ring-ink-900" />
          </button>

          {/* Profile */}
          <div className="flex items-center gap-2.5 pl-2 border-l border-ink-700">
            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-brand-500 to-brand-700 flex items-center justify-center text-xs font-semibold text-white">
              KR
            </div>
            <div className="hidden xl:block">
              <p className="text-xs font-medium text-slatey-100 leading-none">Insp. K. Rao</p>
              <p className="text-[10px] text-slatey-500 mt-0.5">Lead Investigator</p>
            </div>
            {onExit && (
              <button onClick={onExit} className="btn-ghost p-1.5 ml-1" title="Back to landing page">
                <LogOut className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}

export function PageContainer({ children }: { children: ReactNode }) {
  return (
    <div className="px-6 py-6 max-w-[1600px] mx-auto animate-fade-in">{children}</div>
  );
}
