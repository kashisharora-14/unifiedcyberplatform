import { useState } from 'react';
import { TRANSACTIONS, CALLS, SOCIAL, ALERTS, LOCATIONS, ENTITIES, fmtMoney } from '@/data/mockData';
import { PageHeader, Card, SectionTitle, SeverityChip, DemoBanner } from '@/components/ui';
import { FileText, Download, CheckCircle2, Lock, Shield, FileCheck2, Clock, Hash, User } from 'lucide-react';

const REPORT_SECTIONS = [
  'Investigation Summary',
  'Key Entities',
  'Relationship Analysis',
  'Timeline',
  'Suspicious Transactions',
  'Call Analysis',
  'Social Activity',
  'Location Analysis',
  'Detected Anomalies',
  'Alerts',
  'Evidence',
];

const EVIDENCE = [
  { id: 'EV-001', name: 'airtel_cdr_0817.csv', type: 'CDR', hash: 'sha256:a1b2c3d4…e5f6', collected: '2026-08-17 09:14', by: 'Insp. K. Rao', chain: 3 },
  { id: 'EV-002', name: 'hdfc_stmt_4421.pdf', type: 'Bank statement', hash: 'sha256:9f8e7d6c…b3a2', collected: '2026-08-17 10:40', by: 'Insp. K. Rao', chain: 2 },
  { id: 'EV-003', name: 'instagram_rohanm.json', type: 'Social export', hash: 'sha256:1a2b3c4d…5e6f', collected: '2026-08-17 12:05', by: 'Sgt. M. Iyer', chain: 2 },
  { id: 'EV-004', name: 'jio_ipdr_aug16-17.json', type: 'IPDR', hash: 'sha256:f0e1d2c3…b4a5', collected: '2026-08-17 13:20', by: 'Insp. K. Rao', chain: 1 },
];

export function ReportsPage() {
  const [included, setIncluded] = useState<Set<string>>(new Set(REPORT_SECTIONS));
  const [generating, setGenerating] = useState(false);

  const toggle = (s: string) => {
    const next = new Set(included);
    if (next.has(s)) next.delete(s);
    else next.add(s);
    setIncluded(next);
  };

  const flaggedTxns = TRANSACTIONS.filter((t) => t.flagged);
  const flaggedCalls = CALLS.filter((c) => c.flagged);
  const flaggedSocial = SOCIAL.filter((s) => s.flagged);

  return (
    <div>
      <PageHeader
        title="Reports & Evidence"
        subtitle="Generate evidence-backed investigation reports with chain-of-custody"
        actions={
          <div className="flex items-center gap-2">
            <DemoBanner />
            <button
              onClick={() => { setGenerating(true); setTimeout(() => setGenerating(false), 1500); }}
              disabled={generating}
              className="btn-primary"
            >
              {generating ? <Clock className="w-4 h-4 animate-spin" /> : <Download className="w-4 h-4" />}
              {generating ? 'Generating...' : 'Generate Investigation Report'}
            </button>
          </div>
        }
      />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {/* Section selector */}
        <Card className="p-4 h-fit">
          <SectionTitle icon={FileText}>Report Sections</SectionTitle>
          <div className="space-y-1.5">
            {REPORT_SECTIONS.map((s) => (
              <label key={s} className="flex items-center gap-2.5 p-2 rounded-lg hover:bg-ink-800 cursor-pointer transition-colors">
                <input
                  type="checkbox"
                  checked={included.has(s)}
                  onChange={() => toggle(s)}
                  className="w-4 h-4 rounded border-ink-600 bg-ink-800 text-brand-500 focus:ring-brand-500/30"
                />
                <span className="text-sm text-slatey-200">{s}</span>
              </label>
            ))}
          </div>
          <div className="mt-3 pt-3 border-t border-ink-700/60 text-xs text-slatey-500">
            {included.size} of {REPORT_SECTIONS.length} sections included
          </div>
        </Card>

        {/* Report preview */}
        <div className="lg:col-span-2 space-y-4">
          <Card className="p-5">
            <div className="flex items-start justify-between mb-4 pb-4 border-b border-ink-700/60">
              <div>
                <h2 className="text-lg font-semibold text-slatey-50">Investigation Report — CASE-0241</h2>
                <p className="text-sm text-slatey-400 mt-1">Cyber Fraud Investigation · Draft</p>
              </div>
              <div className="text-right text-xs text-slatey-500">
                <p>Prepared by: Insp. K. Rao</p>
                <p>{new Date().toLocaleDateString('en-US', { dateStyle: 'medium' })}</p>
              </div>
            </div>

            {included.has('Investigation Summary') && (
              <Section title="Investigation Summary">
                Cross-domain analysis of telecom, banking and social media data identified a coordinated fraud ring. Primary suspect Rohan Mehta transferred ₹4.8L to an associate account 23 minutes after a flagged call, followed by VPN-masked banking access and coordinated social posts referencing "settlement" and "clearing ledger".
              </Section>
            )}

            {included.has('Key Entities') && (
              <Section title="Key Entities">
                <div className="grid grid-cols-2 gap-2 text-sm">
                  {ENTITIES.slice(0, 6).map((e) => (
                    <div key={e.id} className="flex items-center justify-between p-2 rounded bg-ink-800/50">
                      <span className="text-slatey-200">{e.label}</span>
                      <RiskPill risk={e.risk} />
                    </div>
                  ))}
                </div>
              </Section>
            )}

            {included.has('Suspicious Transactions') && (
              <Section title={`Suspicious Transactions (${flaggedTxns.length})`}>
                <div className="space-y-1.5">
                  {flaggedTxns.map((t) => (
                    <div key={t.id} className="flex items-center justify-between text-sm p-2 rounded bg-ink-800/50">
                      <span className="text-slatey-300 font-mono text-xs">{t.fromAccount} → {t.toAccount}</span>
                      <span className="text-danger-400 font-semibold">{fmtMoney(t.amount)}</span>
                    </div>
                  ))}
                </div>
              </Section>
            )}

            {included.has('Call Analysis') && (
              <Section title={`Call Analysis (${flaggedCalls.length} flagged)`}>
                <p className="text-sm text-slatey-300">{flaggedCalls.length} calls flagged for unusual frequency or timing patterns consistent with coordination around the flagged transfer.</p>
              </Section>
            )}

            {included.has('Social Activity') && (
              <Section title={`Social Activity (${flaggedSocial.length} flagged posts)`}>
                <div className="space-y-1.5">
                  {flaggedSocial.map((s) => (
                    <div key={s.id} className="text-sm p-2 rounded bg-ink-800/50">
                      <span className="text-pink-300 font-medium">{s.handle}</span>{' '}
                      <span className="text-slatey-400">— "{s.content}"</span>
                    </div>
                  ))}
                </div>
              </Section>
            )}

            {included.has('Location Analysis') && (
              <Section title={`Location Analysis (${LOCATIONS.length} points)`}>
                <p className="text-sm text-slatey-300">Movement reconstruction shows device travel from Andheri to Bandra-Kurla Complex, with a co-location event between two persons of interest at 14:00 — the first such overlap in 60 days.</p>
              </Section>
            )}

            {included.has('Detected Anomalies') && (
              <Section title="Detected Anomalies">
                <ul className="text-sm text-slatey-300 list-disc list-inside space-y-1">
                  <li>Transaction 9.6× above 30-day account average</li>
                  <li>VPN exit-node banking access from high-abuse ASN</li>
                  <li>Coordinated social posting cadence 4.2σ above baseline</li>
                  <li>SIM swap pattern: 2 IMSIs on one IMEI within 48h</li>
                </ul>
              </Section>
            )}

            {included.has('Alerts') && (
              <Section title={`Alerts (${ALERTS.length})`}>
                <div className="space-y-1.5">
                  {ALERTS.slice(0, 4).map((a) => (
                    <div key={a.id} className="flex items-center gap-2 text-sm p-2 rounded bg-ink-800/50">
                      <SeverityChip severity={a.severity} />
                      <span className="text-slatey-200">{a.type}</span>
                    </div>
                  ))}
                </div>
              </Section>
            )}

            {included.has('Evidence') && (
              <Section title="Evidence & Chain of Custody">
                <div className="space-y-2">
                  {EVIDENCE.map((ev) => (
                    <div key={ev.id} className="flex items-start gap-3 p-2.5 rounded-lg bg-ink-800/50 border border-ink-700">
                      <FileCheck2 className="w-4 h-4 text-success-400 mt-0.5 shrink-0" />
                      <div className="flex-1 min-w-0">
                        <p className="text-sm text-slatey-100 font-mono">{ev.name}</p>
                        <div className="flex flex-wrap items-center gap-x-3 gap-y-0.5 text-[10px] text-slatey-500 mt-0.5">
                          <span className="flex items-center gap-0.5"><Hash className="w-2.5 h-2.5" /> {ev.hash}</span>
                          <span className="flex items-center gap-0.5"><Clock className="w-2.5 h-2.5" /> {ev.collected}</span>
                          <span className="flex items-center gap-0.5"><User className="w-2.5 h-2.5" /> {ev.by}</span>
                          <span className="flex items-center gap-0.5"><Shield className="w-2.5 h-2.5" /> {ev.chain} custodians</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </Section>
            )}
          </Card>

          {/* Security status */}
          <Card className="p-4">
            <SectionTitle icon={Lock}>Report Integrity</SectionTitle>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              {[
                { label: 'Signed', val: 'Yes', icon: FileCheck2, color: 'text-success-400' },
                { label: 'Hashed', val: 'SHA-256', icon: Hash, color: 'text-brand-300' },
                { label: 'Chain of custody', val: 'Intact', icon: Shield, color: 'text-success-400' },
                { label: 'Access level', val: 'Restricted', icon: Lock, color: 'text-warning-400' },
              ].map((s) => (
                <div key={s.label} className="rounded-lg bg-ink-800 border border-ink-700 p-3">
                  <s.icon className={`w-4 h-4 ${s.color} mb-1.5`} />
                  <p className="text-sm text-slatey-100 font-medium">{s.val}</p>
                  <p className="text-[10px] text-slatey-500">{s.label}</p>
                </div>
              ))}
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="mb-5">
      <h3 className="text-sm font-semibold text-slatey-100 uppercase tracking-wider mb-2 pb-1.5 border-b border-ink-700/40">{title}</h3>
      <div className="text-sm text-slatey-300">{children}</div>
    </div>
  );
}

function RiskPill({ risk }: { risk: string }) {
  const colors: Record<string, string> = {
    critical: 'text-danger-400 bg-danger-500/15',
    high: 'text-warning-400 bg-warning-500/15',
    medium: 'text-accent-400 bg-accent-500/15',
    low: 'text-slatey-300 bg-slatey-500/15',
  };
  return <span className={`chip ${colors[risk] ?? colors.low} text-[10px] capitalize`}>{risk}</span>;
}
