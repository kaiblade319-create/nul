import { ArrowRight, Check } from 'lucide-react';
import { PageIntroBanner, ScrollReveal, SpotlightCard } from '../components/MotionPrimitives';
import { ProductEmblem } from '../components/ProductEmblem';
import { PRODUCT_SUITE_DETAILS } from '../data/plainContent';
import { getProductRoute, type PageRoute } from '../utils/router';

interface ProductsPageProps {
  onNavigate: (route: PageRoute) => void;
}

export function ProductsPage({ onNavigate }: ProductsPageProps) {
  return (
    <div>
      <PageIntroBanner
        kicker="Neluvi Product Suite"
        title="Seven AI systems built for"
        accentWord="reliable teams."
        subtitle="Explore every product in the Neluvi ecosystem—each with its own dedicated overview, media frame, and pilot details."
        plainNote="Every product shares the same core promise: clear results, strong guardrails, and full human visibility."
      />

      <section className="relative z-10 -mt-8 rounded-t-[28px] bg-[#F6F7FB] py-14 text-[#0E1120] sm:rounded-t-[36px] sm:py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {PRODUCT_SUITE_DETAILS.map((product, idx) => {
              const targetRoute: PageRoute = product.isCurrent
                ? '/pipeline'
                : getProductRoute(product.id);
              return (
                <ScrollReveal
                  key={product.id}
                  delay={idx * 65}
                  className={product.isCurrent ? 'h-full md:col-span-2 lg:col-span-3' : 'h-full'}
                >
                  <SpotlightCard
                    tone={product.isCurrent ? 'dark' : 'light'}
                    onClick={() => onNavigate(targetRoute)}
                    className={`flex h-full cursor-pointer flex-col justify-between rounded-2xl border p-5 sm:p-7 ${
                      product.isCurrent
                        ? 'border-[#7C5CFF]/40 bg-[#0B0A12] text-white shadow-2xl shadow-[#0E1120]/14'
                        : 'border-[#0E1120]/10 bg-white text-[#0E1120] hover:-translate-y-1 hover:border-[#5B41D9]/45 hover:shadow-xl hover:shadow-[#0E1120]/8'
                    }`}
                  >
                    <div className={product.isCurrent ? 'lg:grid lg:grid-cols-12 lg:items-start lg:gap-10' : ''}>
                      <div className={product.isCurrent ? 'lg:col-span-7' : ''}>
                        <div className="flex items-start justify-between gap-4">
                          <ProductEmblem
                            motif={product.motif}
                            accent={product.accent}
                            surface={product.isCurrent ? 'dark' : 'light'}
                          />
                          <span
                            className={`font-mono text-[10px] uppercase tracking-wider tabular-nums ${
                              product.isCurrent ? 'text-[#2DD4BF]' : 'text-[#5B41D9]'
                            }`}
                          >
                            {product.isCurrent ? 'Featured Platform' : `0${idx + 1} · Product`}
                          </span>
                        </div>

                        <h2
                          className={`mt-5 font-display text-2xl font-semibold ${
                            product.isCurrent ? 'text-white lg:text-3xl' : 'text-[#0E1120]'
                          }`}
                        >
                          {product.name}
                        </h2>
                        <div
                          className={`mt-1 font-mono text-[11px] ${
                            product.isCurrent ? 'text-[#9E86FF]' : 'text-[#0F766E]'
                          }`}
                        >
                          {product.tagline}
                        </div>
                        <p
                          className={`mt-3 max-w-2xl text-sm leading-relaxed ${
                            product.isCurrent ? 'text-[#CBD5E1]' : 'text-[#475569]'
                          }`}
                        >
                          {product.plainSummary}
                        </p>
                      </div>

                      <ul
                        className={`mt-5 space-y-2 text-xs ${
                          product.isCurrent
                            ? 'border-t border-white/10 pt-5 lg:col-span-5 lg:mt-0 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-1'
                            : ''
                        }`}
                      >
                        {product.highlights.map((item) => (
                          <li key={item} className="flex items-center gap-2">
                            <Check
                              className={`h-3.5 w-3.5 shrink-0 ${
                                product.isCurrent ? 'text-[#2DD4BF]' : 'text-[#5B41D9]'
                              }`}
                            />
                            <span className={product.isCurrent ? 'text-[#E2E8F0]' : 'text-[#334155]'}>
                              {item}
                            </span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div
                      className={`mt-6 flex gap-2 border-t pt-4 ${
                        product.isCurrent
                          ? 'flex-wrap items-center justify-between border-white/12'
                          : 'flex-col items-start border-[#0E1120]/10'
                      }`}
                    >
                      <span
                        className={`font-mono text-[10.5px] ${
                          product.isCurrent ? 'text-[#94A3B8]' : 'text-[#64748B]'
                        }`}
                      >
                        {product.audience}
                      </span>
                      <div className="flex flex-wrap items-center gap-4">
                        {product.isCurrent && (
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              onNavigate('/sandbox');
                            }}
                            className="btn-tactile inline-flex min-h-[40px] shrink-0 cursor-pointer items-center gap-1 whitespace-nowrap font-mono text-xs font-medium text-[#9E86FF] hover:text-white"
                          >
                            Try Sandbox
                          </button>
                        )}
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            onNavigate(targetRoute);
                          }}
                          className={`btn-tactile group inline-flex min-h-[40px] shrink-0 cursor-pointer items-center gap-1.5 whitespace-nowrap font-mono text-xs font-semibold ${
                            product.isCurrent
                              ? 'text-[#2DD4BF] hover:text-white'
                              : 'text-[#5B41D9] hover:text-[#0E1120]'
                          }`}
                        >
                          <span>{product.isCurrent ? 'Tour Studio' : 'View Product Page'}</span>
                          <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                        </button>
                      </div>
                    </div>
                  </SpotlightCard>
                </ScrollReveal>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
