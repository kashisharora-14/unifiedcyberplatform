import { useState, useEffect, useCallback } from 'react';
import { Sidebar, Topbar, PageContainer, useRoute, type RouteKey } from '@/components/Shell';
import { LandingPage } from '@/pages/LandingPage';
import { DashboardPage } from '@/pages/DashboardPage';
import { CasesPage, CaseDetailPage } from '@/pages/CasesPage';
import { IngestionPage } from '@/pages/IngestionPage';
import { InvestigationPage } from '@/pages/InvestigationPage';
import { NetworkPage } from '@/pages/NetworkPage';
import { TimelinePage } from '@/pages/TimelinePage';
import { GeospatialPage } from '@/pages/GeospatialPage';
import { AlertsPage } from '@/pages/AlertsPage';
import { SearchPage } from '@/pages/SearchPage';
import { ReportsPage } from '@/pages/ReportsPage';
import { SettingsPage } from '@/pages/SettingsPage';
import { type CaseRecord } from '@/data/mockData';
import { NfcInvestigationModal } from '@/components/NfcInvestigationModal';
import {
  isWebNfcSupported,
  processNdefMessage,
  simulateNfcScan,
  type NfcScanResult,
} from '@/services/nfcService';
import { Radio } from 'lucide-react';

function App() {
  const [entered, setEntered] = useState(false);
  const [route, go] = useRoute();
  const [openCase, setOpenCase] = useState<CaseRecord | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  
  // NFC state
  const [nfcModalOpen, setNfcModalOpen] = useState(false);
  const [nfcModalMode, setNfcModalMode] = useState<'listening' | 'investigating'>('listening');
  const [activeScanResult, setActiveScanResult] = useState<NfcScanResult | null>(null);
  const [nfcListening, setNfcListening] = useState(false);

  // Trigger real NFC scan with user activation
  const handleStartRealScan = useCallback(() => {
    setActiveScanResult(null);
    setNfcModalMode('listening');
    setNfcModalOpen(true);
  }, []);

  // Trigger fallback simulation
  const handleTriggerSimulation = useCallback(() => {
    const res = simulateNfcScan();
    setActiveScanResult(res);
    setNfcModalMode('investigating');
    setNfcModalOpen(true);
  }, []);

  // Background Web NFC passive listener (if permissions were already granted)
  useEffect(() => {
    if (!isWebNfcSupported()) {
      return;
    }

    let isMounted = true;
    let abortController = new AbortController();

    const startBackgroundListening = async () => {
      try {
        const ndef = new NDEFReader();
        await ndef.scan({ signal: abortController.signal });
        
        if (!isMounted) return;
        setNfcListening(true);
        console.log('[Web NFC] Background NDEFReader listener active.');

        ndef.onreading = (event: NDEFReadingEvent) => {
          console.log('[Web NFC] Card read event captured:', event);
          const result = processNdefMessage(event.message);
          setActiveScanResult(result);
          setNfcModalMode('investigating');
          setNfcModalOpen(true);
        };
      } catch (err) {
        console.info('[Web NFC] Background listener requires gesture trigger (normal for Chrome Android):', err);
        if (isMounted) setNfcListening(false);
      }
    };

    startBackgroundListening();

    return () => {
      isMounted = false;
      abortController.abort();
    };
  }, []);

  const handleNavigate = (r: RouteKey) => {
    if (r !== 'cases') setOpenCase(null);
    go(r);
  };

  const renderPage = () => {
    switch (route) {
      case 'dashboard':
        return (
          <DashboardPage
            onScanNfc={handleStartRealScan}
            onSimulateNfc={handleTriggerSimulation}
          />
        );
      case 'cases':
        return openCase ? (
          <CaseDetailPage caseRecord={openCase} />
        ) : (
          <CasesPage onOpenCase={(c) => setOpenCase(c)} />
        );
      case 'ingestion':
        return <IngestionPage />;
      case 'investigation':
        return (
          <InvestigationPage
            onScanNfc={handleStartRealScan}
            onSimulateNfc={handleTriggerSimulation}
          />
        );
      case 'network':
        return <NetworkPage />;
      case 'timeline':
        return <TimelinePage />;
      case 'geospatial':
        return <GeospatialPage />;
      case 'alerts':
        return <AlertsPage />;
      case 'search':
        return <SearchPage initialQuery={searchQuery} />;
      case 'reports':
        return <ReportsPage />;
      case 'settings':
        return <SettingsPage />;
      default:
        return (
          <DashboardPage
            onScanNfc={handleStartRealScan}
            onSimulateNfc={handleTriggerSimulation}
          />
        );
    }
  };

  if (!entered) {
    return <LandingPage onEnter={() => setEntered(true)} />;
  }

  return (
    <div className="flex min-h-screen bg-ink-950">
      <Sidebar route={route} onNavigate={handleNavigate} />
      <div className="flex-1 min-w-0 flex flex-col">
        <Topbar
          onNavigate={handleNavigate}
          onSearch={(q) => setSearchQuery(q)}
          onExit={() => setEntered(false)}
          onScanNfc={handleStartRealScan}
          onSimulateNfc={handleTriggerSimulation}
          nfcActive={nfcListening}
        />
        <main className="flex-1">
          <PageContainer>{renderPage()}</PageContainer>
        </main>
      </div>

      {/* Floating Mobile Quick NFC Scan Trigger */}
      <div className="fixed bottom-5 right-5 z-40 md:hidden">
        <button
          onClick={handleStartRealScan}
          className="flex items-center gap-2 px-4 py-3 rounded-full bg-cyan-500 hover:bg-cyan-400 text-ink-950 font-bold shadow-[0_0_20px_rgba(6,182,212,0.6)]"
        >
          <Radio className="w-5 h-5 animate-pulse" />
          <span>Scan NFC</span>
        </button>
      </div>

      {/* Global NFC Investigation Modal & Cinematic Sequence */}
      <NfcInvestigationModal
        isOpen={nfcModalOpen}
        onClose={() => setNfcModalOpen(false)}
        initialScanResult={activeScanResult}
        mode={nfcModalMode}
        onTriggerSimulation={handleTriggerSimulation}
      />
    </div>
  );
}

export default App;
