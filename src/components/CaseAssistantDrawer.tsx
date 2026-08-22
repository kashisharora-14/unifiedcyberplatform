import React, { useState, useEffect, useRef } from 'react';
import {
  Bot,
  User,
  Send,
  Sparkles,
  X,
  Radio,
  ShieldAlert,
  MapPin,
  FileText,
  HelpCircle,
  Zap,
  CheckCircle2,
  ChevronRight,
  RotateCcw,
} from 'lucide-react';
import { type DemoCaseData, type DemoInvestigator } from '@/data/investigatorAuthData';

interface Message {
  id: string;
  sender: 'assistant' | 'user';
  text: string;
  timestamp: string;
  sources?: string[];
}

interface Props {
  isOpen: boolean;
  onClose: () => void;
  caseData?: DemoCaseData;
  investigator?: DemoInvestigator;
}

const PRESET_QUESTIONS = [
  'What connects the suspect to Warehouse 17?',
  'Summarize case status and primary suspect',
  'What is the victim connection to Riya Sharma?',
  'List unresolved evidence & pending warrants',
];

export function CaseAssistantDrawer({
  isOpen,
  onClose,
  caseData,
  investigator,
}: Props) {
  const [messages, setMessages] = useState<Message[]>([]);
  const [inputQuery, setInputQuery] = useState('');
  const [isTyping, setIsTyping] = useState(false);

  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Initialize welcome context when opened
  useEffect(() => {
    if (isOpen && messages.length === 0) {
      setMessages([
        {
          id: 'm-welcome',
          sender: 'assistant',
          text: `Tactical Case Context Restored for ${investigator?.name || 'Officer Arjun'}.\n\nI have loaded all cross-domain telemetry, cellular CDR logs, financial transactions, and physical evidence for **${caseData?.id || 'CASE-2841'}: ${caseData?.title || 'Warehouse Kidnapping'}**.\n\nCurrent focus node: **Warehouse 17** (Hideout Location). How can I assist your investigation?`,
          timestamp: 'Just now',
          sources: ['NFC Metro Card MT-492817', 'CDR Logs LAC-2401', 'HDFC Statement 4421'],
        },
      ]);
    }
  }, [isOpen, caseData, investigator]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  const handleSend = (textToSend?: string) => {
    const query = (textToSend || inputQuery).trim();
    if (!query) return;

    const userMsg: Message = {
      id: `u-${Date.now()}`,
      sender: 'user',
      text: query,
      timestamp: 'Now',
    };

    setMessages((prev) => [...prev, userMsg]);
    setInputQuery('');
    setIsTyping(true);

    // Correlated knowledge retrieval
    setTimeout(() => {
      const responseText = generateIntelligenceResponse(query);
      const assistantMsg: Message = {
        id: `a-${Date.now()}`,
        sender: 'assistant',
        text: responseText.text,
        timestamp: 'Just now',
        sources: responseText.sources,
      };
      setMessages((prev) => [...prev, assistantMsg]);
      setIsTyping(false);
    }, 700);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-y-0 right-0 z-50 w-full max-w-lg bg-gradient-to-b from-[#080e24] via-[#050917] to-[#02040a] border-l border-cyan-500/30 shadow-[-10px_0_50px_rgba(6,182,212,0.15)] flex flex-col animate-slide-in-right text-slatey-100">
      
      {/* Header */}
      <div className="p-4 border-b border-cyan-500/20 bg-cyan-950/30 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-cyan-500/15 border border-cyan-400/50 flex items-center justify-center text-cyan-300 shadow-[0_0_15px_rgba(6,182,212,0.4)]">
            <Bot className="w-5 h-5 animate-pulse" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h3 className="font-mono text-xs font-bold text-cyan-300 uppercase tracking-wider">
                CASE ASSISTANT // AI INTELLIGENCE
              </h3>
              <span className="px-1.5 py-0.5 text-[9px] bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 rounded font-mono">
                ONLINE
              </span>
            </div>
            <p className="text-[11px] text-slatey-400">
              Active Context: {caseData?.id || 'CASE-2841'} • {investigator?.name || 'Officer Arjun'}
            </p>
          </div>
        </div>
        <button
          onClick={onClose}
          className="p-1.5 text-slatey-400 hover:text-white rounded-lg hover:bg-white/10 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      {/* Case Context Summary Card */}
      <div className="px-4 py-3 bg-[#070d20] border-b border-ink-800 space-y-2">
        <div className="flex items-center justify-between text-[11px] font-mono">
          <span className="text-cyan-400 font-bold flex items-center gap-1.5">
            <Radio className="w-3 h-3 text-cyan-400" /> CASE CONTEXT RESTORED
          </span>
          <span className="text-slatey-400">RESUMED SESSION</span>
        </div>

        <div className="grid grid-cols-3 gap-2 text-[10px] font-mono">
          <div className="p-2 rounded bg-ink-900 border border-ink-800">
            <span className="text-slatey-500 block uppercase">CURRENT FOCUS</span>
            <span className="text-pink-300 font-bold truncate block">Warehouse 17</span>
          </div>
          <div className="p-2 rounded bg-ink-900 border border-ink-800">
            <span className="text-slatey-500 block uppercase">UNRESOLVED ITEMS</span>
            <span className="text-amber-300 font-bold block">{caseData?.unresolvedItems ?? 3} Leads</span>
          </div>
          <div className="p-2 rounded bg-ink-900 border border-ink-800">
            <span className="text-slatey-500 block uppercase">PENDING ENTITIES</span>
            <span className="text-cyan-300 font-bold block">{caseData?.pendingEntities ?? 2} Persons</span>
          </div>
        </div>
      </div>

      {/* Message Stream */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {messages.map((msg) => (
          <div
            key={msg.id}
            className={`flex gap-3 text-xs ${
              msg.sender === 'user' ? 'justify-end' : 'justify-start'
            }`}
          >
            {msg.sender === 'assistant' && (
              <div className="w-7 h-7 rounded-lg bg-cyan-500/20 border border-cyan-500/40 flex items-center justify-center text-cyan-300 shrink-0 mt-0.5">
                <Bot className="w-4 h-4" />
              </div>
            )}

            <div
              className={`max-w-[85%] rounded-2xl p-3.5 space-y-2 ${
                msg.sender === 'user'
                  ? 'bg-cyan-500 text-ink-950 font-medium rounded-tr-none shadow-[0_0_15px_rgba(6,182,212,0.3)]'
                  : 'bg-[#0b132e] border border-cyan-500/20 text-slatey-100 rounded-tl-none leading-relaxed'
              }`}
            >
              <div className="whitespace-pre-line">{msg.text}</div>

              {msg.sources && msg.sources.length > 0 && (
                <div className="pt-2 border-t border-cyan-500/20 flex flex-wrap items-center gap-1.5 text-[9px] font-mono text-cyan-300">
                  <span className="text-slatey-400">CORRELATED EVIDENCE:</span>
                  {msg.sources.map((src) => (
                    <span
                      key={src}
                      className="px-1.5 py-0.5 rounded bg-cyan-950/80 border border-cyan-500/30"
                    >
                      {src}
                    </span>
                  ))}
                </div>
              )}
            </div>

            {msg.sender === 'user' && (
              <div className="w-7 h-7 rounded-lg bg-ink-800 border border-ink-700 flex items-center justify-center text-slatey-300 shrink-0 mt-0.5">
                <User className="w-4 h-4" />
              </div>
            )}
          </div>
        ))}

        {isTyping && (
          <div className="flex items-center gap-2 text-xs text-cyan-400 font-mono">
            <Bot className="w-4 h-4 animate-bounce" />
            <span>Correlating cross-domain investigation signals...</span>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* Suggested Quick Question Prompts */}
      <div className="p-3 border-t border-ink-800 bg-[#050918] space-y-1.5">
        <p className="text-[10px] font-mono text-slatey-400 uppercase">Suggested Intelligence Queries:</p>
        <div className="flex flex-wrap gap-1.5">
          {PRESET_QUESTIONS.map((q) => (
            <button
              key={q}
              onClick={() => handleSend(q)}
              className="text-[11px] px-2.5 py-1 rounded-lg bg-ink-900 hover:bg-cyan-500/20 border border-ink-700 hover:border-cyan-500/40 text-slatey-300 hover:text-cyan-200 transition-colors text-left"
            >
              {q}
            </button>
          ))}
        </div>
      </div>

      {/* Chat Input */}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          handleSend();
        }}
        className="p-3 border-t border-cyan-500/20 bg-ink-950 flex items-center gap-2"
      >
        <input
          value={inputQuery}
          onChange={(e) => setInputQuery(e.target.value)}
          placeholder="Ask AI agent about entities, transactions, or locations..."
          className="input flex-1 py-2 text-xs bg-ink-900 border-ink-700 focus:border-cyan-500"
        />
        <button
          type="submit"
          disabled={!inputQuery.trim()}
          className="btn-primary bg-cyan-500 hover:bg-cyan-400 disabled:opacity-40 text-ink-950 p-2.5 rounded-lg flex items-center justify-center shadow-[0_0_12px_rgba(6,182,212,0.4)]"
        >
          <Send className="w-4 h-4" />
        </button>
      </form>
    </div>
  );
}

function generateIntelligenceResponse(query: string): { text: string; sources: string[] } {
  const q = query.toLowerCase();

  if (q.includes('warehouse') || q.includes('connect')) {
    return {
      text: `### Intelligence Correlation: Suspect ➔ Warehouse 17 (LOC-001)\n\n1. **Cellular Tower Triangulation**: Suspect Arjun Malhotra's primary handset (+91 98200 41187, IMEI 356938…) pinged the cell tower (LAC 2401, CID 8821) covering Sector 9 Dockyard directly facing Warehouse 17 at 10:45 AM.\n2. **Financial Escrow Link**: A ₹2,50,000 NEFT transfer was executed from Arjun's HDFC •••• 4421 account to associate Mohit Sharma (ASSOC-002) referencing commercial dock storage unit 17B.\n3. **Physical NFC Evidence**: The physical NFC Metro Card MT-492817 recovered at Sector 4 crime scene belongs to Arjun Malhotra, who boarded the transit branch line terminating adjacent to Warehouse 17.\n\n**Actionable Directive**: Tactical entry recommended at Warehouse 17 to secure kidnapping victim Riya Sharma.`,
      sources: ['Cell Tower LAC-2401', 'HDFC Txn #TX-250K', 'Metro NFC MT-492817'],
    };
  }

  if (q.includes('suspect') || q.includes('arjun') || q.includes('summary')) {
    return {
      text: `### Suspect Profile: Arjun Malhotra (SUS-047)\n\n- **Role**: Primary Suspect (Confidence: 97.8%)\n- **Status**: Warrant Active / Person of Interest\n- **Linked Handset**: +91 98200 41187 (Samsung Galaxy S22)\n- **Key Accomplices**: Raj Kumar (ASSOC-001 - 4 calls at 10:15 AM), Mohit Sharma (ASSOC-002 - ₹2.5L financial handler).\n- **Primary Evidence**: Physical NFC Metro Card MT-492817 recovered at victim's abduction site.`,
      sources: ['Dossier SUS-047', 'Airtel CDR #0817'],
    };
  }

  if (q.includes('victim') || q.includes('riya')) {
    return {
      text: `### Victim Status: Riya Sharma (VIC-001)\n\n- **Case Classification**: Active Abduction / Kidnapping\n- **Last Known Timestamp**: 10:02 AM today at Sector 4 Metro Station.\n- **Co-Location Alert**: Cellular overlap confirmed between victim's device (+91 97110 88201) and suspect Arjun Malhotra (+91 98200 41187) immediately prior to victim handset shutdown at 10:14 AM.`,
      sources: ['Crime Scene #CS-0241', 'Co-Location Alert ALR-1037'],
    };
  }

  return {
    text: `### Case Intelligence Summary (CASE-2841)\n\n- **Unresolved Evidence Items**: 3 items (Physical Metro Card MT-492817, Dockyard lease agreement, SIM swap records).\n- **Active Leads**: Surveillance active on Warehouse 17 and associate Raj Kumar.\n- **Recommended Next Step**: Inspect knowledge graph node **node-17** and review financial transactions.`,
    sources: ['Sentinel Intelligence Engine', 'CASE-2841 Repository'],
  };
}
