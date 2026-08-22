import { useState } from 'react';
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

function App() {
  const [entered, setEntered] = useState(false);
  const [route, go] = useRoute();
  const [openCase, setOpenCase] = useState<CaseRecord | null>(null);
  const [searchQuery, setSearchQuery] = useState('');

  const handleNavigate = (r: RouteKey) => {
    if (r !== 'cases') setOpenCase(null);
    go(r);
  };

  const renderPage = () => {
    switch (route) {
      case 'dashboard':
        return <DashboardPage />;
      case 'cases':
        return openCase ? (
          <CaseDetailPage caseRecord={openCase} />
        ) : (
          <CasesPage onOpenCase={(c) => setOpenCase(c)} />
        );
      case 'ingestion':
        return <IngestionPage />;
      case 'investigation':
        return <InvestigationPage />;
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
        return <DashboardPage />;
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
        />
        <main className="flex-1">
          <PageContainer>{renderPage()}</PageContainer>
        </main>
      </div>
    </div>
  );
}

export default App;
