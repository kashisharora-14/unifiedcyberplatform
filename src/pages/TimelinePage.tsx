import { useState } from 'react';
import { TIMELINE, type TimelineEvent } from '@/data/mockData';
import { PageHeader, Card, SectionTitle, DemoBanner } from '@/components/ui';
import { Timeline } from '@/components/Timeline';
import { Clock, Calendar, X } from 'lucide-react';

export function TimelinePage() {
  const [selected, setSelected] = useState<TimelineEvent | null>(null);
  const [from, setFrom] = useState('');
  const [to, setTo] = useState('');

  const filtered = TIMELINE.filter((e) => {
    if (from && new Date(e.time) < new Date(from)) return false;
    if (to && new Date(e.time) > new Date(to + 'T23:59:59')) return false;
    return true;
  });

  return (
    <div>
      <PageHeader
        title="Investigation Timeline"
        subtitle="Chronological reconstruction of cross-domain events"
        actions={<DemoBanner />}
      />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <Card className="lg:col-span-2 p-4">
          <SectionTitle icon={Calendar}>Date / Time Range</SectionTitle>
          <div className="flex flex-wrap items-end gap-3 mb-4">
            <div>
              <label className="text-xs text-slatey-400 block mb-1">From</label>
              <input type="datetime-local" value={from} onChange={(e) => setFrom(e.target.value)} className="input" />
            </div>
            <div>
              <label className="text-xs text-slatey-400 block mb-1">To</label>
              <input type="datetime-local" value={to} onChange={(e) => setTo(e.target.value)} className="input" />
            </div>
            <button onClick={() => { setFrom(''); setTo(''); }} className="btn-ghost">
              <X className="w-4 h-4" /> Clear
            </button>
          </div>
          <Timeline events={filtered} onSelect={setSelected} />
        </Card>

        {/* Detail panel */}
        <Card className="p-4 h-fit sticky top-20">
          <SectionTitle icon={Clock}>Event Detail</SectionTitle>
          {selected ? (
            <div className="space-y-3 animate-fade-in">
              <div>
                <p className="text-xs text-slatey-500 uppercase tracking-wider">Time</p>
                <p className="text-sm text-slatey-100 font-mono mt-0.5">
                  {new Date(selected.time).toLocaleString('en-US', { dateStyle: 'medium', timeStyle: 'short' })}
                </p>
              </div>
              <div>
                <p className="text-xs text-slatey-500 uppercase tracking-wider">Event</p>
                <p className="text-sm text-slatey-100 mt-0.5">{selected.title}</p>
              </div>
              <div>
                <p className="text-xs text-slatey-500 uppercase tracking-wider">Detail</p>
                <p className="text-sm text-slatey-300 mt-0.5">{selected.detail}</p>
              </div>
              <div>
                <p className="text-xs text-slatey-500 uppercase tracking-wider">Linked Entity</p>
                <p className="text-sm text-brand-300 mt-0.5 font-mono">{selected.entityId}</p>
              </div>
              <div>
                <p className="text-xs text-slatey-500 uppercase tracking-wider">Case</p>
                <p className="text-sm text-slatey-300 mt-0.5 font-mono">{selected.caseId}</p>
              </div>
            </div>
          ) : (
            <p className="text-sm text-slatey-500 py-8 text-center">Select an event to view its details.</p>
          )}
        </Card>
      </div>
    </div>
  );
}
