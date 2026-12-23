import { X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { PRODUCT_SUITE_DETAILS } from '../data/plainContent';
import { getProductRoute, type PageRoute, toRouteHash } from '../utils/router';
import { NeluviMark } from './NeluviMark';

type LegalDoc = 'privacy' | 'terms' | null;

interface FooterProps {
  onNavigate: (route: PageRoute) => void;
  lightSurfaceAbove?: boolean;
}

export function Footer({ onNavigate, lightSurfaceAbove = true }: FooterProps) {
  const [legalDoc, setLegalDoc] = useState<LegalDoc>(null);

  useEffect(() => {
    if (!legalDoc) {
      return;
    }
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setLegalDoc(null);
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [legalDoc]);

  const go = (route: PageRoute) => {
    onNavigate(route);
  };

  return (
    <footer className={lightSurfaceAbove ? 'bg-[#F6F7FB]' : 'bg-[#0B0A12]'}>
      <div
        className={`${
          lightSurfaceAbove ? 'rounded-t-[28px] sm:rounded-t-[36px]' : 'border-t border-white/10'
        } bg-[#0B0A12] text-[#94A3B8]`}
      >
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
          <div className="grid grid-cols-2 gap-x-6 gap-y-10 md:grid-cols-2 lg:grid-cols-4 lg:gap-x-10">
            {/* Brand column */}
            <div className="col-span-2 lg:col-span-1">
              <a
                href={toRouteHash('/')}
                onClick={(e) => {
                  e.preventDefault();
                  go('/');
                }}
                className="inline-flex items-center gap-2.5 text-white transition-opacity hover:opacity-85"
              >
                <NeluviMark className="h-6 w-6 shrink-0" />
                <span className="font-display text-lg font-semibold tracking-tight">Neluvi</span>
              </a>
              <p className="mt-4 max-w-xs text-sm leading-relaxed text-[#94A3B8]">
                Enterprise AI systems engineered for auditability, governance, and continuous
                production delivery across regulated industries.
              </p>
              <div className="mt-5 flex flex-wrap gap-5 font-mono text-xs">
                <a
                  href="mailto:helpdesk@neluvi.in"
                  className="inline-flex min-h-[36px] items-center text-[#CBD5E1] transition-colors hover:text-[#2DD4BF]"
                >
                  Email Desk
                </a>
                <a
                  href="https://www.linkedin.com/company/139464673/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[36px] items-center text-[#CBD5E1] transition-colors hover:text-[#9E86FF]"
                >
                  LinkedIn
                </a>
              </div>
            </div>

            {/* Products column (all 7 verbatim, internal routes only) */}
            <div>
              <h3 className="font-mono text-[11px] uppercase tracking-wider text-white">
                Products
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm">
                {PRODUCT_SUITE_DETAILS.map((product) => {
                  const targetRoute = getProductRoute(product.id);
                  return (
                    <li key={product.id}>
                      <a
                        href={toRouteHash(targetRoute)}
                        onClick={(e) => {
                          e.preventDefault();
                          go(targetRoute);
                        }}
                        className="transition-colors hover:text-white"
                      >
                        {product.name}
                      </a>
                    </li>
                  );
                })}
              </ul>
            </div>

            {/* Explore pages column */}
            <div>
              <h3 className="font-mono text-[11px] uppercase tracking-wider text-white">Explore</h3>
              <ul className="mt-4 space-y-2.5 text-sm">
                {[
                  { label: 'Home', route: '/' as PageRoute },
                  { label: 'Pipeline & Story', route: '/pipeline' as PageRoute },
                  { label: 'Try Sample Sandbox', route: '/sandbox' as PageRoute },
                  { label: '15 AI Agents', route: '/agents' as PageRoute },
                  { label: 'Security & Cloud', route: '/security' as PageRoute },
                  { label: 'Contact & Demo', route: '/demo' as PageRoute },
                ].map((item) => (
                  <li key={item.route}>
                    <a
                      href={toRouteHash(item.route)}
                      onClick={(e) => {
                        e.preventDefault();
                        go(item.route);
                      }}
                      className="transition-colors hover:text-white"
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact column */}
            <div className="col-span-2 lg:col-span-1">
              <h3 className="font-mono text-[11px] uppercase tracking-wider text-white">
                Get In Touch
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm">
                <li>
                  <a
                    href="mailto:helpdesk@neluvi.in"
                    className="transition-colors hover:text-[#2DD4BF]"
                  >
                    helpdesk@neluvi.in
                  </a>
                </li>
                <li>
                  <a
                    href="mailto:pjoshi@neluvi.in"
                    className="transition-colors hover:text-[#2DD4BF]"
                  >
                    pjoshi@neluvi.in
                  </a>
                </li>
                <li>India · Available globally</li>
                <li>Enterprise deployments</li>
              </ul>
            </div>
          </div>

          <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-6 text-xs sm:flex-row sm:items-center">
            <p className="text-[#94A3B8]">© 2026 Neluvi Technologies. All rights reserved.</p>
            <div className="flex items-center gap-5">
              <button
                type="button"
                onClick={() => setLegalDoc('privacy')}
                className="inline-flex min-h-[36px] cursor-pointer items-center text-[#CBD5E1] transition-colors hover:text-white"
              >
                Privacy Policy
              </button>
              <button
                type="button"
                onClick={() => setLegalDoc('terms')}
                className="inline-flex min-h-[36px] cursor-pointer items-center text-[#CBD5E1] transition-colors hover:text-white"
              >
                Terms of Service
              </button>
            </div>
          </div>
        </div>
      </div>

      {legalDoc && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-xs"
          onClick={() => setLegalDoc(null)}
          role="dialog"
          aria-modal="true"
          aria-labelledby="legal-modal-title"
        >
          <div
            className="animate-page-enter w-full max-w-lg rounded-2xl border border-white/12 bg-[#0E0D18] p-6 text-[#F4F5F9] sm:p-7"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 border-b border-white/10 pb-4">
              <h3 id="legal-modal-title" className="font-display text-xl font-semibold text-white">
                {legalDoc === 'privacy' ? 'Privacy Policy' : 'Terms of Service'}
              </h3>
              <button
                type="button"
                onClick={() => setLegalDoc(null)}
                aria-label="Close legal dialog"
                className="inline-flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-md border border-white/12 text-[#CBD5E1] hover:bg-white/10"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-[#94A3B8]">
              {legalDoc === 'privacy'
                ? 'Neluvi Technologies handles enterprise contact submissions strictly for sandbox provisioning and technical consultation. BRD artifacts uploaded during private evaluations remain isolated within dedicated customer sandboxes and are never used to train external models.'
                : 'Enterprise deployments of Neluvi SDLC Studio are governed by customer-specific service agreements covering compliance profiles, GitHub promotion controls, data residency, and support SLAs. Contact helpdesk@neluvi.in for full enterprise documentation.'}
            </p>
            <div className="mt-6 flex justify-end">
              <button
                type="button"
                onClick={() => setLegalDoc(null)}
                className="btn-tactile cursor-pointer rounded-md bg-white px-4 py-2 text-xs font-semibold text-[#0B0A12] hover:bg-[#E2E8F0]"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </footer>
  );
}
