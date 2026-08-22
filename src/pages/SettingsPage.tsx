import { USERS, AUDIT_LOG } from '@/data/mockData';
import { PageHeader, Card, SectionTitle, DemoBanner } from '@/components/ui';
import {
  ShieldCheck,
  Lock,
  Users,
  KeyRound,
  ScrollText,
  History,
  CheckCircle2,
  AlertTriangle,
  XCircle,
  Fingerprint,
  Server,
  Database,
} from 'lucide-react';

const ROLES = [
  { name: 'Lead Investigator', access: 'Full read/write, report export, case creation', users: 2, color: 'text-brand-300' },
  { name: 'Investigator', access: 'Assigned cases — read/write entities, ingest data', users: 5, color: 'text-success-400' },
  { name: 'Analyst', access: 'Read + ingest, no export, no case creation', users: 4, color: 'text-accent-400' },
  { name: 'Auditor', access: 'Read-only + audit log access', users: 2, color: 'text-warning-400' },
];

export function SettingsPage() {
  return (
    <div>
      <PageHeader
        title="Settings & Security"
        subtitle="Role-based access control, authentication and audit trail"
        actions={<DemoBanner />}
      />

      {/* Security status banner */}
      <Card className="p-4 mb-4 border-success-500/30">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg bg-success-500/15 border border-success-500/30 flex items-center justify-center">
            <ShieldCheck className="w-5 h-5 text-success-400" />
          </div>
          <div className="flex-1">
            <p className="text-sm font-medium text-slatey-100">Sensitive investigative data is protected</p>
            <p className="text-xs text-slatey-400 mt-0.5">Row-level security enabled · MFA enforced for all investigators · All access logged</p>
          </div>
          <span className="chip text-success-400 bg-success-500/15 border border-success-500/30">Compliant</span>
        </div>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 mb-4">
        {/* Security pillars */}
        <Card className="p-4">
          <SectionTitle icon={Lock}>Data Security Status</SectionTitle>
          <div className="grid grid-cols-2 gap-3">
            {[
              { label: 'Encryption at rest', val: 'AES-256', status: 'ok', icon: Database },
              { label: 'Encryption in transit', val: 'TLS 1.3', status: 'ok', icon: Server },
              { label: 'Row-level security', val: 'Enabled', status: 'ok', icon: ShieldCheck },
              { label: 'MFA enforcement', val: '3 of 4 users', status: 'warn', icon: Fingerprint },
            ].map((s) => {
              const Icon = s.status === 'ok' ? CheckCircle2 : AlertTriangle;
              const color = s.status === 'ok' ? 'text-success-400' : 'text-warning-400';
              return (
                <div key={s.label} className="rounded-lg bg-ink-800 border border-ink-700 p-3">
                  <div className="flex items-center justify-between mb-1">
                    <s.icon className={`w-4 h-4 ${color}`} />
                    <Icon className={`w-3.5 h-3.5 ${color}`} />
                  </div>
                  <p className="text-sm text-slatey-100 font-medium">{s.val}</p>
                  <p className="text-[10px] text-slatey-500">{s.label}</p>
                </div>
              );
            })}
          </div>
        </Card>

        {/* Authentication */}
        <Card className="p-4">
          <SectionTitle icon={KeyRound}>Authentication</SectionTitle>
          <div className="space-y-3">
            {[
              { label: 'Password policy', val: 'Min 14 chars, rotation 90d', status: 'ok' },
              { label: 'Multi-factor auth', val: 'TOTP required for investigators', status: 'ok' },
              { label: 'Session timeout', val: '30 minutes idle', status: 'ok' },
              { label: 'IP allowlist', val: 'Office ranges only', status: 'ok' },
              { label: 'Failed login lockout', val: '5 attempts / 15 min', status: 'ok' },
            ].map((s) => (
              <div key={s.label} className="flex items-center justify-between text-sm">
                <span className="text-slatey-400">{s.label}</span>
                <span className="flex items-center gap-1.5 text-slatey-100">
                  {s.val}
                  <CheckCircle2 className="w-3.5 h-3.5 text-success-400" />
                </span>
              </div>
            ))}
          </div>
        </Card>
      </div>

      {/* Role-based access control */}
      <Card className="p-4 mb-4">
        <SectionTitle icon={Users}>Role-Based Access Control</SectionTitle>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3">
          {ROLES.map((r) => (
            <div key={r.name} className="rounded-lg bg-ink-800 border border-ink-700 p-4">
              <div className="flex items-center justify-between mb-2">
                <span className={`text-sm font-semibold ${r.color}`}>{r.name}</span>
                <span className="chip text-slatey-400 bg-ink-700/50 border border-ink-600 text-[10px]">{r.users} users</span>
              </div>
              <p className="text-xs text-slatey-400">{r.access}</p>
            </div>
          ))}
        </div>
      </Card>

      {/* Users */}
      <Card className="overflow-hidden mb-4">
        <div className="px-4 py-3 border-b border-ink-700/60">
          <SectionTitle icon={Users}>User Accounts</SectionTitle>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-ink-700/60 bg-ink-800/40">
                <th className="text-left font-semibold text-slatey-400 uppercase text-xs tracking-wider px-4 py-3">User</th>
                <th className="text-left font-semibold text-slatey-400 uppercase text-xs tracking-wider px-4 py-3">Role</th>
                <th className="text-left font-semibold text-slatey-400 uppercase text-xs tracking-wider px-4 py-3">Access</th>
                <th className="text-left font-semibold text-slatey-400 uppercase text-xs tracking-wider px-4 py-3">MFA</th>
                <th className="text-left font-semibold text-slatey-400 uppercase text-xs tracking-wider px-4 py-3">Last active</th>
              </tr>
            </thead>
            <tbody>
              {USERS.map((u) => (
                <tr key={u.email} className="border-b border-ink-800 hover:bg-ink-800/40 transition-colors">
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-2.5">
                      <div className="w-8 h-8 rounded-full bg-gradient-to-br from-brand-500 to-brand-700 flex items-center justify-center text-xs font-semibold text-white">
                        {u.name.split(' ').map((n) => n[0]).join('')}
                      </div>
                      <div>
                        <p className="text-slatey-100 font-medium">{u.name}</p>
                        <p className="text-xs text-slatey-500">{u.email}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-3 text-slatey-300">{u.role}</td>
                  <td className="px-4 py-3 text-slatey-300">{u.access}</td>
                  <td className="px-4 py-3">
                    {u.mfa ? (
                      <span className="flex items-center gap-1 text-success-400 text-xs"><CheckCircle2 className="w-3.5 h-3.5" /> Enabled</span>
                    ) : (
                      <span className="flex items-center gap-1 text-danger-400 text-xs"><XCircle className="w-3.5 h-3.5" /> Disabled</span>
                    )}
                  </td>
                  <td className="px-4 py-3 text-slatey-400 text-xs">{u.lastActive}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>

      {/* Audit log */}
      <Card className="overflow-hidden">
        <div className="px-4 py-3 border-b border-ink-700/60">
          <SectionTitle icon={ScrollText}>Audit Log</SectionTitle>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-ink-700/60 bg-ink-800/40">
                <th className="text-left font-semibold text-slatey-400 uppercase text-xs tracking-wider px-4 py-3">Time</th>
                <th className="text-left font-semibold text-slatey-400 uppercase text-xs tracking-wider px-4 py-3">User</th>
                <th className="text-left font-semibold text-slatey-400 uppercase text-xs tracking-wider px-4 py-3">Action</th>
                <th className="text-left font-semibold text-slatey-400 uppercase text-xs tracking-wider px-4 py-3">Target</th>
                <th className="text-left font-semibold text-slatey-400 uppercase text-xs tracking-wider px-4 py-3">IP</th>
              </tr>
            </thead>
            <tbody>
              {AUDIT_LOG.map((a) => (
                <tr key={a.id} className="border-b border-ink-800 hover:bg-ink-800/40 transition-colors">
                  <td className="px-4 py-3 text-slatey-400 font-mono text-xs">{a.time}</td>
                  <td className="px-4 py-3 text-slatey-200">{a.user}</td>
                  <td className="px-4 py-3">
                    <span className={`chip text-[10px] ${
                      a.action === 'EXPORT' ? 'text-warning-400 bg-warning-500/15 border border-warning-500/30'
                        : a.action === 'ALERT' ? 'text-danger-400 bg-danger-500/15 border border-danger-500/30'
                        : a.action === 'FLAG' ? 'text-danger-400 bg-danger-500/15 border border-danger-500/30'
                        : 'text-slatey-300 bg-ink-700/40 border border-ink-600'
                    }`}>{a.action}</span>
                  </td>
                  <td className="px-4 py-3 text-slatey-300 font-mono text-xs">{a.target}</td>
                  <td className="px-4 py-3 text-slatey-400 font-mono text-xs">{a.ip}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>

      {/* Access history note */}
      <Card className="mt-4 p-4">
        <div className="flex items-center gap-3">
          <History className="w-5 h-5 text-slatey-400" />
          <p className="text-xs text-slatey-400">
            All read, write, export and administrative actions are immutably logged. Audit records are retained for 7 years and cannot be modified or deleted by any role.
          </p>
        </div>
      </Card>
    </div>
  );
}
