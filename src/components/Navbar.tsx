import { ChevronDown, Menu, X } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { PRODUCT_SUITE_DETAILS } from '../data/plainContent';
import { getProductRoute, type PageRoute, toRouteHash } from '../utils/router';
import { ScrollProgressRail } from './MotionPrimitives';
import { NeluviMark } from './NeluviMark';

interface NavbarProps {
  currentRoute: PageRoute;
  onNavigate: (route: PageRoute) => void;
}

const NAV_LINKS: { route: PageRoute; label: string }[] = [
  { route: '/', label: 'Home' },
  { route: '/pipeline', label: 'Pipeline' },
  { route: '/agents', label: 'Agents' },
  { route: '/security', label: 'Security' },
  { route: '/demo', label: 'Contact' },
];

export function Navbar({ currentRoute, onNavigate }: NavbarProps) {
  const [productsOpen, setProductsOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement | null>(null);
  const isProductsActive =
    currentRoute === '/products' || currentRoute.startsWith('/products/');

  useEffect(() => {
    setProductsOpen(false);
    setMobileOpen(false);
  }, [currentRoute]);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setProductsOpen(false);
      }
    };
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setProductsOpen(false);
        setMobileOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  const go = (route: PageRoute) => {
    setProductsOpen(false);
    setMobileOpen(false);
    onNavigate(route);
  };

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-white/8 bg-[#0B0A12]/85 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-2 px-4 sm:gap-4 sm:px-6 lg:px-8">
          {/* Zone 1: Brand mark & wordmark */}
          <a
            href={toRouteHash('/')}
            onClick={(e) => {
              e.preventDefault();
              go('/');
            }}
            className="btn-tactile flex shrink-0 items-center gap-2 whitespace-nowrap text-[#F4F5F9] hover:opacity-90 sm:gap-2.5"
          >
            <NeluviMark className="h-6 w-6 shrink-0" />
            <span className="font-display text-[17px] font-semibold tracking-tight">Neluvi</span>
          </a>

          {/* Zone 2: Minimalist centered navigation rail */}
          <nav
            aria-label="Primary navigation"
            className="hidden items-center rounded-lg border border-white/10 bg-white/[0.03] md:flex md:gap-3.5 md:px-3.5 md:py-2 lg:gap-5 lg:px-5"
          >
            {NAV_LINKS.slice(0, 1).map((item) => {
              const active = currentRoute === item.route;
              return (
                <a
                  key={item.route}
                  href={toRouteHash(item.route)}
                  data-active={active}
                  aria-current={active ? 'page' : undefined}
                  onClick={(e) => {
                    e.preventDefault();
                    go(item.route);
                  }}
                  className={`link-underline shrink-0 whitespace-nowrap font-mono text-[11px] uppercase tracking-[0.1em] transition-colors ${
                    active ? 'text-white' : 'text-[#CBD5E1] hover:text-white'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}

            <div ref={dropdownRef} className="relative">
              <button
                type="button"
                onClick={() => setProductsOpen((prev) => !prev)}
                aria-expanded={productsOpen}
                aria-haspopup="menu"
                data-active={isProductsActive}
                className={`link-underline inline-flex shrink-0 cursor-pointer items-center gap-1 whitespace-nowrap font-mono text-[11px] uppercase tracking-[0.1em] transition-colors ${
                  isProductsActive ? 'text-white' : 'text-[#CBD5E1] hover:text-white'
                }`}
              >
                Products
                <ChevronDown
                  className={`h-3 w-3 transition-transform duration-200 ${
                    productsOpen ? 'rotate-180 text-[#9E86FF]' : ''
                  }`}
                />
              </button>

              {productsOpen && (
                <div
                  role="menu"
                  className="animate-page-enter absolute left-0 top-full mt-4 w-64 rounded-xl border border-white/12 bg-[#11101C] p-1.5 shadow-2xl shadow-black/60"
                >
                  <button
                    type="button"
                    role="menuitem"
                    onClick={() => go('/products')}
                    className="mb-1 flex w-full cursor-pointer items-center justify-between rounded-lg border border-white/8 bg-white/[0.03] px-3 py-2 text-left font-mono text-[10px] uppercase tracking-wider text-[#2DD4BF] transition-colors hover:bg-white/[0.08]"
                  >
                    <span>Explore All 7 Products</span>
                    <span>→</span>
                  </button>
                  {PRODUCT_SUITE_DETAILS.map((product) => {
                    const targetRoute = getProductRoute(product.id);
                    const isActiveItem = currentRoute === targetRoute;
                    return (
                      <button
                        key={product.id}
                        type="button"
                        role="menuitem"
                        onClick={() => go(targetRoute)}
                        className={`flex w-full cursor-pointer items-center justify-between rounded-lg px-3 py-2 text-left text-sm transition-colors ${
                          isActiveItem
                            ? 'bg-[#7C5CFF]/22 font-medium text-white'
                            : 'text-[#CBD5E1] hover:bg-white/6 hover:text-white'
                        }`}
                      >
                        <span className="truncate">{product.name}</span>
                        {product.isCurrent && (
                          <span className="ml-2 shrink-0 font-mono text-[10px] uppercase tracking-wider text-[#2DD4BF]">
                            Flagship
                          </span>
                        )}
                      </button>
                    );
                  })}
                </div>
              )}
            </div>

            {NAV_LINKS.slice(1).map((item) => {
              const active = currentRoute === item.route;
              return (
                <a
                  key={item.route}
                  href={toRouteHash(item.route)}
                  data-active={active}
                  aria-current={active ? 'page' : undefined}
                  onClick={(e) => {
                    e.preventDefault();
                    go(item.route);
                  }}
                  className={`link-underline shrink-0 whitespace-nowrap font-mono text-[11px] uppercase tracking-[0.1em] transition-colors ${
                    active ? 'text-white' : 'text-[#CBD5E1] hover:text-white'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>

          {/* Zone 3: High-contrast white CTA + mobile toggle */}
          <div className="flex shrink-0 items-center gap-2 sm:gap-3">
            <button
              type="button"
              onClick={() => go('/demo')}
              className="btn-tactile inline-flex min-h-[40px] shrink-0 cursor-pointer items-center whitespace-nowrap rounded-md bg-white px-3.5 py-2 text-xs font-semibold text-[#0B0A12] hover:bg-[#E2E8F0] hover:shadow-lg hover:shadow-[#7C5CFF]/20 lg:px-4"
            >
              <span className="sm:hidden">Demo</span>
              <span className="hidden sm:inline">Request Demo</span>
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
              className="btn-tactile inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-md border border-white/15 bg-white/[0.03] text-[#E2E8F0] hover:bg-white/10 md:hidden"
            >
              {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileOpen && (
          <div className="animate-page-enter border-t border-white/10 bg-[#0B0A12]/98 px-4 pb-6 pt-3 backdrop-blur-xl md:hidden">
            <nav aria-label="Mobile navigation" className="divide-y divide-white/[0.06]">
              {[
                ...NAV_LINKS,
                { route: '/sandbox' as PageRoute, label: 'Sample Sandbox' },
                { route: '/products' as PageRoute, label: 'All Products' },
              ].map((item, idx) => {
                  const active = currentRoute === item.route;
                  return (
                    <a
                      key={item.route}
                      href={toRouteHash(item.route)}
                      aria-current={active ? 'page' : undefined}
                      onClick={(e) => {
                        e.preventDefault();
                        go(item.route);
                      }}
                      className={`flex items-center justify-between py-3.5 text-sm transition-colors ${
                        active ? 'font-medium text-white' : 'text-[#CBD5E1] hover:text-white'
                      }`}
                    >
                      <span className="flex items-center gap-3">
                        <span
                          className={`font-mono text-[10px] ${
                            active ? 'text-[#2DD4BF]' : 'text-[#64748B]'
                          }`}
                        >
                          0{idx + 1}
                        </span>
                        <span>{item.label}</span>
                      </span>
                      <span className={active ? 'text-[#2DD4BF]' : 'text-white/25'}>→</span>
                    </a>
                  );
                },
              )}
            </nav>

            <button
              type="button"
              onClick={() => go('/demo')}
              className="btn-tactile mt-5 w-full cursor-pointer rounded-md bg-white px-4 py-3 text-sm font-semibold text-[#0B0A12] hover:bg-[#E2E8F0]"
            >
              Request Live Demo
            </button>
          </div>
        )}
      </header>
      <ScrollProgressRail />
    </>
  );
}
