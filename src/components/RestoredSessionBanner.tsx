import React from 'react';
import {
  RotateCcw,
  Bot,
  Radio,
  MapPin,
  ShieldCheck,
  Sparkles,
  ChevronRight,
  AlertTriangle,
  FolderKanban,
} from 'lucide-react';
import { type DemoCaseData, type DemoInvestigator } from '@/data/investigatorAuthData';

interface Props {
  caseData: DemoCaseData;
  investigator: DemoInvestigator;
  onOpenAssistant: () => void;
  onSelectNode?: (nodeId: string) => void;
}

export function RestoredSessionBanner({
  caseData,
  investigator,
  onOpenAssistant,
  onSelectNode,
}: Props) {
  return (
    <div className="mb-4 p-4 rounded-xl bg-gradient-to-r from-cyan-950/70 via-[#071126] to-indigo-950/70 border border-cyan-500/40 shadow-[0_0_25px_rgba(6,182,212,0.15)] animate-fade-in">
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        
        {/* Left Info Cluster */}
        <div className="flex items-start sm:items-center gap-3.5">
          <div className="w-11 h-11 rounded-xl bg-cyan-500/15 border border-cyan-400/50 flex items-center justify-center text-cyan-300 shadow-[0_0_15px_rgba(6,182,212,0.4)] shrink-0">
            <RotateCcw className="w-5 h-5 animate-spin-slow" />
          </div>
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-xs font-mono font-bold text-cyan-300 uppercase tracking-widest flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-cyan-400 animate-ping" />
                RESUMED FROM LAST SESSION
              </span>
              <span className="text-[10px] bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 px-2 py-0.5 rounded font-mono font-semibold">
                AUTHENTICATED: {investigator.name.toUpperCase()} ({investigator.investigatorId})
              </span>
            </div>
            
            <p className="text-sm font-bold text-slatey-100 mt-0.5 flex flex-wrap items-center gap-2">
              <span>{caseData.id}: {caseData.title}</span>
              <span className="text-xs font-mono text-pink-300 font-semibold bg-pink-500/15 border border-pink-500/30 px-2 py-0.5 rounded">
                LAST INVESTIGATED: {caseData.lastSession.location} ({caseData.lastSession.graphNode})
              </span>
            </p>
            
            <p className="text-xs text-slatey-400 mt-0.5">
              Previous investigation position restored • Zoom: {caseData.lastSession.zoom}x • Entity focus: {caseData.lastSession.selectedEntity}
            </p>
          </div>
        </div>

        {/* Right Action Buttons */}
        <div className="flex flex-wrap items-center gap-2.5 shrink-0">
          <button
            onClick={() => onSelectNode?.(caseData.lastSession.focusNode)}
            className="btn-outline border-cyan-500/40 text-cyan-300 hover:bg-cyan-500/20 px-3.5 py-2 text-xs font-mono flex items-center gap-1.5"
          >
            <MapPin className="w-3.5 h-3.5" />
            Focus {caseData.lastSession.focusNode}
          </button>
          
          <button
            onClick={onOpenAssistant}
            className="btn-primary bg-cyan-500 hover:bg-cyan-400 text-ink-950 font-bold px-4 py-2 text-xs font-mono flex items-center gap-2 shadow-[0_0_15px_rgba(6,182,212,0.4)]"
          >
            <Bot className="w-4 h-4" />
            Open Case Assistant
          </button>
        </div>

      </div>
    </div>
  );
}
