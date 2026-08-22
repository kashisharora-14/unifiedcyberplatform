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
import { InvestigatorPinAuthModal } from '@/components/InvestigatorPinAuthModal';
import { CaseAssistantDrawer } from '@/components/CaseAssistantDrawer';
import {
  DEMO_INVESTIGATORS,
  DEMO_CASES,
  type DemoInvestigator,
  type DemoCaseData,
} from '@/data/investigatorAuthData';
import {
  isWebNfcSupported,
  processNdefMessage,
  simulateNfcScan,
  type NfcScanResult,
} from '@/services/nfcService';
import { Radio, KeyRound, Bot } from 'lucide-react';

function App() {
  const [entered, setEntered] = useState(false);
  const [route, go] = useRoute();
  const [openCase, setOpenCase] = useState<CaseRecord | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  
  // Criminal Evidence NFC state (Metro Card MT-492817)
  const [nfcModalOpen, setNfcModalOpen] = useState(false);
  const [nfcModalMode, setNfcModalMode] = useState<'listening' | 'investigating'>('listening');
  const [activeScanResult, setActiveScanResult] = useState<NfcScanResult | null>(null);
  const [nfcListening, setNfcListening] = useState(false);

  // Investigator Quick Access NFC Authentication State (2FA Token + PIN)
  const [investigatorAuthModalOpen, setInvestigatorAuthModalOpen] = useState(false);
  const [investigatorToken, setInvestigatorToken] = useState('DEMO-X7K29');
  const [investigatorCaseId, setInvestigatorCaseId] = useState('CASE-2841');
  const [currentInvestigator, setCurrentInvestigator] = useState<DemoInvestigator | null>(null);
  const [restoredCase, setRestoredCase] = useState<DemoCaseData | null>(null);
  const [assistantDrawerOpen, setAssistantDrawerOpen] = useState(false);

  // Detect NFC NDEF URL on page load (e.g. /nfc?t=DEMO-X7K29&c=CASE-2841)
  useEffect(() => {
    const searchParams = new URLSearchParams(window.location.search);
    let token = searchParams.get('t');
    let caseId = searchParams.get('c');

    // Also check hash-based queries (#nfc?t=... or #investigation?t=...)
    if (!token && window.location.hash.includes('?')) {
      const hashQuery = window.location.hash.split('?')[1];
      const hashParams = new URLSearchParams(hashQuery);
      token = hashParams.get('t');
      caseId = hashParams.get('c');
    }

    const isNfcPath = window.location.pathname.toLowerCase().includes('/nfc');

    if (token || isNfcPath) {
      const resolvedToken = token || 'DEMO-X7K29';
      const resolvedCaseId = caseId || 'CASE-2841';
      setInvestigatorToken(resolvedToken);
      setInvestigatorCaseId(resolvedCaseId);
      setInvestigatorAuthModalOpen(true);
      setEntered(true);
    }
  }, []);

  // Trigger real Evidence NFC scan with user activation
  const handleStartRealEvidenceScan = useCallback(() => {
    setActiveScanResult(null);
    setNfcModalMode('listening');
    setNfcModalOpen(true);
  }, []);

  // Trigger Evidence NFC fallback simulation
  const handleTriggerEvidenceSimulation = useCallback(() => {
    const res = simulateNfcScan();
    setActiveScanResult(res);
    setNfcModalMode('investigating');
    setNfcModalOpen(true);
  }, []);

  // Trigger Investigator NFC quick access simulation (Officer Arjun)
  const handleSimulateInvestigatorNfc = useCallback(() => {
    setInvestigatorToken('DEMO-X7K29');
    setInvestigatorCaseId('CASE-2841');
    setInvestigatorAuthModalOpen(true);
    setEntered(true);
  }, []);

  // Handle successful investigator 2FA authentication
  const handleInvestigatorAuthSuccess = useCallback(
    (investigator: DemoInvestigator, caseData?: DemoCaseData) => {
      setCurrentInvestigator(investigator);
      setRestoredCase(caseData || DEMO_CASES['CASE-2841']);
      setInvestigatorAuthModalOpen(false);
      setEntered(true);
      
      // Navigate to investigation page
      go('investigation');

      // Automatically open Case Assistant drawer with restored context
      setTimeout(() => {
        setAssistantDrawerOpen(true);
      }, 400);
    },
    [go]
  );

  // Background Web NFC passive listener for evidence cards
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
        console.info('[Web NFC] Background listener notice:', err);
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
    setMobileNavOpen(false);
    go(r);
  };

  const handleLogout = () => {
    setCurrentInvestigator(null);
    setRestoredCase(null);
    setAssistantDrawerOpen(false);
    setEntered(false);
  };

  const renderPage = () => {
    switch (route) {
      case 'dashboard':
        return (
          <DashboardPage
            onScanNfc={handleStartRealEvidenceScan}
            onSimulateNfc={handleTriggerEvidenceSimulation}
            onSimulateInvestigatorNfc={handleSimulateInvestigatorNfc}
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
            onScanNfc={handleStartRealEvidenceScan}
            onSimulateNfc={handleTriggerEvidenceSimulation}
            restoredCase={restoredCase}
            currentInvestigator={currentInvestigator}
            onOpenAssistant={() => setAssistantDrawerOpen(true)}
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
            onScanNfc={handleStartRealEvidenceScan}
            onSimulateNfc={handleTriggerEvidenceSimulation}
            onSimulateInvestigatorNfc={handleSimulateInvestigatorNfc}
          />
        );
    }
  };

  if (!entered) {
    return (
      <>
        <LandingPage
          onEnter={() => setEntered(true)}
          onSimulateInvestigatorNfc={handleSimulateInvestigatorNfc}
        />
        
        {/* Investigator PIN Auth Modal reachable directly from landing page */}
        <InvestigatorPinAuthModal
          isOpen={investigatorAuthModalOpen}
          token={investigatorToken}
          caseId={investigatorCaseId}
          onSuccess={handleInvestigatorAuthSuccess}
          onCancel={() => setInvestigatorAuthModalOpen(false)}
        />
      </>
    );
  }

  return (
    <div className="flex min-h-screen bg-ink-950">
      <Sidebar route={route} onNavigate={handleNavigate} mobileOpen={mobileNavOpen} onClose={() => setMobileNavOpen(false)} />
      <div className="flex-1 min-w-0 flex flex-col">
        <Topbar
          onNavigate={handleNavigate}
          onSearch={(q) => setSearchQuery(q)}
          onExit={handleLogout}
          onScanNfc={handleStartRealEvidenceScan}
          onSimulateNfc={handleTriggerEvidenceSimulation}
          onSimulateInvestigatorNfc={handleSimulateInvestigatorNfc}
          onOpenAssistant={() => setAssistantDrawerOpen(true)}
          currentInvestigator={currentInvestigator}
          restoredCase={restoredCase}
          nfcActive={nfcListening}
          onMenu={() => setMobileNavOpen(true)}
        />
        <main className="flex-1">
          <PageContainer>{renderPage()}</PageContainer>
        </main>
      </div>

      {/* Floating Mobile Quick Actions */}
      <div className="fixed bottom-5 right-5 z-40 flex flex-col gap-2 md:hidden">
        <button
          onClick={handleSimulateInvestigatorNfc}
          className="flex items-center gap-2 px-4 py-2.5 rounded-full bg-gradient-to-r from-amber-500 to-amber-600 text-ink-950 font-bold text-xs font-mono shadow-[0_0_15px_rgba(245,158,11,0.5)]"
        >
          <KeyRound className="w-4 h-4" />
          <span>Investigator NFC</span>
        </button>

        <button
          onClick={handleStartRealEvidenceScan}
          className="flex items-center gap-2 px-4 py-2.5 rounded-full bg-cyan-500 hover:bg-cyan-400 text-ink-950 font-bold text-xs shadow-[0_0_15px_rgba(6,182,212,0.5)]"
        >
          <Radio className="w-4 h-4 animate-pulse" />
          <span>Scan Evidence</span>
        </button>
      </div>

      {/* Investigator PIN 2FA Authentication Modal */}
      <InvestigatorPinAuthModal
        isOpen={investigatorAuthModalOpen}
        token={investigatorToken}
        caseId={investigatorCaseId}
        onSuccess={handleInvestigatorAuthSuccess}
        onCancel={() => setInvestigatorAuthModalOpen(false)}
      />

      {/* Global Case Assistant AI Drawer */}
      <CaseAssistantDrawer
        isOpen={assistantDrawerOpen}
        onClose={() => setAssistantDrawerOpen(false)}
        caseData={restoredCase || DEMO_CASES['CASE-2841']}
        investigator={currentInvestigator || DEMO_INVESTIGATORS['DEMO-X7K29']}
      />

      {/* Global Crime Scene NFC Evidence Investigation Modal & Cinematic Sequence */}
      <NfcInvestigationModal
        isOpen={nfcModalOpen}
        onClose={() => setNfcModalOpen(false)}
        initialScanResult={activeScanResult}
        mode={nfcModalMode}
        onTriggerSimulation={handleTriggerEvidenceSimulation}
      />
    </div>
  );
}

export default App;
