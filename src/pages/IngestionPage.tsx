import { useState } from 'react';
import { INGESTION_FILES } from '@/data/mockData';
import { PageHeader, Card, SectionTitle, DemoBanner } from '@/components/ui';
import {
  Radio,
  Landmark,
  AtSign,
  Upload,
  CheckCircle2,
  AlertTriangle,
  XCircle,
  FileText,
  ArrowRight,
  Database,
  Layers,
} from 'lucide-react';

const SOURCES = [
  {
    key: 'Telecom',
    title: 'Telecom',
    sub: 'CDR / IPDR',
    icon: Radio,
    color: 'text-accent-400',
    bg: 'bg-accent-500/10 border-accent-500/30',
    formats: 'CSV, JSON, PCAP',
    sample: 'airtel_cdr_0817.csv',
  },
  {
    key: 'Banking',
    title: 'Banking',
    sub: 'Bank statements / transaction data',
    icon: Landmark,
    color: 'text-success-400',
    bg: 'bg-success-500/10 border-success-500/30',
    formats: 'PDF, XLSX, CSV',
    sample: 'hdfc_stmt_4421.pdf',
  },
  {
    key: 'Social',
    title: 'Social Media',
    sub: 'Activity data',
    icon: AtSign,
    color: 'text-pink-300',
    bg: 'bg-pink-500/10 border-pink-500/30',
    formats: 'JSON, CSV',
    sample: 'instagram_rohanm.json',
  },
];

const PIPELINE = ['Upload', 'Validate', 'Normalize', 'Process', 'Correlate', 'Ready'];

export function IngestionPage() {
  const [dragOver, setDragOver] = useState<string | null>(null);

  return (
    <div>
      <PageHeader
        title="Data Ingestion"
        subtitle="Unify telecom, banking and social media data into a single investigation graph"
        actions={<DemoBanner />}
      />

      {/* Source cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        {SOURCES.map((s) => (
          <Card
            key={s.key}
            hover
            className={`p-5 border ${s.bg} cursor-pointer`}
          >
            <div className="flex items-start justify-between mb-3">
              <div className={`w-11 h-11 rounded-lg ${s.bg} flex items-center justify-center`}>
                <s.icon className={`w-5.5 h-5.5 ${s.color}`} />
              </div>
              <span className="chip bg-ink-700/50 text-slatey-400 border border-ink-600">Active</span>
            </div>
            <h3 className="text-base font-semibold text-slatey-50">{s.title}</h3>
            <p className="text-sm text-slatey-400">{s.sub}</p>
            <div className="mt-3 pt-3 border-t border-ink-700/60">
              <p className="text-xs text-slatey-500">Accepted formats</p>
              <p className="text-xs text-slatey-300 mt-0.5 font-mono">{s.formats}</p>
            </div>
          </Card>
        ))}
      </div>

      {/* Upload zone */}
      <Card className="p-6 mb-6">
        <SectionTitle icon={Upload}>Upload Data</SectionTitle>
        <div
          onDragOver={(e) => { e.preventDefault(); setDragOver('x'); }}
          onDragLeave={() => setDragOver(null)}
          onDrop={(e) => { e.preventDefault(); setDragOver(null); }}
          className={`border-2 border-dashed rounded-xl p-10 text-center transition-colors ${
            dragOver ? 'border-brand-500 bg-brand-500/5' : 'border-ink-600 hover:border-ink-500'
          }`}
        >
          <Upload className="w-8 h-8 text-slatey-500 mx-auto mb-3" />
          <p className="text-sm text-slatey-300">
            Drag and drop files here, or{' '}
            <span className="text-brand-300 font-medium cursor-pointer">browse</span>
          </p>
          <p className="text-xs text-slatey-500 mt-1">
            Files are automatically classified by source type and routed through the pipeline below.
          </p>
        </div>
      </Card>

      {/* Pipeline */}
      <Card className="p-4 mb-6">
        <SectionTitle icon={Layers}>Processing Pipeline</SectionTitle>
        <div className="flex items-center gap-1 overflow-x-auto pb-2">
          {PIPELINE.map((step, i) => (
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
              {i < PIPELINE.length - 1 && <ArrowRight className="w-3.5 h-3.5 text-slatey-600 mx-0.5" />}
            </div>
          ))}
        </div>
        <p className="text-xs text-slatey-500 mt-2">
          Data from different domains is normalized into a shared entity model, then correlated to build the cross-domain investigation graph.
        </p>
      </Card>

      {/* Files table */}
      <Card className="overflow-hidden">
        <div className="px-4 py-3 border-b border-ink-700/60">
          <SectionTitle icon={FileText}>Ingested Files</SectionTitle>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-ink-700/60 bg-ink-800/40">
                <th className="text-left font-semibold text-slatey-400 uppercase text-xs tracking-wider px-4 py-3">File</th>
                <th className="text-left font-semibold text-slatey-400 uppercase text-xs tracking-wider px-4 py-3">Source</th>
                <th className="text-left font-semibold text-slatey-400 uppercase text-xs tracking-wider px-4 py-3">Format</th>
                <th className="text-right font-semibold text-slatey-400 uppercase text-xs tracking-wider px-4 py-3">Records</th>
                <th className="text-left font-semibold text-slatey-400 uppercase text-xs tracking-wider px-4 py-3">Processing</th>
                <th className="text-left font-semibold text-slatey-400 uppercase text-xs tracking-wider px-4 py-3">Validation</th>
                <th className="text-left font-semibold text-slatey-400 uppercase text-xs tracking-wider px-4 py-3">Uploaded</th>
              </tr>
            </thead>
            <tbody>
              {INGESTION_FILES.map((f) => {
                const src = SOURCES.find((s) => s.key === f.source)!;
                const stepIdx = PIPELINE.indexOf(f.status);
                return (
                  <tr key={f.id} className="border-b border-ink-800 hover:bg-ink-800/40 transition-colors">
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-2.5">
                        <FileText className="w-4 h-4 text-slatey-500" />
                        <span className="text-slatey-100 font-mono text-xs">{f.name}</span>
                      </div>
                    </td>
                    <td className="px-4 py-3">
                      <span className={`chip ${src.color} bg-ink-700/40 border border-ink-600`}>
                        <src.icon className="w-3 h-3" />
                        {f.source}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-slatey-300 font-mono text-xs">{f.format}</td>
                    <td className="px-4 py-3 text-right text-slatey-200 tabular-nums">{f.records.toLocaleString()}</td>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-1.5">
                        <div className="w-20 h-1.5 rounded-full bg-ink-700 overflow-hidden">
                          <div
                            className={`h-full ${f.status === 'Ready' ? 'bg-success-500' : 'bg-brand-500'}`}
                            style={{ width: `${((stepIdx + 1) / PIPELINE.length) * 100}%` }}
                          />
                        </div>
                        <span className="text-xs text-slatey-400">{f.status}</span>
                      </div>
                    </td>
                    <td className="px-4 py-3">
                      {f.validation === 'passed' && (
                        <span className="flex items-center gap-1 text-success-400 text-xs"><CheckCircle2 className="w-3.5 h-3.5" /> Passed</span>
                      )}
                      {f.validation === 'warnings' && (
                        <span className="flex items-center gap-1 text-warning-400 text-xs"><AlertTriangle className="w-3.5 h-3.5" /> Warnings</span>
                      )}
                      {f.validation === 'failed' && (
                        <span className="flex items-center gap-1 text-danger-400 text-xs"><XCircle className="w-3.5 h-3.5" /> Failed</span>
                      )}
                    </td>
                    <td className="px-4 py-3 text-slatey-400 text-xs">{f.time}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </Card>

      {/* Unification banner */}
      <Card className="mt-6 p-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg bg-brand-500/15 border border-brand-500/30 flex items-center justify-center">
            <Database className="w-5 h-5 text-brand-300" />
          </div>
          <div className="flex-1">
            <p className="text-sm font-medium text-slatey-100">Cross-domain unification</p>
            <p className="text-xs text-slatey-400">
              Telecom, banking and social records are resolved into shared entities (persons, devices, accounts) so a phone number, a bank account and a social handle can be traced as one connected footprint.
            </p>
          </div>
        </div>
      </Card>
    </div>
  );
}
