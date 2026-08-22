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
  FileText,
  Settings,
  ShieldCheck,
  ChevronRight,
  ChevronDown,
  Plus,
  LogOut,
  Radio,
  Zap,
  Bot,
  KeyRound,
  Menu,
  X,
  type LucideIcon,
} from 'lucide-react';
import { type DemoInvestigator, type DemoCaseData } from '@/data/investigatorAuthData';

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
  { key: 'alerts', label: 'Alerts', icon: Bell },
  { key: 'cases', label: 'Cases', icon: FolderKanban },
  { key: 'settings', label: 'Settings', icon: Settings },
];

const CASE_NAV: NavItem[] = [
  { key: 'ingestion', label: 'Data Ingestion', icon: Upload },
  { key: 'network', label: 'Network Analysis', icon: Network },
  { key: 'geospatial', label: 'Geospatial Analysis', icon: Map },
  { key: 'timeline', label: 'Timeline', icon: Clock },
  { key: 'reports', label: 'Reports', icon: FileText },
];

export function useRoute(): [RouteKey, (r: RouteKey) => void] {
  const [route, setRoute] = useState<RouteKey>(() => {
    const h = window.location.hash.replace('#', '').split('?')[0] as RouteKey;
    return NAV.some((n) => n.key === h) ? h : 'dashboard';
  });

  useEffect(() => {
    const onHash = () => {
      const h = window.location.hash.replace('#', '').split('?')[0] as RouteKey;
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
  mobileOpen = false,
  onClose,
}: {
  route: RouteKey;
  onNavigate: (r: RouteKey) => void;
  mobileOpen?: boolean;
  onClose?: () => void;
}) {
  return (
    <>
      {mobileOpen && <button aria-label="Close navigation" onClick={onClose} className="fixed inset-0 z-40 bg-black/60 md:hidden" />}
    <aside className={`fixed inset-y-0 left-0 z-50 w-60 shrink-0 bg-ink-900 border-r border-ink-700/60 flex flex-col h-screen transition-transform duration-200 md:sticky md:top-0 md:z-auto md:translate-x-0 ${mobileOpen ? 'translate-x-0' : '-translate-x-full'}`}>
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
            const casesExpanded = item.key === 'cases' && (route === 'cases' || CASE_NAV.some((child) => child.key === route));
            const active = route === item.key || casesExpanded;
            return (
              <li key={item.key}>
                <button
                  onClick={() => { onNavigate(item.key); onClose?.(); }}
                  className={`w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-sm transition-all duration-150 group ${
                    active
                      ? 'bg-brand-500/15 text-brand-200 border border-brand-500/30'
                      : 'text-slatey-400 hover:bg-ink-800 hover:text-slatey-200 border border-transparent'
                  }`}
                >
                  <item.icon className={`w-4 h-4 shrink-0 ${active ? 'text-brand-300' : ''}`} />
                  <span className="flex-1 text-left">{item.label}</span>
                  {item.key === 'alerts' && <span className="ml-auto rounded-full bg-danger-500/15 px-2 py-0.5 text-[10px] font-semibold text-danger-200">12</span>}
                  {item.key === 'cases' && (casesExpanded ? <ChevronDown className="w-3.5 h-3.5 text-brand-300" /> : <ChevronRight className="w-3.5 h-3.5 text-slatey-500" />)}
                  {active && item.key !== 'cases' && <ChevronRight className="w-3.5 h-3.5 text-brand-300" />}
                </button>
                {item.key === 'cases' && casesExpanded && <div className="ml-1 mt-1 space-y-0.5 rounded-xl bg-brand-500/10 px-2 py-2 border border-brand-400/10">
                  {CASE_NAV.map((child) => {
                    const childActive = route === child.key;
                    return <button key={child.key} onClick={() => { onNavigate(child.key); onClose?.(); }} className={`flex w-full items-center gap-2 rounded-lg px-2 py-2 text-xs transition-colors ${childActive ? 'bg-white/15 text-white' : 'text-slatey-300 hover:bg-white/10 hover:text-white'}`}><span className={`h-2.5 w-2.5 rounded-full border ${childActive ? 'border-white bg-white' : 'border-slatey-300'}`} /><span className="flex-1 text-left">{child.label}</span>{child.key === 'ingestion' && <Plus className="h-3.5 w-3.5" />}</button>;
                  })}
                </div>}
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
    </>
  );
}

export function Topbar({
  onNavigate,
  onSearch,
  onExit,
  onScanNfc,
  onSimulateNfc,
  onSimulateInvestigatorNfc,
  onOpenAssistant,
  currentInvestigator,
  restoredCase,
  nfcActive,
  onMenu,
}: {
  onNavigate: (r: RouteKey) => void;
  onSearch?: (q: string) => void;
  onExit?: () => void;
  onScanNfc?: () => void;
  onSimulateNfc?: () => void;
  onSimulateInvestigatorNfc?: () => void;
  onOpenAssistant?: () => void;
  currentInvestigator?: DemoInvestigator | null;
  restoredCase?: DemoCaseData | null;
  nfcActive?: boolean;
  onMenu?: () => void;
}) {
  const [q, setQ] = useState('');
  return (
    <header className="app-topbar sticky top-0 z-30 bg-ink-900/90 backdrop-blur border-b border-ink-700/60">
      <div className="flex items-center gap-3 px-4 sm:px-6 h-16">
        <button onClick={onMenu} className="btn-ghost p-2 md:hidden" aria-label="Open navigation">{onMenu && <Menu className="h-5 w-5" />}</button>
        {/* Global search */}
        <div className="flex-1 max-w-sm lg:max-w-md hidden md:block">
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
        <div className="flex items-center gap-2 shrink-0 ml-auto">
          
          {/* Investigator NFC Simulation Fallback (High-Priority Hackathon Feature) */}
          <button
            onClick={onSimulateInvestigatorNfc}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-ink-950 font-bold text-xs font-mono shadow-[0_0_15px_rgba(245,158,11,0.4)] transition-all"
            title="Simulate NFC Tap: Officer Arjun (DEMO-X7K29 ➔ CASE-2841)"
          >
            <KeyRound className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Simulate</span>
            <span>Investigator NFC</span>
          </button>

          {/* Real NFC Scan Trigger (User-Activation Compliant for Evidence Card) */}
          <button
            onClick={onScanNfc}
            className="hidden lg:flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-cyan-500/15 border border-cyan-500/40 text-cyan-300 hover:bg-cyan-500/25 text-xs font-mono transition-all"
            title="Scan Physical Crime Scene Metro Card MT-492817"
          >
            <Radio className="w-3.5 h-3.5 animate-pulse" />
            <span>Scan Evidence NFC</span>
          </button>

          {/* AI Case Assistant Toggle */}
          {onOpenAssistant && (
            <button
              onClick={onOpenAssistant}
              className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-cyan-950/60 border border-cyan-500/40 text-cyan-300 hover:bg-cyan-500/20 text-xs font-mono transition-colors"
              title="Open AI Case Intelligence Assistant"
            >
              <Bot className="w-3.5 h-3.5 text-cyan-400 animate-pulse" />
              <span className="hidden xl:inline">Assistant</span>
            </button>
          )}

          {/* Current active case badge */}
          <button
            onClick={() => onNavigate('investigation')}
            className="hidden xl:flex items-center gap-2 px-3 py-1.5 rounded-lg bg-ink-800 border border-ink-700 hover:border-brand-500/40 transition-colors"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-danger-500 animate-pulse-soft" />
            <span className="text-xs text-slatey-400">Case</span>
            <span className="text-xs font-medium text-slatey-100 font-mono">
              {restoredCase?.id || 'CASE-0241'}
            </span>
          </button>

          {/* Profile */}
          <div className="flex items-center gap-2 pl-2 border-l border-ink-700">
            <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-semibold ${
              currentInvestigator
                ? 'bg-gradient-to-br from-cyan-500 to-blue-600 text-ink-950 font-bold shadow-[0_0_10px_rgba(6,182,212,0.4)]'
                : 'bg-gradient-to-br from-brand-500 to-brand-700 text-white'
            }`}>
              {currentInvestigator ? currentInvestigator.avatar : 'KR'}
            </div>
            <div className="hidden xl:block text-left">
              <p className="text-xs font-medium text-slatey-100 leading-none">
                {currentInvestigator ? currentInvestigator.name : 'Insp. K. Rao'}
              </p>
              <p className="text-[10px] text-slatey-500 mt-0.5 font-mono">
                {currentInvestigator ? currentInvestigator.role : 'Lead Investigator'}
              </p>
            </div>
            {onExit && (
              <button onClick={onExit} className="btn-ghost p-1.5 ml-0.5" title="Back to landing page / Logout">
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
    <div className="page-container px-6 py-6 max-w-[1600px] mx-auto animate-fade-in">{children}</div>
  );
}
