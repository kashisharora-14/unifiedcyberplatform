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

function App() {
  const [entered, setEntered] = useState(false);
  const [route, go] = useRoute();
  const [openCase, setOpenCase] = useState<CaseRecord | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  
  // NFC state
  const [nfcModalOpen, setNfcModalOpen] = useState(false);
  const [activeScanResult, setActiveScanResult] = useState<NfcScanResult | null>(null);
  const [nfcListening, setNfcListening] = useState(false);

  const handleTriggerNfc = useCallback(() => {
    const res = simulateNfcScan();
    setActiveScanResult(res);
    setNfcModalOpen(true);
  }, []);

  // Web NFC Auto-Listener Hook (Active across entire application when supported)
  useEffect(() => {
    if (!isWebNfcSupported()) {
      return;
    }

    let isMounted = true;
    let abortController = new AbortController();

    const startListening = async () => {
      try {
        const ndef = new NDEFReader();
        await ndef.scan({ signal: abortController.signal });
        
        if (!isMounted) return;
        setNfcListening(true);
        console.log('[Web NFC] NDEFReader listening active.');

        ndef.onreading = (event: NDEFReadingEvent) => {
          console.log('[Web NFC] Card reading detected! Serial:', event.serialNumber);
          const result = processNdefMessage(event.message);
          setActiveScanResult(result);
          setNfcModalOpen(true);
        };

        ndef.onreadingerror = () => {
          console.warn('[Web NFC] Reading error occurred.');
          setActiveScanResult({
            success: false,
            error: 'NFC card detected, but read error occurred. Hold card close and steady.',
          });
          setNfcModalOpen(true);
        };
      } catch (err) {
        console.info('[Web NFC] NFC scan notice:', err);
        if (isMounted) setNfcListening(false);
      }
    };

    startListening();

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
        return <DashboardPage onTriggerNfc={handleTriggerNfc} />;
      case 'cases':
        return openCase ? (
          <CaseDetailPage caseRecord={openCase} />
        ) : (
          <CasesPage onOpenCase={(c) => setOpenCase(c)} />
        );
      case 'ingestion':
        return <IngestionPage />;
      case 'investigation':
        return <InvestigationPage onTriggerNfc={handleTriggerNfc} />;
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
        return <DashboardPage onTriggerNfc={handleTriggerNfc} />;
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
          onTriggerNfc={handleTriggerNfc}
          nfcActive={nfcListening}
        />
        <main className="flex-1">
          <PageContainer>{renderPage()}</PageContainer>
        </main>
      </div>

      {/* Global NFC Investigation Modal & Cinematic Sequence */}
      <NfcInvestigationModal
        isOpen={nfcModalOpen}
        onClose={() => setNfcModalOpen(false)}
        initialScanResult={activeScanResult}
        onTriggerSimulation={handleTriggerNfc}
      />
    </div>
  );
}

export default App;
