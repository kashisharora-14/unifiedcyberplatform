import { type ReactNode } from 'react';
import {
  ENTITY_TYPE_META,
  RISK_META,
  type Entity,
  type EntityType,
  type Severity,
  SEVERITY_META,
} from '@/data/mockData';
import {
  User,
  Phone,
  Smartphone,
  Globe,
  Landmark,
  AtSign,
  ShieldAlert,
  ShieldCheck,
  ShieldQuestion,
  Info,
  type LucideIcon,
} from 'lucide-react';

export const ENTITY_ICONS: Record<EntityType, LucideIcon> = {
  person: User,
  phone: Phone,
  device: Smartphone,
  ip: Globe,
  bank: Landmark,
  social: AtSign,
};

export function PageHeader({
  title,
  subtitle,
  actions,
}: {
  title: string;
  subtitle?: string;
  actions?: ReactNode;
}) {
  return (
    <div className="flex items-start justify-between gap-4 mb-6">
      <div>
        <h1 className="text-2xl font-semibold text-slatey-50 tracking-tight">{title}</h1>
        {subtitle && <p className="text-sm text-slatey-400 mt-1">{subtitle}</p>}
      </div>
      {actions && <div className="flex items-center gap-2 shrink-0">{actions}</div>}
    </div>
  );
}

export function Card({
  children,
  className = '',
  hover = false,
  id,
}: {
  children: ReactNode;
  className?: string;
  hover?: boolean;
  id?: string;
}) {
  return <div id={id} className={`card ${hover ? 'card-hover' : ''} ${className}`}>{children}</div>;
}

export function SectionTitle({
  children,
  icon: Icon,
  action,
}: {
  children: ReactNode;
  icon?: LucideIcon;
  action?: ReactNode;
}) {
  return (
    <div className="flex items-center justify-between mb-3">
      <div className="flex items-center gap-2">
        {Icon && <Icon className="w-4 h-4 text-slatey-400" />}
        <h3 className="text-sm font-semibold text-slatey-100 uppercase tracking-wider">{children}</h3>
      </div>
      {action}
    </div>
  );
}

export function RiskChip({ risk }: { risk: Entity['risk'] }) {
  const m = RISK_META[risk];
  return <span className={`chip border ${m.chip}`}>{m.label}</span>;
}

export function SeverityChip({ severity }: { severity: Severity }) {
  const m = SEVERITY_META[severity];
  return (
    <span className={`chip border ${m.chip}`}>
      <span className={`w-1.5 h-1.5 rounded-full ${m.dot}`} />
      {m.label}
    </span>
  );
}

export function EntityTypeChip({ type }: { type: EntityType }) {
  const m = ENTITY_TYPE_META[type];
  const Icon = ENTITY_ICONS[type];
  return (
    <span className={`chip ${m.color} bg-ink-700/50 border border-ink-600`}>
      <Icon className="w-3 h-3" />
      {m.label}
    </span>
  );
}

export function StatusChip({ status }: { status: string }) {
  const map: Record<string, string> = {
    active: 'bg-success-500/15 text-success-400 border-success-500/30',
    pending: 'bg-warning-500/15 text-warning-400 border-warning-500/30',
    closed: 'bg-slatey-500/15 text-slatey-300 border-slatey-500/30',
    archived: 'bg-slatey-500/10 text-slatey-400 border-slatey-600',
    new: 'bg-danger-500/15 text-danger-400 border-danger-500/30',
    reviewing: 'bg-warning-500/15 text-warning-400 border-warning-500/30',
    actioned: 'bg-success-500/15 text-success-400 border-success-500/30',
    'false-positive': 'bg-slatey-500/15 text-slatey-300 border-slatey-500/30',
  };
  return <span className={`chip border ${map[status] ?? map.active}`}>{status}</span>;
}

export function EmptyState({
  icon: Icon = Info,
  title,
  hint,
}: {
  icon?: LucideIcon;
  title: string;
  hint?: string;
}) {
  return (
    <div className="flex flex-col items-center justify-center py-12 text-center">
      <Icon className="w-8 h-8 text-slatey-500 mb-2" />
      <p className="text-sm text-slatey-300">{title}</p>
      {hint && <p className="text-xs text-slatey-500 mt-1">{hint}</p>}
    </div>
  );
}

export function RiskShield({ risk }: { risk: Entity['risk'] }) {
  const Icon =
    risk === 'critical' || risk === 'high'
      ? ShieldAlert
      : risk === 'medium'
        ? ShieldQuestion
        : ShieldCheck;
  const color =
    risk === 'critical'
      ? 'text-danger-400'
      : risk === 'high'
        ? 'text-warning-400'
        : risk === 'medium'
          ? 'text-accent-400'
          : 'text-success-400';
  return <Icon className={`w-4 h-4 ${color}`} />;
}

export function DemoBanner() {
  return (
    <div className="flex items-center gap-2 px-3 py-1.5 rounded-md bg-warning-500/10 border border-warning-500/20 text-warning-400 text-xs">
      <Info className="w-3.5 h-3.5" />
      <span>
        Simulated demo data — no real personal information. For demonstration only.
      </span>
    </div>
  );
}
