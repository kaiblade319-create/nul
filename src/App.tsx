import { useCallback, useEffect, useState } from 'react';
import { Footer } from './components/Footer';
import { Navbar } from './components/Navbar';
import type {
  CloudTargetId,
  ComplianceId,
  DeliveryScopeId,
  GateModeId,
} from './data/sdlcData';
import { SITE_LAUNCH_CONFIG } from './data/sitePlaceholders';
import { AgentsPage } from './pages/AgentsPage';
import { DemoPage } from './pages/DemoPage';
import { HomePage } from './pages/HomePage';
import { PipelinePage } from './pages/PipelinePage';
import { ProductDetailPage } from './pages/ProductDetailPage';
import { ProductsPage } from './pages/ProductsPage';
import { SandboxPage } from './pages/SandboxPage';
import { SecurityPage } from './pages/SecurityPage';
import { trackPageView } from './utils/analytics';
import { getRouteMeta, type PageRoute, parseHashRoute, toRouteHash } from './utils/router';

interface DemoPrefillState {
  productName?: string;
  notes?: string;
}

function setMetaTag(selector: string, attr: 'name' | 'property', key: string, content: string): void {
  let el = document.querySelector<HTMLMetaElement>(selector);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function setCanonicalLink(href: string): void {
  let el = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (!el) {
    el = document.createElement('link');
    el.setAttribute('rel', 'canonical');
    document.head.appendChild(el);
  }
  el.setAttribute('href', href);
}

export default function App() {
  const [route, setRoute] = useState<PageRoute>(() => parseHashRoute(window.location.hash));
  const [scopeId, setScopeId] = useState<DeliveryScopeId>('enterprise_app');
  const [gateModeId, setGateModeId] = useState<GateModeId>('full_hitl');
  const [complianceId, setComplianceId] = useState<ComplianceId>('bfsi');
  const [cloudTargetId, setCloudTargetId] = useState<CloudTargetId>('aks');
  const [demoPrefill, setDemoPrefill] = useState<DemoPrefillState>({});

  useEffect(() => {
    const onHashChange = () => {
      setRoute(parseHashRoute(window.location.hash));
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  useEffect(() => {
    const meta = getRouteMeta(route);
    document.title = meta.title;
    setMetaTag('meta[name="description"]', 'name', 'description', meta.description);
    setMetaTag('meta[property="og:title"]', 'property', 'og:title', meta.title);
    setMetaTag('meta[property="og:description"]', 'property', 'og:description', meta.description);
    setMetaTag('meta[name="twitter:title"]', 'name', 'twitter:title', meta.title);
    setMetaTag('meta[name="twitter:description"]', 'name', 'twitter:description', meta.description);

    const configuredSiteUrl =
      import.meta.env.VITE_SITE_URL?.trim() || SITE_LAUNCH_CONFIG.canonicalDomainSlot;
    const base = configuredSiteUrl.replace(/\/+$/, '');
    const hashPath = route === '/' ? '/' : `/${toRouteHash(route)}`;
    setCanonicalLink(`${base}${hashPath}`);

    trackPageView(route, meta.title);
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [route]);

  const commitRoute = useCallback((nextRoute: PageRoute, preservePrefill: boolean) => {
    if (nextRoute === '/demo' && !preservePrefill) {
      setDemoPrefill({});
    }
    const targetHash = toRouteHash(nextRoute);
    if (window.location.hash !== targetHash) {
      window.location.hash = targetHash;
    }
    setRoute(nextRoute);
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  const navigate = useCallback(
    (nextRoute: PageRoute) => {
      commitRoute(nextRoute, false);
    },
    [commitRoute],
  );

  const handleApplyComplianceDemo = useCallback(
    (recommendedGateMode: GateModeId) => {
      setGateModeId(recommendedGateMode);
      setDemoPrefill({ productName: 'Neluvi SDLC Studio' });
      commitRoute('/demo', true);
    },
    [commitRoute],
  );

  const handleSendSandboxToDemo = useCallback(
    (payload: {
      complianceId: ComplianceId;
      gateModeId: GateModeId;
      notes: string;
      productName: string;
    }) => {
      setComplianceId(payload.complianceId);
      setGateModeId(payload.gateModeId);
      setDemoPrefill({ productName: payload.productName, notes: payload.notes });
      commitRoute('/demo', true);
    },
    [commitRoute],
  );

  const handleRequestProductDemo = useCallback(
    (productName: string) => {
      setDemoPrefill({
        productName,
        notes: `Interested in a walkthrough of ${productName}.`,
      });
      commitRoute('/demo', true);
    },
    [commitRoute],
  );

  const handleSelectPlan = useCallback(
    (planName: string) => {
      setDemoPrefill({
        productName: 'Neluvi SDLC Studio',
        notes: `Selected plan interest: ${planName}.`,
      });
      commitRoute('/demo', true);
    },
    [commitRoute],
  );

  const isProductDetailRoute = route.startsWith('/products/');
  const activeProductId = isProductDetailRoute ? route.slice('/products/'.length) : '';

  return (
    <div className="flex min-h-screen flex-col bg-[#0B0A12] text-[#F4F5F9]">
      <Navbar currentRoute={route} onNavigate={navigate} />

      <main key={route} className="animate-page-enter flex-1 overflow-x-clip">
        {route === '/' && (
          <HomePage
            scopeId={scopeId}
            onScopeChange={setScopeId}
            complianceId={complianceId}
            gateModeId={gateModeId}
            onNavigate={navigate}
            onSelectPlan={handleSelectPlan}
          />
        )}

        {route === '/pipeline' && (
          <PipelinePage
            gateModeId={gateModeId}
            onGateModeChange={setGateModeId}
            complianceId={complianceId}
            onNavigate={navigate}
          />
        )}

        {route === '/sandbox' && (
          <SandboxPage onSendToDemo={handleSendSandboxToDemo} onNavigate={navigate} />
        )}

        {route === '/agents' && <AgentsPage onNavigate={navigate} />}

        {route === '/security' && (
          <SecurityPage
            complianceId={complianceId}
            onComplianceChange={setComplianceId}
            cloudTargetId={cloudTargetId}
            onCloudTargetChange={setCloudTargetId}
            gateModeId={gateModeId}
            onGateModeChange={setGateModeId}
            onApplyAndRequestDemo={handleApplyComplianceDemo}
            onNavigate={navigate}
          />
        )}

        {route === '/products' && <ProductsPage onNavigate={navigate} />}

        {isProductDetailRoute && (
          <ProductDetailPage
            productId={activeProductId}
            onNavigate={navigate}
            onRequestProductDemo={handleRequestProductDemo}
          />
        )}

        {route === '/demo' && (
          <DemoPage
            complianceId={complianceId}
            onComplianceChange={setComplianceId}
            gateModeId={gateModeId}
            onGateModeChange={setGateModeId}
            cloudTargetId={cloudTargetId}
            onCloudTargetChange={setCloudTargetId}
            initialProduct={demoPrefill.productName}
            initialNotes={demoPrefill.notes}
          />
        )}
      </main>

      <Footer onNavigate={navigate} lightSurfaceAbove />
    </div>
  );
}
