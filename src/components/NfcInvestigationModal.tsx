import React, { useState, useEffect, useRef } from 'react';
import {
  ShieldAlert,
  Radio,
  User,
  Users,
  Phone,
  ArrowRight,
  TrendingUp,
  MapPin,
  CheckCircle2,
  AlertTriangle,
  Play,
  RotateCcw,
  X,
  Sparkles,
  Zap,
  Fingerprint,
  Layers,
  FileText,
  Activity,
  Maximize2,
  Info,
  ChevronRight,
  Landmark,
  Globe,
  Smartphone,
  ScanLine,
  ClipboardPaste,
  ShieldCheck,
} from 'lucide-react';
import {
  type NfcScanResult,
  type NfcScanSuccessResult,
  simulateNfcScan,
  isWebNfcSupported,
  processNdefMessage,
  handleNfcPayload,
} from '@/services/nfcService';
import {
  BACKGROUND_NETWORK_NODES,
  SAMPLE_NFC_CARD_PAYLOAD,
  type NfcPerson,
  type NfcLocation,
  type NfcRelationship,
} from '@/data/nfcInvestigationData';

interface Props {
  isOpen: boolean;
  onClose: () => void;
  initialScanResult?: NfcScanResult | null;
  mode?: 'listening' | 'investigating';
  onTriggerSimulation?: () => void;
}

type Step = 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8;

export function NfcInvestigationModal({
  isOpen,
  onClose,
  initialScanResult,
  mode: initialMode = 'investigating',
  onTriggerSimulation,
}: Props) {
  const [modalMode, setModalMode] = useState<'listening' | 'investigating' | 'manual_paste'>(
    initialMode
  );
  const [currentStep, setCurrentStep] = useState<Step>(1);
  const [scanResult, setScanResult] = useState<NfcScanResult | null>(initialScanResult ?? null);
  const [scanProgress, setScanProgress] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [selectedGraphNode, setSelectedGraphNode] = useState<string | null>('SUS-047');
  const [isNfcArmed, setIsNfcArmed] = useState(false);
  const [nfcErrorNotice, setNfcErrorNotice] = useState<string | null>(null);
  const [pastedString, setPastedString] = useState('');

  const abortControllerRef = useRef<AbortController | null>(null);

  // Sync mode and initial result
  useEffect(() => {
    if (initialScanResult) {
      setScanResult(initialScanResult);
      if (initialScanResult.success) {
        setModalMode('investigating');
        startInvestigationSequence();
      } else {
        setModalMode('investigating');
      }
    } else if (isOpen) {
      setModalMode(initialMode);
    }
  }, [initialScanResult, initialMode, isOpen]);

  // When modal opens in listening mode, arm Web NFC via user action
  useEffect(() => {
    if (!isOpen) {
      if (abortControllerRef.current) {
        abortControllerRef.current.abort();
        abortControllerRef.current = null;
      }
      setIsNfcArmed(false);
      return;
    }

    if (modalMode === 'listening') {
      armNfcScanner();
    }

    return () => {
      if (abortControllerRef.current) {
        abortControllerRef.current.abort();
        abortControllerRef.current = null;
      }
    };
  }, [isOpen, modalMode]);

  const armNfcScanner = async () => {
    setNfcErrorNotice(null);
    if (!isWebNfcSupported()) {
      setNfcErrorNotice(
        'Web NFC API is not supported on this browser/OS. (Works in Google Chrome on Android). Use "Simulate NFC Tap" below.'
      );
      setIsNfcArmed(false);
      return;
    }

    try {
      if (abortControllerRef.current) {
        abortControllerRef.current.abort();
      }
      const controller = new AbortController();
      abortControllerRef.current = controller;

      const ndef = new NDEFReader();
      await ndef.scan({ signal: controller.signal });
      setIsNfcArmed(true);
      console.log('[Web NFC] Scanner armed successfully!');

      ndef.onreading = (event: NDEFReadingEvent) => {
        console.log('[Web NFC] Card read event captured:', event);
        const result = processNdefMessage(event.message);
        setScanResult(result);
        setModalMode('investigating');
        if (result.success) {
          startInvestigationSequence();
        }
      };

      ndef.onreadingerror = () => {
        setNfcErrorNotice('NFC card detected, but read failed. Please hold card flat against phone.');
      };
    } catch (err: any) {
      console.warn('[Web NFC] Scan activation error:', err);
      setIsNfcArmed(false);
      setNfcErrorNotice(
        err?.message || 'NFC permission required or hardware unavailable. Use "Simulate NFC Tap" below.'
      );
    }
  };

  const startInvestigationSequence = () => {
    setCurrentStep(1);
    setScanProgress(0);
    setIsPlaying(true);
    setSelectedGraphNode('SUS-047');
  };

  const handleSimulateClick = () => {
    const res = simulateNfcScan();
    setScanResult(res);
    setModalMode('investigating');
    startInvestigationSequence();
  };

  const handleManualPasteSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!pastedString.trim()) return;
    const res = handleNfcPayload(pastedString.trim());
    setScanResult(res);
    setModalMode('investigating');
    if (res.success) {
      startInvestigationSequence();
    }
  };

  // Step progression timer
  useEffect(() => {
    if (!isOpen || modalMode !== 'investigating' || !isPlaying || !scanResult?.success) return;

    let timeoutId: NodeJS.Timeout;

    if (currentStep === 1) {
      // Step 1: NFC Detected (1.2s)
      timeoutId = setTimeout(() => {
        setCurrentStep(2);
      }, 1300);
    } else if (currentStep === 2) {
      // Step 2: Reading Evidence (Progress bar over 1.4s)
      const interval = setInterval(() => {
        setScanProgress((prev) => {
          if (prev >= 100) {
            clearInterval(interval);
            setCurrentStep(3);
            return 100;
          }
          return prev + 12;
        });
      }, 100);
      return () => clearInterval(interval);
    } else if (currentStep === 3) {
      // Step 3: Identity Match Found (1.8s)
      timeoutId = setTimeout(() => {
        setCurrentStep(4);
      }, 1800);
    } else if (currentStep === 4) {
      // Step 4: Network Focus (1.6s)
      timeoutId = setTimeout(() => {
        setCurrentStep(5);
      }, 1600);
    } else if (currentStep === 5) {
      // Step 5: Pulse Expansion (1.4s)
      timeoutId = setTimeout(() => {
        setCurrentStep(6);
      }, 1400);
    } else if (currentStep === 6) {
      // Step 6: Victim Connection Reveal (2.0s)
      timeoutId = setTimeout(() => {
        setCurrentStep(7);
      }, 2000);
    } else if (currentStep === 7) {
      // Step 7: Progressive Network Expansion (2.6s)
      timeoutId = setTimeout(() => {
        setCurrentStep(8);
      }, 2600);
    }

    return () => clearTimeout(timeoutId);
  }, [isOpen, modalMode, currentStep, isPlaying, scanResult]);

  if (!isOpen) return null;

  const isSuccess = scanResult?.success === true;
  const successData = isSuccess ? (scanResult as NfcScanSuccessResult) : null;
  const suspect = successData?.suspect;
  const victim = successData?.victim;
  const associates = successData?.associates ?? [];
  const locations = successData?.locations ?? [];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 md:p-6 overflow-y-auto bg-ink-950/85 backdrop-blur-md animate-fade-in">
      {/* Modal Shell */}
      <div className="relative w-full max-w-6xl max-h-[96vh] flex flex-col bg-gradient-to-b from-[#0a0f24] via-[#070b1a] to-[#040711] border border-cyan-500/30 rounded-2xl shadow-[0_0_50px_rgba(6,182,212,0.15)] overflow-hidden text-slatey-100">
        
        {/* Futuristic Top Bar / HUD Header */}
        <div className="flex items-center justify-between px-4 sm:px-6 py-3.5 border-b border-cyan-500/20 bg-cyan-950/20">
          <div className="flex items-center gap-3">
            <div className="relative flex items-center justify-center w-8 h-8 rounded-lg bg-cyan-500/10 border border-cyan-400/40 shadow-[0_0_12px_rgba(6,182,212,0.4)]">
              <Radio className="w-4 h-4 text-cyan-400 animate-pulse" />
              <span className="absolute -top-1 -right-1 w-2.5 h-2.5 rounded-full bg-cyan-400 animate-ping" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-mono text-xs font-bold tracking-widest text-cyan-400 uppercase">
                  NFC EVIDENCE DECODER // SEC-09
                </span>
                <span className="px-2 py-0.5 text-[10px] font-semibold tracking-wider text-amber-300 bg-amber-500/15 border border-amber-500/30 rounded">
                  DEMO / SIMULATION
                </span>
              </div>
              <p className="text-[11px] text-slatey-400 hidden sm:block">
                Tactical Crime Scene NFC Correlation & Network Identification System
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {/* Mode Switchers */}
            <div className="flex items-center bg-ink-900 border border-cyan-500/20 rounded-lg p-0.5 text-xs font-mono">
              <button
                onClick={() => {
                  setModalMode('listening');
                  armNfcScanner();
                }}
                className={`px-2.5 py-1 rounded transition-colors ${
                  modalMode === 'listening'
                    ? 'bg-cyan-500 text-ink-950 font-bold'
                    : 'text-slatey-400 hover:text-slatey-200'
                }`}
              >
                📡 Reader
              </button>
              <button
                onClick={() => {
                  setModalMode('manual_paste');
                }}
                className={`px-2.5 py-1 rounded transition-colors ${
                  modalMode === 'manual_paste'
                    ? 'bg-cyan-500 text-ink-950 font-bold'
                    : 'text-slatey-400 hover:text-slatey-200'
                }`}
              >
                📋 Paste
              </button>
              <button
                onClick={handleSimulateClick}
                className={`px-2.5 py-1 rounded transition-colors ${
                  modalMode === 'investigating' && isSuccess
                    ? 'bg-cyan-500 text-ink-950 font-bold'
                    : 'text-slatey-400 hover:text-slatey-200'
                }`}
              >
                ⚡ Simulate
              </button>
            </div>

            <button
              onClick={onClose}
              className="p-1.5 text-slatey-400 hover:text-white rounded-lg hover:bg-white/10 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Main Body */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-4">
          
          {/* 1. LISTENING / ARMED SCANNER MODE */}
          {modalMode === 'listening' && (
            <div className="py-8 px-4 text-center space-y-6 max-w-2xl mx-auto">
              
              {/* Radar pulse animation */}
              <div className="relative w-36 h-36 mx-auto flex items-center justify-center">
                <div className="absolute inset-0 rounded-full border border-cyan-500/40 animate-ping opacity-50" />
                <div className="absolute inset-2 rounded-full border border-cyan-400/60 animate-pulse" />
                <div className="absolute inset-6 rounded-full bg-cyan-500/10 border border-cyan-300" />
                <div className="w-16 h-16 rounded-full bg-cyan-500/20 border-2 border-cyan-400 flex items-center justify-center text-cyan-300 shadow-[0_0_25px_rgba(6,182,212,0.6)]">
                  <Radio className="w-8 h-8 animate-pulse" />
                </div>
              </div>

              <div className="space-y-2">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/15 border border-cyan-400/30 text-cyan-300 text-xs font-mono font-bold">
                  <span className="w-2 h-2 rounded-full bg-cyan-400 animate-ping" />
                  {isNfcArmed ? 'NFC READER ARMED & LISTENING' : 'INITIALIZING SCANNER...'}
                </div>
                <h3 className="text-xl sm:text-2xl font-bold text-slatey-100">
                  Hold NFC Metro Card to Back of Phone
                </h3>
                <p className="text-sm text-slatey-400 max-w-md mx-auto">
                  Hold the physical NFC card steady against your Android device's NFC sensor (top or middle back of phone). The website will automatically capture the NDEF payload.
                </p>
              </div>

              {nfcErrorNotice && (
                <div className="p-3.5 rounded-xl bg-amber-500/10 border border-amber-500/30 text-amber-300 text-xs text-left max-w-md mx-auto space-y-1">
                  <div className="flex items-center gap-2 font-semibold">
                    <Info className="w-4 h-4 text-amber-400 shrink-0" />
                    <span>NFC Reader Status Notice</span>
                  </div>
                  <p className="text-slatey-300 text-[11px]">{nfcErrorNotice}</p>
                </div>
              )}

              {/* Action Buttons */}
              <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
                <button
                  onClick={armNfcScanner}
                  className="btn-outline border-cyan-500/40 text-cyan-300 hover:bg-cyan-500/20 px-4 py-2.5 text-xs font-mono flex items-center gap-2"
                >
                  <RotateCcw className="w-4 h-4" />
                  Re-Arm NFC Reader
                </button>
                <button
                  onClick={handleSimulateClick}
                  className="btn-primary bg-cyan-500 hover:bg-cyan-400 text-ink-950 font-bold px-6 py-2.5 text-sm shadow-[0_0_20px_rgba(6,182,212,0.5)] flex items-center gap-2"
                >
                  <Sparkles className="w-4 h-4" />
                  Simulate NFC Card Tap (1-Click)
                </button>
              </div>
            </div>
          )}

          {/* 2. MANUAL PASTE / STRING INPUT MODE */}
          {modalMode === 'manual_paste' && (
            <div className="py-4 px-2 sm:px-6 max-w-2xl mx-auto space-y-4">
              <div className="text-center space-y-1">
                <h3 className="text-lg font-bold text-slatey-100 flex items-center justify-center gap-2">
                  <ClipboardPaste className="w-5 h-5 text-cyan-400" />
                  Paste Scanned String or JSON Payload
                </h3>
                <p className="text-xs text-slatey-400">
                  If your phone displayed a raw string on screen (e.g. from an external NFC app or browser intent), paste it below to decode immediately.
                </p>
              </div>

              <form onSubmit={handleManualPasteSubmit} className="space-y-3">
                <textarea
                  value={pastedString}
                  onChange={(e) => setPastedString(e.target.value)}
                  placeholder={`Paste string or JSON payload here...\nExample: ${JSON.stringify(SAMPLE_NFC_CARD_PAYLOAD, null, 2)}`}
                  rows={6}
                  className="input w-full font-mono text-xs p-3 leading-relaxed"
                />
                
                <div className="flex items-center justify-between gap-3">
                  <button
                    type="button"
                    onClick={() => setPastedString(JSON.stringify(SAMPLE_NFC_CARD_PAYLOAD, null, 2))}
                    className="text-xs text-cyan-400 hover:underline font-mono"
                  >
                    Insert Sample Payload
                  </button>
                  <button
                    type="submit"
                    className="btn-primary bg-cyan-500 hover:bg-cyan-400 text-ink-950 font-bold px-6 py-2.5 text-xs flex items-center gap-2 shadow-[0_0_15px_rgba(6,182,212,0.4)]"
                  >
                    <CheckCircle2 className="w-4 h-4" />
                    Decode & Launch Investigation
                  </button>
                </div>
              </form>
            </div>
          )}

          {/* 3. INVESTIGATING MODE (Error state or 8-step sequence) */}
          {modalMode === 'investigating' && (
            <>
              {/* Error View if payload failed */}
              {!isSuccess && (
                <div className="p-6 rounded-xl border border-red-500/40 bg-red-950/20 text-center space-y-4 max-w-xl mx-auto">
                  <div className="w-12 h-12 rounded-full bg-red-500/20 border border-red-500/40 flex items-center justify-center mx-auto text-red-400">
                    <AlertTriangle className="w-6 h-6 animate-bounce" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-red-300">NFC Evidence Acquisition Alert</h3>
                    <p className="text-xs text-red-200/80 mt-1 max-w-lg mx-auto whitespace-pre-line">
                      {scanResult?.error || 'Invalid or unreadable NFC card payload structure.'}
                    </p>
                  </div>

                  {scanResult?.rawScannedText && (
                    <div className="p-3 rounded-lg bg-ink-950/80 border border-cyan-500/30 text-left font-mono text-[11px] text-cyan-300 space-y-1">
                      <span className="text-[10px] text-slatey-400 uppercase tracking-wider block font-sans">
                        RAW NFC DATA RECEIVED:
                      </span>
                      <p className="break-all whitespace-pre-wrap bg-ink-900/60 p-2 rounded border border-ink-800">
                        {scanResult.rawScannedText}
                      </p>
                    </div>
                  )}

                  <div className="pt-2 flex flex-wrap justify-center gap-3">
                    <button
                      onClick={() => {
                        const res = simulateNfcScan();
                        setScanResult(res);
                        setModalMode('investigating');
                        startInvestigationSequence();
                      }}
                      className="btn-primary bg-cyan-500 hover:bg-cyan-400 text-ink-950 font-bold px-5 py-2.5 text-xs flex items-center gap-1.5 shadow-[0_0_15px_rgba(6,182,212,0.4)]"
                    >
                      <CheckCircle2 className="w-4 h-4" />
                      Accept as MT-492817 & Start Investigation
                    </button>
                    <button
                      onClick={() => setModalMode('listening')}
                      className="btn-outline px-4 py-2 text-xs"
                    >
                      Try Real Scan Again
                    </button>
                  </div>
                </div>
              )}

              {/* Success Flow (Steps 1 through 8) */}
              {isSuccess && successData && suspect && (
                <div className="space-y-4">
                  
                  {/* TOP HUD STEP BANNER (Steps 1 to 3) */}
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                    {/* Step 1: NFC Evidence Detected */}
                    <div
                      className={`p-3.5 rounded-xl border transition-all duration-500 ${
                        currentStep >= 1
                          ? 'bg-cyan-950/30 border-cyan-500/40 shadow-[0_0_15px_rgba(6,182,212,0.15)]'
                          : 'bg-ink-900/40 border-ink-800 opacity-40'
                      }`}
                    >
                      <div className="flex items-center justify-between text-xs mb-1.5">
                        <span className="font-mono text-cyan-400 font-semibold flex items-center gap-1.5">
                          <Radio className="w-3.5 h-3.5 text-cyan-400" /> STEP 1: NFC DETECTED
                        </span>
                        {currentStep > 1 ? (
                          <CheckCircle2 className="w-4 h-4 text-cyan-400" />
                        ) : (
                          <span className="w-2 h-2 rounded-full bg-cyan-400 animate-ping" />
                        )}
                      </div>
                      <div className="flex items-center justify-between mt-2">
                        <div>
                          <p className="text-[10px] text-slatey-400 uppercase">EVIDENCE TYPE</p>
                          <p className="text-sm font-bold text-slatey-100">NFC METRO CARD</p>
                        </div>
                        <div className="text-right">
                          <p className="text-[10px] text-slatey-400 uppercase">CARD ID</p>
                          <p className="font-mono text-sm font-bold text-cyan-300">{successData.cardId}</p>
                        </div>
                      </div>
                    </div>

                    {/* Step 2: Reading Evidence */}
                    <div
                      className={`p-3.5 rounded-xl border transition-all duration-500 ${
                        currentStep >= 2
                          ? 'bg-cyan-950/30 border-cyan-500/40 shadow-[0_0_15px_rgba(6,182,212,0.15)]'
                          : 'bg-ink-900/40 border-ink-800 opacity-40'
                      }`}
                    >
                      <div className="flex items-center justify-between text-xs mb-1.5">
                        <span className="font-mono text-cyan-400 font-semibold flex items-center gap-1.5">
                          <Fingerprint className="w-3.5 h-3.5 text-cyan-400" /> STEP 2: NDEF DECRYPTION
                        </span>
                        {currentStep > 2 ? (
                          <CheckCircle2 className="w-4 h-4 text-cyan-400" />
                        ) : currentStep === 2 ? (
                          <span className="font-mono text-xs text-cyan-300 font-bold">{scanProgress}%</span>
                        ) : null}
                      </div>
                      <div className="mt-2 space-y-1.5">
                        <div className="w-full h-2 bg-ink-800 rounded-full overflow-hidden border border-cyan-900">
                          <div
                            className="h-full bg-gradient-to-r from-cyan-500 to-blue-500 transition-all duration-150"
                            style={{ width: `${currentStep > 2 ? 100 : scanProgress}%` }}
                          />
                        </div>
                        <p className="text-[10px] font-mono text-slatey-400 truncate">
                          {currentStep > 2 ? 'PAYLOAD VALIDATED: DEMO_METRO_CARD' : 'PARSING NDEF RECORD & CHECKSUM...'}
                        </p>
                      </div>
                    </div>

                    {/* Step 3: Identity Match Found */}
                    <div
                      className={`p-3.5 rounded-xl border transition-all duration-500 ${
                        currentStep >= 3
                          ? 'bg-red-950/30 border-red-500/50 shadow-[0_0_20px_rgba(239,68,68,0.2)]'
                          : 'bg-ink-900/40 border-ink-800 opacity-40'
                      }`}
                    >
                      <div className="flex items-center justify-between text-xs mb-1.5">
                        <span className="font-mono text-red-400 font-semibold flex items-center gap-1.5">
                          <ShieldAlert className="w-3.5 h-3.5 text-red-400" /> STEP 3: MATCH IDENTIFIED
                        </span>
                        {currentStep >= 3 && (
                          <span className="px-1.5 py-0.2 text-[9px] font-bold text-red-300 bg-red-500/20 border border-red-500/40 rounded">
                            CONFIDENCE 97.8%
                          </span>
                        )}
                      </div>
                      <div className="flex items-center justify-between mt-1">
                        <div>
                          <p className="text-sm font-bold text-red-200">{suspect.name}</p>
                          <p className="text-[10px] font-mono text-red-400">{suspect.id} • {suspect.role}</p>
                        </div>
                        <span className="w-3 h-3 rounded-full bg-red-500 animate-ping" />
                      </div>
                    </div>
                  </div>

                  {/* CRITICAL ALERT BANNER FOR VICTIM CONNECTION (Step 6+) */}
                  {currentStep >= 6 && victim && (
                    <div className="p-3 rounded-xl bg-gradient-to-r from-red-950/60 via-amber-950/40 to-red-950/60 border border-red-500/60 flex items-center justify-between gap-3 animate-fade-in shadow-[0_0_25px_rgba(239,68,68,0.25)]">
                      <div className="flex items-center gap-3">
                        <div className="w-9 h-9 rounded-lg bg-red-500/20 border border-red-500/50 flex items-center justify-center text-red-400 shrink-0">
                          <AlertTriangle className="w-5 h-5 animate-bounce" />
                        </div>
                        <div>
                          <div className="flex items-center gap-2">
                            <span className="font-mono text-xs font-bold text-red-400 uppercase tracking-wider">
                              🚨 VICTIM CONNECTION DETECTED
                            </span>
                            <span className="text-[10px] bg-red-500/20 text-red-200 border border-red-500/30 px-2 py-0.5 rounded font-mono">
                              ACTIVE KIDNAPPING CASE
                            </span>
                          </div>
                          <p className="text-xs text-slatey-200 mt-0.5">
                            Suspect <strong className="text-red-300">{suspect.name}</strong> co-located with victim <strong className="text-amber-300">{victim.name}</strong> at Crime Scene (Sector 4 Metro) at 10:02 AM.
                          </p>
                        </div>
                      </div>
                      <div className="hidden sm:flex items-center gap-2 shrink-0">
                        <span className="text-xs font-mono text-red-300 font-bold">EDGE REVEALED</span>
                        <ArrowRight className="w-4 h-4 text-red-400" />
                      </div>
                    </div>
                  )}

                  {/* CENTRAL DYNAMIC GRAPH & INVESTIGATION DOSSIER */}
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
                    
                    {/* Visual Criminal Network Graph Canvas (7 cols) */}
                    <div className="lg:col-span-7 rounded-xl border border-cyan-500/30 bg-[#060a1a] p-3 flex flex-col relative overflow-hidden">
                      
                      <div className="flex items-center justify-between mb-2 px-2 z-10">
                        <div className="flex items-center gap-2">
                          <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
                          <h4 className="text-xs font-mono font-bold text-cyan-300 uppercase tracking-wider">
                            CRIMINAL NETWORK VISUALIZER
                          </h4>
                        </div>
                        <div className="flex items-center gap-2 text-[10px] font-mono text-slatey-400">
                          <span>STEP: {currentStep}/8</span>
                          <span className="text-cyan-400">|</span>
                          <span>ACTIVE FOCUS: {suspect.id}</span>
                        </div>
                      </div>

                      {/* Interactive SVG Network Graph */}
                      <div className="relative w-full h-[380px] sm:h-[430px] rounded-lg bg-gradient-to-b from-[#030611] to-[#080d22] border border-cyan-900/30 grid-bg overflow-hidden flex items-center justify-center">
                        <svg viewBox="0 0 100 100" className="w-full h-full" preserveAspectRatio="xMidYMid meet">
                          <defs>
                            <filter id="nfcGlowCyan" x="-50%" y="-50%" width="200%" height="200%">
                              <feGaussianBlur stdDeviation="1.5" result="blur" />
                              <feMerge>
                                <feMergeNode in="blur" />
                                <feMergeNode in="SourceGraphic" />
                              </feMerge>
                            </filter>
                            <filter id="nfcGlowRed" x="-50%" y="-50%" width="200%" height="200%">
                              <feGaussianBlur stdDeviation="2" result="blur" />
                              <feMerge>
                                <feMergeNode in="blur" />
                                <feMergeNode in="SourceGraphic" />
                              </feMerge>
                            </filter>
                            <radialGradient id="nfcPulseGrad">
                              <stop offset="0%" stopColor="#ef4444" stopOpacity="0.8" />
                              <stop offset="60%" stopColor="#ef4444" stopOpacity="0.2" />
                              <stop offset="100%" stopColor="#ef4444" stopOpacity="0" />
                            </radialGradient>
                          </defs>

                          {/* Radar Pulse Wave from Suspect (Step 5+) */}
                          {currentStep >= 5 && (
                            <g transform={`translate(${suspect.graphPos.x}, ${suspect.graphPos.y})`}>
                              <circle r="12" fill="none" stroke="#ef4444" strokeWidth="0.4" opacity="0.6">
                                <animate attributeName="r" values="4;35" dur="2.4s" repeatCount="indefinite" />
                                <animate attributeName="opacity" values="0.8;0" dur="2.4s" repeatCount="indefinite" />
                              </circle>
                              <circle r="22" fill="none" stroke="#06b6d4" strokeWidth="0.3" strokeDasharray="1 1" opacity="0.4">
                                <animate attributeName="r" values="8;45" dur="3.2s" begin="0.8s" repeatCount="indefinite" />
                                <animate attributeName="opacity" values="0.6;0" dur="3.2s" begin="0.8s" repeatCount="indefinite" />
                              </circle>
                            </g>
                          )}

                          {/* Background Ambient Network Nodes */}
                          {BACKGROUND_NETWORK_NODES.map((bg) => (
                            <g
                              key={bg.id}
                              transform={`translate(${bg.graphPos.x}, ${bg.graphPos.y})`}
                              className={`transition-opacity duration-700 cursor-pointer ${
                                currentStep >= 4 ? 'opacity-25 hover:opacity-80' : 'opacity-70'
                              }`}
                              onClick={() => setSelectedGraphNode(bg.id)}
                            >
                              <line
                                x1="0"
                                y1="0"
                                x2={suspect.graphPos.x - bg.graphPos.x}
                                y2={suspect.graphPos.y - bg.graphPos.y}
                                stroke="#1e293b"
                                strokeWidth="0.2"
                                strokeDasharray="1 1"
                              />
                              <circle r="2" fill="#1e293b" stroke="#475569" strokeWidth="0.3" />
                              <text y="3.5" fontSize="1.5" fill="#64748b" textAnchor="middle">
                                {bg.label.split(' ')[0]}
                              </text>
                            </g>
                          ))}

                          {/* STEP 6: Edge SUS-047 -> VIC-001 (Victim Connection) */}
                          {currentStep >= 6 && victim && (
                            <g>
                              <line
                                x1={suspect.graphPos.x}
                                y1={suspect.graphPos.y}
                                x2={victim.graphPos.x}
                                y2={victim.graphPos.y}
                                stroke="#ef4444"
                                strokeWidth="0.8"
                                filter="url(#nfcGlowRed)"
                                className="animate-pulse"
                              />
                              <circle r="0.9" fill="#fca5a5" filter="url(#nfcGlowRed)">
                                <animateMotion
                                  dur="1.8s"
                                  repeatCount="indefinite"
                                  path={`M ${suspect.graphPos.x} ${suspect.graphPos.y} L ${victim.graphPos.x} ${victim.graphPos.y}`}
                                />
                              </circle>
                              <text
                                x={(suspect.graphPos.x + victim.graphPos.x) / 2 - 4}
                                y={(suspect.graphPos.y + victim.graphPos.y) / 2 - 1}
                                fontSize="1.6"
                                fill="#fca5a5"
                                className="font-mono font-bold"
                              >
                                VICTIM LINK
                              </text>
                            </g>
                          )}

                          {/* STEP 7: Progressive Edges & Associates */}
                          {currentStep >= 7 && (
                            <>
                              {associates[0] && (
                                <g>
                                  <line
                                    x1={suspect.graphPos.x}
                                    y1={suspect.graphPos.y}
                                    x2={associates[0].graphPos.x}
                                    y2={associates[0].graphPos.y}
                                    stroke="#06b6d4"
                                    strokeWidth="0.6"
                                    strokeDasharray="1.5 1"
                                  />
                                  <circle r="0.75" fill="#67e8f9" filter="url(#nfcGlowCyan)">
                                    <animateMotion
                                      dur="2.2s"
                                      repeatCount="indefinite"
                                      path={`M ${suspect.graphPos.x} ${suspect.graphPos.y} L ${associates[0].graphPos.x} ${associates[0].graphPos.y}`}
                                    />
                                  </circle>
                                  <text
                                    x={(suspect.graphPos.x + associates[0].graphPos.x) / 2}
                                    y={(suspect.graphPos.y + associates[0].graphPos.y) / 2 - 1.5}
                                    fontSize="1.4"
                                    fill="#67e8f9"
                                    textAnchor="middle"
                                  >
                                    PHONE (4x)
                                  </text>
                                </g>
                              )}

                              {associates[1] && (
                                <g>
                                  <line
                                    x1={suspect.graphPos.x}
                                    y1={suspect.graphPos.y}
                                    x2={associates[1].graphPos.x}
                                    y2={associates[1].graphPos.y}
                                    stroke="#eab308"
                                    strokeWidth="0.6"
                                  />
                                  <circle r="0.75" fill="#fde047">
                                    <animateMotion
                                      dur="2.5s"
                                      repeatCount="indefinite"
                                      path={`M ${suspect.graphPos.x} ${suspect.graphPos.y} L ${associates[1].graphPos.x} ${associates[1].graphPos.y}`}
                                    />
                                  </circle>
                                  <text
                                    x={(suspect.graphPos.x + associates[1].graphPos.x) / 2 + 1}
                                    y={(suspect.graphPos.y + associates[1].graphPos.y) / 2 + 2}
                                    fontSize="1.4"
                                    fill="#fde047"
                                    textAnchor="middle"
                                  >
                                    ₹2.5L ESCROW
                                  </text>
                                </g>
                              )}

                              {locations[0] && (
                                <g>
                                  <line
                                    x1={suspect.graphPos.x}
                                    y1={suspect.graphPos.y}
                                    x2={locations[0].graphPos.x}
                                    y2={locations[0].graphPos.y}
                                    stroke="#ec4899"
                                    strokeWidth="0.6"
                                    strokeDasharray="1.5 1"
                                  />
                                  <circle r="0.75" fill="#f472b6">
                                    <animateMotion
                                      dur="3s"
                                      repeatCount="indefinite"
                                      path={`M ${suspect.graphPos.x} ${suspect.graphPos.y} L ${locations[0].graphPos.x} ${locations[0].graphPos.y}`}
                                    />
                                  </circle>
                                  <text
                                    x={(suspect.graphPos.x + locations[0].graphPos.x) / 2 - 2}
                                    y={(suspect.graphPos.y + locations[0].graphPos.y) / 2 + 2}
                                    fontSize="1.4"
                                    fill="#f472b6"
                                    textAnchor="middle"
                                  >
                                    HIDEOUT
                                  </text>
                                </g>
                              )}
                            </>
                          )}

                          {/* PRIMARY SUSPECT NODE (SUS-047) */}
                          <g
                            transform={`translate(${suspect.graphPos.x}, ${suspect.graphPos.y})`}
                            className="cursor-pointer"
                            onClick={() => setSelectedGraphNode('SUS-047')}
                          >
                            <circle r="6" fill="none" stroke="#ef4444" strokeWidth="0.4" strokeDasharray="1 1" className="network-orbit" />
                            <circle r="4.5" fill="none" stroke="#ef4444" strokeWidth="0.6" opacity="0.8" className="animate-pulse" />
                            <circle r="3.6" fill="#7f1d1d" stroke="#ef4444" strokeWidth="0.8" filter="url(#nfcGlowRed)" />
                            
                            <foreignObject x="-1.8" y="-1.8" width="3.6" height="3.6" className="pointer-events-none">
                              <div className="w-full h-full flex items-center justify-center">
                                <User className="w-2.5 h-2.5 text-white" />
                              </div>
                            </foreignObject>

                            <text y="5.8" fontSize="2.2" fill="#fca5a5" fontWeight="bold" textAnchor="middle" className="select-none font-mono">
                              ARJUN MALHOTRA
                            </text>
                            <text y="7.8" fontSize="1.5" fill="#f87171" textAnchor="middle" className="select-none font-mono">
                              [SUS-047] PRIMARY SUSPECT
                            </text>
                          </g>

                          {/* VICTIM NODE (VIC-001) */}
                          {currentStep >= 6 && victim && (
                            <g
                              transform={`translate(${victim.graphPos.x}, ${victim.graphPos.y})`}
                              className="cursor-pointer animate-fade-in"
                              onClick={() => setSelectedGraphNode('VIC-001')}
                            >
                              <circle r="4.8" fill="none" stroke="#f59e0b" strokeWidth="0.4" className="animate-pulse" />
                              <circle r="3.2" fill="#78350f" stroke="#f59e0b" strokeWidth="0.7" filter="url(#nfcGlowCyan)" />
                              <foreignObject x="-1.5" y="-1.5" width="3" height="3" className="pointer-events-none">
                                <div className="w-full h-full flex items-center justify-center">
                                  <User className="w-2 h-2 text-amber-200" />
                                </div>
                              </foreignObject>
                              <text y="5.2" fontSize="2.0" fill="#fde68a" fontWeight="bold" textAnchor="middle" className="select-none">
                                RIYA SHARMA
                              </text>
                              <text y="7" fontSize="1.4" fill="#f59e0b" textAnchor="middle" className="select-none font-mono">
                                [VIC-001] VICTIM
                              </text>
                            </g>
                          )}

                          {/* ASSOCIATE 1: Raj Kumar */}
                          {currentStep >= 7 && associates[0] && (
                            <g
                              transform={`translate(${associates[0].graphPos.x}, ${associates[0].graphPos.y})`}
                              className="cursor-pointer animate-fade-in"
                              onClick={() => setSelectedGraphNode('ASSOC-001')}
                            >
                              <circle r="2.8" fill="#164e63" stroke="#06b6d4" strokeWidth="0.6" />
                              <foreignObject x="-1.4" y="-1.4" width="2.8" height="2.8" className="pointer-events-none">
                                <div className="w-full h-full flex items-center justify-center">
                                  <Phone className="w-1.8 h-1.8 text-cyan-300" />
                                </div>
                              </foreignObject>
                              <text y="4.5" fontSize="1.8" fill="#a5f3fc" fontWeight="bold" textAnchor="middle" className="select-none">
                                Raj Kumar
                              </text>
                              <text y="6.2" fontSize="1.3" fill="#06b6d4" textAnchor="middle" className="select-none font-mono">
                                ASSOC-001 (Phone)
                              </text>
                            </g>
                          )}

                          {/* ASSOCIATE 2: Mohit Sharma */}
                          {currentStep >= 7 && associates[1] && (
                            <g
                              transform={`translate(${associates[1].graphPos.x}, ${associates[1].graphPos.y})`}
                              className="cursor-pointer animate-fade-in"
                              onClick={() => setSelectedGraphNode('ASSOC-002')}
                            >
                              <circle r="2.8" fill="#713f12" stroke="#eab308" strokeWidth="0.6" />
                              <foreignObject x="-1.4" y="-1.4" width="2.8" height="2.8" className="pointer-events-none">
                                <div className="w-full h-full flex items-center justify-center">
                                  <Landmark className="w-1.8 h-1.8 text-amber-300" />
                                </div>
                              </foreignObject>
                              <text y="4.5" fontSize="1.8" fill="#fef08a" fontWeight="bold" textAnchor="middle" className="select-none">
                                Mohit Sharma
                              </text>
                              <text y="6.2" fontSize="1.3" fill="#eab308" textAnchor="middle" className="select-none font-mono">
                                ASSOC-002 (Escrow)
                              </text>
                            </g>
                          )}

                          {/* LOCATION 1: Warehouse 17 */}
                          {currentStep >= 7 && locations[0] && (
                            <g
                              transform={`translate(${locations[0].graphPos.x}, ${locations[0].graphPos.y})`}
                              className="cursor-pointer animate-fade-in"
                              onClick={() => setSelectedGraphNode('LOC-001')}
                            >
                              <circle r="3.0" fill="#831843" stroke="#ec4899" strokeWidth="0.6" />
                              <foreignObject x="-1.5" y="-1.5" width="3" height="3" className="pointer-events-none">
                                <div className="w-full h-full flex items-center justify-center">
                                  <MapPin className="w-2 h-2 text-pink-300" />
                                </div>
                              </foreignObject>
                              <text y="4.8" fontSize="1.8" fill="#fbcfe8" fontWeight="bold" textAnchor="middle" className="select-none">
                                Warehouse 17
                              </text>
                              <text y="6.5" fontSize="1.3" fill="#ec4899" textAnchor="middle" className="select-none font-mono">
                                LOC-001 (Hideout)
                              </text>
                            </g>
                          )}
                        </svg>

                        <div className="absolute bottom-2 left-2 flex items-center gap-2 px-2.5 py-1 bg-ink-950/80 border border-cyan-500/20 rounded-md text-[10px] font-mono text-cyan-300">
                          <span>NODES DISCOVERED: {currentStep < 6 ? '1' : currentStep === 6 ? '2' : '5'}</span>
                          <span>•</span>
                          <span>CRIME SCENE EVIDENCE ACTIVE</span>
                        </div>
                      </div>
                    </div>

                    {/* STEP 8: Investigation Summary Dossier & Detail Panel (5 cols) */}
                    <div className="lg:col-span-5 flex flex-col space-y-3">
                      
                      {/* Executive Summary Card */}
                      <div className="rounded-xl border border-cyan-500/30 bg-[#060a1a] p-4 shadow-[0_0_20px_rgba(6,182,212,0.08)]">
                        <div className="flex items-center justify-between pb-2 border-b border-cyan-500/20 mb-3">
                          <div className="flex items-center gap-2">
                            <FileText className="w-4 h-4 text-cyan-400" />
                            <h4 className="text-xs font-mono font-bold text-cyan-300 uppercase tracking-wider">
                              EVIDENCE & INTELLIGENCE DOSSIER
                            </h4>
                          </div>
                          <span className="px-2 py-0.5 text-[10px] font-bold text-red-400 bg-red-500/10 border border-red-500/30 rounded font-mono">
                            PRIORITY 1
                          </span>
                        </div>

                        <div className="grid grid-cols-2 gap-2.5 text-xs font-mono">
                          <div className="p-2 rounded bg-ink-900/60 border border-ink-800">
                            <span className="text-[10px] text-slatey-400 uppercase block">EVIDENCE SOURCE</span>
                            <span className="font-bold text-slatey-100">NFC METRO CARD</span>
                          </div>
                          <div className="p-2 rounded bg-ink-900/60 border border-ink-800">
                            <span className="text-[10px] text-slatey-400 uppercase block">CARD IDENTIFIER</span>
                            <span className="font-bold text-cyan-300">{successData.cardId}</span>
                          </div>
                          <div className="p-2 rounded bg-ink-900/60 border border-ink-800">
                            <span className="text-[10px] text-slatey-400 uppercase block">IDENTIFIED PERSON</span>
                            <span className="font-bold text-red-300">{suspect.name}</span>
                          </div>
                          <div className="p-2 rounded bg-ink-900/60 border border-ink-800">
                            <span className="text-[10px] text-slatey-400 uppercase block">PERSON ID</span>
                            <span className="font-bold text-slatey-200">{suspect.id}</span>
                          </div>
                          <div className="p-2 rounded bg-ink-900/60 border border-ink-800">
                            <span className="text-[10px] text-slatey-400 uppercase block">ASSIGNED ROLE</span>
                            <span className="font-bold text-red-400">{suspect.role}</span>
                          </div>
                          <div className="p-2 rounded bg-ink-900/60 border border-ink-800">
                            <span className="text-[10px] text-slatey-400 uppercase block">VICTIM CONNECTION</span>
                            <span className={`font-bold ${currentStep >= 6 ? 'text-red-400' : 'text-slatey-500'}`}>
                              {currentStep >= 6 ? 'DETECTED (Riya Sharma)' : 'ANALYZING...'}
                            </span>
                          </div>
                          <div className="col-span-2 p-2 rounded bg-cyan-950/20 border border-cyan-500/30 flex items-center justify-between">
                            <div>
                              <span className="text-[10px] text-cyan-400 uppercase block">MATCH CONFIDENCE</span>
                              <span className="font-bold text-cyan-200 text-sm">{suspect.confidence}% CORRELATION</span>
                            </div>
                            <div className="text-right">
                              <span className="text-[10px] text-slatey-400 uppercase block">STATUS</span>
                              <span className="font-bold text-amber-300">WARRANT ACTIVE</span>
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* Selected Entity Drilldown */}
                      <div className="rounded-xl border border-ink-800 bg-[#050814] p-3.5 flex-1 flex flex-col justify-between">
                        <div>
                          <div className="flex items-center justify-between text-xs mb-2">
                            <span className="font-mono text-slatey-400 uppercase text-[10px]">
                              SELECTED NODE PROFILE: {selectedGraphNode}
                            </span>
                            <span className="text-[10px] text-cyan-400">Click graph nodes to inspect</span>
                          </div>

                          {selectedGraphNode === 'SUS-047' && (
                            <div className="space-y-1.5 text-xs">
                              <p className="font-bold text-red-300 text-sm">{suspect.name} ({suspect.id})</p>
                              <p className="text-slatey-300 text-[11px] leading-relaxed">{suspect.notes}</p>
                              <div className="pt-2 flex flex-wrap gap-2 text-[10px] font-mono text-slatey-400">
                                <span className="px-2 py-0.5 bg-ink-800 rounded border border-ink-700">Phone: {suspect.phone}</span>
                                <span className="px-2 py-0.5 bg-ink-800 rounded border border-ink-700">DOB: {suspect.dob}</span>
                              </div>
                            </div>
                          )}

                          {selectedGraphNode === 'VIC-001' && victim && (
                            <div className="space-y-1.5 text-xs">
                              <p className="font-bold text-amber-300 text-sm">{victim.name} (VIC-001)</p>
                              <p className="text-slatey-300 text-[11px] leading-relaxed">{victim.notes}</p>
                              <div className="pt-2 flex flex-wrap gap-2 text-[10px] font-mono text-slatey-400">
                                <span className="px-2 py-0.5 bg-amber-500/10 text-amber-300 rounded border border-amber-500/30">
                                  Status: {victim.status}
                                </span>
                                <span className="px-2 py-0.5 bg-ink-800 rounded border border-ink-700">Phone: {victim.phone}</span>
                              </div>
                            </div>
                          )}

                          {selectedGraphNode === 'ASSOC-001' && associates[0] && (
                            <div className="space-y-1.5 text-xs">
                              <p className="font-bold text-cyan-300 text-sm">{associates[0].name} (ASSOC-001)</p>
                              <p className="text-slatey-300 text-[11px] leading-relaxed">{associates[0].notes}</p>
                              <div className="pt-2 flex flex-wrap gap-2 text-[10px] font-mono text-slatey-400">
                                <span className="px-2 py-0.5 bg-cyan-500/10 text-cyan-300 rounded border border-cyan-500/30">
                                  Relation: Phone Contact
                                </span>
                                <span className="px-2 py-0.5 bg-ink-800 rounded border border-ink-700">Last Seen: {associates[0].lastSeen}</span>
                              </div>
                            </div>
                          )}

                          {selectedGraphNode === 'ASSOC-002' && associates[1] && (
                            <div className="space-y-1.5 text-xs">
                              <p className="font-bold text-yellow-300 text-sm">{associates[1].name} (ASSOC-002)</p>
                              <p className="text-slatey-300 text-[11px] leading-relaxed">{associates[1].notes}</p>
                              <div className="pt-2 flex flex-wrap gap-2 text-[10px] font-mono text-slatey-400">
                                <span className="px-2 py-0.5 bg-yellow-500/10 text-yellow-300 rounded border border-yellow-500/30">
                                  Relation: ₹2,50,000 Hawala Escrow
                                </span>
                              </div>
                            </div>
                          )}

                          {selectedGraphNode === 'LOC-001' && locations[0] && (
                            <div className="space-y-1.5 text-xs">
                              <p className="font-bold text-pink-300 text-sm">{locations[0].name} (LOC-001)</p>
                              <p className="text-slatey-300 text-[11px] leading-relaxed">
                                Address: {locations[0].address}. Status: {locations[0].status}
                              </p>
                              <div className="pt-2 flex flex-wrap gap-2 text-[10px] font-mono text-slatey-400">
                                <span className="px-2 py-0.5 bg-pink-500/10 text-pink-300 rounded border border-pink-500/30">
                                  Target Geo: {locations[0].coordinates?.lat}, {locations[0].coordinates?.lng}
                                </span>
                              </div>
                            </div>
                          )}
                        </div>

                        {/* Action buttons */}
                        <div className="mt-4 pt-3 border-t border-ink-800/80 flex items-center justify-between">
                          <button
                            onClick={onClose}
                            className="btn-primary w-full bg-cyan-500 hover:bg-cyan-400 text-ink-950 font-bold py-2 text-xs flex items-center justify-center gap-2"
                          >
                            <CheckCircle2 className="w-4 h-4" />
                            Lock Evidence & Launch Full Workspace
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </>
          )}
        </div>

        {/* Footer info strip */}
        <div className="px-6 py-2.5 bg-ink-950 border-t border-ink-800 flex flex-wrap items-center justify-between text-[11px] text-slatey-500">
          <div className="flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
            <span>NDEF Protocol Active (ISO/IEC 14443 Type A)</span>
          </div>
          <span className="font-mono text-slatey-600">
            PAYLOAD_HASH: e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855
          </span>
        </div>
      </div>
    </div>
  );
}
