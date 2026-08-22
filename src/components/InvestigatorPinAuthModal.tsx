import React, { useState, useEffect, useRef } from 'react';
import {
  ShieldCheck,
  ShieldAlert,
  Lock,
  Unlock,
  KeyRound,
  CheckCircle2,
  AlertTriangle,
  Radio,
  Fingerprint,
  RotateCcw,
  X,
  ArrowRight,
  Sparkles,
  Zap,
  Delete,
  CornerDownLeft,
} from 'lucide-react';
import {
  DEMO_INVESTIGATORS,
  DEMO_CASES,
  verifyInvestigatorAuth,
  type DemoInvestigator,
  type DemoCaseData,
} from '@/data/investigatorAuthData';

interface Props {
  isOpen: boolean;
  token: string;
  caseId: string;
  onSuccess: (investigator: DemoInvestigator, caseData?: DemoCaseData) => void;
  onCancel: () => void;
}

type AuthPhase = 'input' | 'verifying' | 'granted' | 'restoring' | 'failed';

export function InvestigatorPinAuthModal({
  isOpen,
  token,
  caseId,
  onSuccess,
  onCancel,
}: Props) {
  const [pin, setPin] = useState('');
  const [phase, setPhase] = useState<AuthPhase>('input');
  const [verifyStep, setVerifyStep] = useState(0); // 1: Credential, 2: PIN, 3: Case, 4: Access Granted
  const [restoreStep, setRestoreStep] = useState(0);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [verifiedInvestigator, setVerifiedInvestigator] = useState<DemoInvestigator | null>(null);
  const [verifiedCase, setVerifiedCase] = useState<DemoCaseData | null>(null);

  const containerRef = useRef<HTMLDivElement>(null);

  // Reset state when opened with new token/case
  useEffect(() => {
    if (isOpen) {
      setPin('');
      setPhase('input');
      setVerifyStep(0);
      setRestoreStep(0);
      setErrorMessage(null);
      setVerifiedInvestigator(null);
      setVerifiedCase(null);
    }
  }, [isOpen, token, caseId]);

  // Handle keyboard numeric entry
  useEffect(() => {
    if (!isOpen || phase !== 'input') return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (/^[0-9]$/.test(e.key)) {
        handleDigitPress(e.key);
      } else if (e.key === 'Backspace') {
        handleBackspace();
      } else if (e.key === 'Enter') {
        if (pin.length === 4) {
          executeVerification(pin);
        }
      } else if (e.key === 'Escape') {
        onCancel();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, phase, pin, token, caseId]);

  const handleDigitPress = (digit: string) => {
    if (pin.length < 4) {
      const nextPin = pin + digit;
      setPin(nextPin);
      setErrorMessage(null);
      if (nextPin.length === 4) {
        // Auto verify on 4th digit
        setTimeout(() => executeVerification(nextPin), 150);
      }
    }
  };

  const handleBackspace = () => {
    setPin((prev) => prev.slice(0, -1));
    setErrorMessage(null);
  };

  const handleClear = () => {
    setPin('');
    setErrorMessage(null);
  };

  const handleFillDemoPin = () => {
    setPin('4826');
    setErrorMessage(null);
    setTimeout(() => executeVerification('4826'), 150);
  };

  const executeVerification = (pinToTest: string) => {
    setPhase('verifying');
    setVerifyStep(1);

    const result = verifyInvestigatorAuth(token, caseId, pinToTest);

    // Cinematic step-by-step verification animation
    setTimeout(() => {
      setVerifyStep(2); // PIN checking
      setTimeout(() => {
        setVerifyStep(3); // Case authorization checking
        setTimeout(() => {
            if (result.success && result.investigator) {
              const activeInvestigator = result.investigator;
              setVerifyStep(4); // All verified!
              setVerifiedInvestigator(activeInvestigator);
              setVerifiedCase(result.caseData ?? null);
              setPhase('granted');

              // Begin restoring workspace sequence
              setTimeout(() => {
                setPhase('restoring');
                runRestorationSequence(activeInvestigator, result.caseData);
              }, 1000);
            } else {
            setPhase('failed');
            setErrorMessage(result.error || 'Authentication failed.');
          }
        }, 500);
      }, 500);
    }, 500);
  };

  const runRestorationSequence = (investigator: DemoInvestigator, caseData?: DemoCaseData) => {
    const steps = [1, 2, 3, 4, 5, 6];
    steps.forEach((s, idx) => {
      setTimeout(() => {
        setRestoreStep(s);
        if (idx === steps.length - 1) {
          setTimeout(() => {
            onSuccess(investigator, caseData);
          }, 800);
        }
      }, (idx + 1) * 350);
    });
  };

  if (!isOpen) return null;

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 overflow-y-auto bg-ink-950/90 backdrop-blur-lg animate-fade-in text-slatey-100"
    >
      <div className="investigator-pin-modal relative w-full max-w-md bg-gradient-to-b from-[#0b122c] via-[#070b1a] to-[#04060f] border border-cyan-500/40 rounded-2xl shadow-[0_0_60px_rgba(6,182,212,0.2)] overflow-hidden">
        
        {/* Terminal Header */}
        <div className="px-5 py-4 border-b border-cyan-500/20 bg-cyan-950/30 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-cyan-500/15 border border-cyan-400/50 flex items-center justify-center text-cyan-300 shadow-[0_0_12px_rgba(6,182,212,0.4)]">
              <ShieldCheck className="w-4.5 h-4.5" />
            </div>
            <div>
              <p className="font-mono text-xs font-bold text-cyan-300 tracking-wider uppercase">
                INVESTIGATOR QUICK ACCESS // NFC
              </p>
              <p className="text-[10px] text-slatey-400">Tactical Law Enforcement Credential</p>
            </div>
          </div>
          <button
            onClick={onCancel}
            className="p-1 text-slatey-400 hover:text-white rounded hover:bg-white/10 transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Card Body */}
        <div className="p-5 sm:p-6 space-y-5">
          
          {/* NFC Credential Detected Header Card */}
          <div className="p-3.5 rounded-xl bg-cyan-950/40 border border-cyan-500/30 shadow-[0_0_15px_rgba(6,182,212,0.1)] space-y-2">
            <div className="flex items-center justify-between text-xs font-mono">
              <span className="text-cyan-400 font-semibold flex items-center gap-1.5">
                <Radio className="w-3.5 h-3.5 animate-pulse" /> NFC CREDENTIAL DETECTED
              </span>
              <span className="px-1.5 py-0.5 text-[9px] bg-amber-500/20 text-amber-300 border border-amber-500/40 rounded font-mono">
                DEMO AUTH
              </span>
            </div>

            <div className="grid grid-cols-2 gap-2 text-xs font-mono pt-1">
              <div>
                <span className="text-[10px] text-slatey-400 block uppercase">REQUESTED CASE</span>
                <span className="font-bold text-slatey-100">{caseId || 'CASE-2841'}</span>
              </div>
              <div className="text-right">
                <span className="text-[10px] text-slatey-400 block uppercase">TOKEN CREDENTIAL</span>
                <span className="font-bold text-cyan-300">{token || 'DEMO-X7K29'}</span>
              </div>
            </div>

            <div className="pt-1.5 border-t border-cyan-500/20 flex items-center justify-between text-[11px] font-mono">
              <span className="text-slatey-400">STATUS:</span>
              <span className="text-amber-300 font-bold flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-amber-400 animate-ping" />
                VERIFIED / PENDING PIN
              </span>
            </div>
          </div>

          {/* PHASE 1: PIN Input Screen */}
          {phase === 'input' && (
            <div className="space-y-4">
              <div className="text-center space-y-1">
                <p className="text-xs font-mono uppercase tracking-wider text-slatey-300">
                  ENTER INVESTIGATOR PIN
                </p>
                <p className="text-[11px] text-slatey-500">
                  Officer credential detected. Enter 4-digit security PIN to unlock case.
                </p>
              </div>

              {/* 4-Digit Masked Display */}
              <div className="flex items-center justify-center gap-3 py-2">
                {[0, 1, 2, 3].map((idx) => {
                  const filled = pin.length > idx;
                  return (
                    <div
                      key={idx}
                      className={`w-12 h-12 rounded-xl border flex items-center justify-center transition-all ${
                        filled
                          ? 'bg-cyan-500/20 border-cyan-400 shadow-[0_0_12px_rgba(6,182,212,0.4)]'
                          : 'bg-ink-900 border-ink-700'
                      }`}
                    >
                      {filled ? (
                        <div className="w-3.5 h-3.5 rounded-full bg-cyan-300 shadow-[0_0_8px_#06b6d4] animate-fade-in" />
                      ) : (
                        <div className="w-1.5 h-1.5 rounded-full bg-slatey-700" />
                      )}
                    </div>
                  );
                })}
              </div>

              {/* Numeric Keypad (ATM Style) */}
              <div className="grid grid-cols-3 gap-2 max-w-[260px] mx-auto pt-1">
                {['1', '2', '3', '4', '5', '6', '7', '8', '9'].map((digit) => (
                  <button
                    key={digit}
                    onClick={() => handleDigitPress(digit)}
                    className="h-12 rounded-xl bg-ink-900/90 hover:bg-cyan-500/20 border border-ink-700 hover:border-cyan-500/40 text-lg font-mono font-bold text-slatey-100 transition-all active:scale-95 flex items-center justify-center shadow-sm"
                  >
                    {digit}
                  </button>
                ))}
                <button
                  onClick={handleClear}
                  className="h-12 rounded-xl bg-ink-900/50 hover:bg-ink-800 border border-ink-800 text-xs font-mono text-slatey-400 transition-colors flex items-center justify-center uppercase"
                  title="Clear PIN"
                >
                  Clear
                </button>
                <button
                  onClick={() => handleDigitPress('0')}
                  className="h-12 rounded-xl bg-ink-900/90 hover:bg-cyan-500/20 border border-ink-700 hover:border-cyan-500/40 text-lg font-mono font-bold text-slatey-100 transition-all active:scale-95 flex items-center justify-center shadow-sm"
                >
                  0
                </button>
                <button
                  onClick={handleBackspace}
                  className="h-12 rounded-xl bg-ink-900/50 hover:bg-ink-800 border border-ink-800 text-slatey-300 transition-colors flex items-center justify-center active:scale-95"
                  title="Backspace"
                >
                  <Delete className="w-4 h-4" />
                </button>
              </div>

              {/* Verify Action Button & Helper Shortcut */}
              <div className="pt-2 space-y-2">
                <button
                  onClick={() => executeVerification(pin)}
                  disabled={pin.length !== 4}
                  className="btn-primary w-full bg-cyan-500 hover:bg-cyan-400 disabled:opacity-40 disabled:hover:bg-cyan-500 text-ink-950 font-bold py-2.5 text-xs font-mono flex items-center justify-center gap-2 shadow-[0_0_20px_rgba(6,182,212,0.4)]"
                >
                  <KeyRound className="w-4 h-4" />
                  VERIFY IDENTITY & UNLOCK CASE
                </button>

                <div className="flex items-center justify-between text-[11px] text-slatey-500 pt-1">
                  <span>Demo PIN: <strong className="text-cyan-400 font-mono">4826</strong></span>
                  <button
                    onClick={handleFillDemoPin}
                    className="text-cyan-400 hover:underline font-mono text-[11px] flex items-center gap-1"
                  >
                    <Zap className="w-3 h-3" />
                    Auto-Fill Demo PIN
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* PHASE 2 & 3: Verifying Animation Screen */}
          {(phase === 'verifying' || phase === 'granted') && (
            <div className="py-4 space-y-4 text-center">
              <div className="relative w-16 h-16 mx-auto flex items-center justify-center">
                <div className="absolute inset-0 rounded-full border border-cyan-500/40 animate-ping" />
                <div className="w-12 h-12 rounded-full bg-cyan-500/20 border border-cyan-400 flex items-center justify-center text-cyan-300 shadow-[0_0_20px_rgba(6,182,212,0.5)]">
                  {phase === 'granted' ? (
                    <Unlock className="w-6 h-6 text-emerald-400 animate-bounce" />
                  ) : (
                    <Lock className="w-6 h-6 animate-pulse" />
                  )}
                </div>
              </div>

              <div className="space-y-1">
                <h4 className="text-base font-mono font-bold text-slatey-100 uppercase">
                  {phase === 'granted' ? 'ACCESS GRANTED' : 'AUTHENTICATING CREDENTIALS...'}
                </h4>
                <p className="text-xs text-slatey-400">Verifying tactical clearance and case permissions</p>
              </div>

              {/* Sequential Checklist */}
              <div className="p-3 rounded-xl bg-ink-900/80 border border-ink-800 space-y-2 text-xs font-mono text-left max-w-xs mx-auto">
                <div className="flex items-center justify-between">
                  <span className="text-slatey-300">1. Credential Token</span>
                  {verifyStep >= 1 ? (
                    <span className="text-emerald-400 flex items-center gap-1 text-[11px]">
                      <CheckCircle2 className="w-3.5 h-3.5" /> VERIFIED
                    </span>
                  ) : (
                    <span className="text-slatey-600">CHECKING...</span>
                  )}
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-slatey-300">2. Security PIN</span>
                  {verifyStep >= 2 ? (
                    <span className="text-emerald-400 flex items-center gap-1 text-[11px]">
                      <CheckCircle2 className="w-3.5 h-3.5" /> VERIFIED
                    </span>
                  ) : (
                    <span className="text-slatey-600">CHECKING...</span>
                  )}
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-slatey-300">3. Case Authorization</span>
                  {verifyStep >= 3 ? (
                    <span className="text-emerald-400 flex items-center gap-1 text-[11px]">
                      <CheckCircle2 className="w-3.5 h-3.5" /> VERIFIED
                    </span>
                  ) : (
                    <span className="text-slatey-600">CHECKING...</span>
                  )}
                </div>
              </div>
            </div>
          )}

          {/* PHASE 4: Case & Workspace Restoration Screen */}
          {phase === 'restoring' && verifiedInvestigator && (
            <div className="py-2 space-y-4 text-center animate-fade-in">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-cyan-500 to-blue-600 mx-auto flex items-center justify-center text-ink-950 font-bold text-lg shadow-[0_0_20px_rgba(6,182,212,0.5)]">
                {verifiedInvestigator.avatar || 'OA'}
              </div>

              <div>
                <h4 className="text-sm font-bold text-emerald-300 uppercase tracking-wider font-mono">
                  AUTHENTICATION SUCCESSFUL
                </h4>
                <p className="text-base font-bold text-slatey-100 mt-0.5">
                  Welcome, {verifiedInvestigator.name}
                </p>
                <p className="text-[11px] text-cyan-400 font-mono">
                  Clearance: {verifiedInvestigator.clearance} • Badge: {verifiedInvestigator.badgeNumber}
                </p>
              </div>

              {/* Workspace Checklist */}
              <div className="p-3.5 rounded-xl bg-ink-900/90 border border-cyan-500/30 text-left text-xs font-mono space-y-2">
                <p className="text-[10px] text-cyan-400 uppercase tracking-wider font-bold mb-2">
                  Restoring Investigation Workspace...
                </p>
                {[
                  'Investigator profile',
                  'Case authorization (CASE-2841)',
                  'Case context (Warehouse Kidnapping)',
                  'Knowledge graph & entity coordinates',
                  'Previous investigation state (node-17 / SUS-047)',
                  'AI Case assistant agent',
                ].map((item, idx) => {
                  const isDone = restoreStep > idx;
                  return (
                    <div key={item} className="flex items-center gap-2">
                      {isDone ? (
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0 animate-fade-in" />
                      ) : (
                        <div className="w-3.5 h-3.5 rounded-full border border-slatey-700 shrink-0" />
                      )}
                      <span className={isDone ? 'text-slatey-200' : 'text-slatey-600'}>{item}</span>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* PHASE 5: Error / Failed Authentication */}
          {phase === 'failed' && (
            <div className="p-4 rounded-xl border border-red-500/40 bg-red-950/30 text-center space-y-3">
              <div className="w-10 h-10 rounded-full bg-red-500/20 border border-red-500/50 flex items-center justify-center mx-auto text-red-400">
                <AlertTriangle className="w-5 h-5" />
              </div>
              <div>
                <h4 className="text-sm font-mono font-bold text-red-300 uppercase">
                  AUTHENTICATION REJECTED
                </h4>
                <p className="text-xs text-red-200/80 mt-1">{errorMessage}</p>
              </div>
              <div className="pt-1 flex justify-center gap-2">
                <button
                  onClick={() => {
                    setPin('');
                    setPhase('input');
                    setErrorMessage(null);
                  }}
                  className="btn-primary bg-cyan-500 hover:bg-cyan-400 text-ink-950 font-bold px-4 py-1.5 text-xs font-mono"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  Try Again
                </button>
                <button onClick={onCancel} className="btn-outline px-3 py-1.5 text-xs">
                  Cancel
                </button>
              </div>
            </div>
          )}

        </div>

        {/* Footer Security Note */}
        <div className="px-5 py-2.5 bg-ink-950 border-t border-ink-800/80 flex items-center justify-between text-[10px] text-slatey-500 font-mono">
          <span>SEC_PROTOCOL: NFC_2FA_TOKEN</span>
          <span className="text-slatey-600">OFFICER_ID: OFF-047</span>
        </div>
      </div>
    </div>
  );
}
