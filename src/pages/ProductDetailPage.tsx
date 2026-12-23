import { ArrowLeft, ArrowRight, Check, ImagePlus } from 'lucide-react';
import { PageIntroBanner, ScrollReveal } from '../components/MotionPrimitives';
import { ProductEmblem } from '../components/ProductEmblem';
import { PRODUCT_SUITE_DETAILS } from '../data/plainContent';
import { PRODUCT_EXTRA_SLOTS } from '../data/sitePlaceholders';
import { getProductRoute, type PageRoute } from '../utils/router';

interface ProductDetailPageProps {
  productId: string;
  onNavigate: (route: PageRoute) => void;
  onRequestProductDemo: (productName: string) => void;
}

export function ProductDetailPage({
  productId,
  onNavigate,
  onRequestProductDemo,
}: ProductDetailPageProps) {
  const product =
    PRODUCT_SUITE_DETAILS.find((item) => item.id === productId) ?? PRODUCT_SUITE_DETAILS[1];
  const slots = PRODUCT_EXTRA_SLOTS[product.id];
  const related = PRODUCT_SUITE_DETAILS.filter(
    (item) => !item.isCurrent && item.id !== product.id,
  ).slice(0, 3);

  return (
    <div>
      <PageIntroBanner
        kicker="Neluvi Product Suite"
        title={product.name}
        accentWord="overview."
        subtitle={product.plainSummary}
        plainNote={`Built for: ${product.audience}`}
      />

      <section className="relative z-10 -mt-8 rounded-t-[28px] bg-[#F6F7FB] py-12 text-[#0E1120] sm:rounded-t-[36px] sm:py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <button
            type="button"
            onClick={() => onNavigate('/products')}
            className="inline-flex min-h-[40px] cursor-pointer items-center gap-1.5 font-mono text-xs text-[#5B41D9] transition-colors hover:text-[#0E1120]"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            All 7 Neluvi Products
          </button>

          <div className="mt-6 grid gap-8 sm:mt-8 lg:grid-cols-12 lg:items-start">
            {/* Left: Ready-to-Fill Product Preview Frame */}
            <ScrollReveal className="lg:col-span-7">
              <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#0B0A12] p-5 text-white shadow-2xl shadow-[#0E1120]/15 sm:p-8">
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-4">
                  <ProductEmblem motif={product.motif} accent={product.accent} className="h-10 w-16 shrink-0" />
                  <span className="font-mono text-[10.5px] uppercase tracking-wider text-[#2DD4BF]">
                    {product.tagline}
                  </span>
                </div>

                <div className="mt-6 flex min-h-[240px] flex-col items-center justify-center rounded-xl border border-dashed border-white/20 bg-white/[0.025] p-6 text-center sm:min-h-[320px] sm:p-8">
                  <ImagePlus className="h-8 w-8 text-[#9E86FF]" />
                  <h2 className="mt-4 text-balance font-display text-xl font-semibold text-white">
                    {slots?.mediaSlotTitle ?? `${product.name} Preview Slot`}
                  </h2>
                  <p className="mt-2 max-w-md text-xs leading-relaxed text-[#CBD5E1]">
                    {slots?.mediaSlotHint ??
                      'Drop an approved 16:10 product screenshot or walkthrough video here before launch.'}
                  </p>
                  {slots?.recommendedAssetPath && (
                    <span className="mt-4 font-mono text-[10px] text-[#2DD4BF] sm:text-[10.5px]">
                      Drop file at:{' '}
                      <span className="mt-0.5 block break-words text-[#99F6E4] sm:inline">
                        {slots.recommendedAssetPath}
                      </span>
                    </span>
                  )}
                </div>
              </div>
            </ScrollReveal>

            {/* Right: Key Highlights + Editable Story & Pricing Slots */}
            <ScrollReveal delay={80} className="space-y-5 lg:col-span-5">
              <div className="rounded-2xl border border-[#0E1120]/10 bg-white p-6">
                <div className="font-mono text-[11px] uppercase tracking-wider text-[#5B41D9]">
                  What It Delivers
                </div>
                <ul className="mt-4 space-y-2.5 text-sm">
                  {product.highlights.map((item) => (
                    <li key={item} className="flex items-center gap-2.5">
                      <Check className="h-4 w-4 shrink-0 text-[#0F766E]" />
                      <span className="text-[#0E1120]">{item}</span>
                    </li>
                  ))}
                </ul>

                <button
                  type="button"
                  onClick={() => onRequestProductDemo(product.name)}
                  className="btn-tactile group mt-6 inline-flex min-h-[44px] w-full cursor-pointer items-center justify-center gap-2 rounded-md bg-[#0E1120] px-5 py-3 text-xs font-semibold text-white hover:bg-[#5B41D9]"
                >
                  <span>Request {product.name} Walkthrough</span>
                  <ArrowRight className="h-3.5 w-3.5 shrink-0 transition-transform group-hover:translate-x-1" />
                </button>
              </div>

              <div className="rounded-2xl border border-dashed border-[#0E1120]/20 bg-white p-5">
                <div className="font-mono text-[10px] uppercase tracking-wider text-[#0F766E]">
                  Case Study Slot · {slots?.caseStudyIndustry ?? 'Enterprise'}
                </div>
                <p className="mt-2 text-xs leading-relaxed text-[#475569]">
                  {slots?.caseStudyPrompt ?? 'Add an approved customer result or deployment quote here.'}
                </p>
              </div>

              <div className="rounded-2xl border border-dashed border-[#0E1120]/20 bg-white p-5">
                <div className="font-mono text-[10px] uppercase tracking-wider text-[#5B41D9]">
                  Pricing &amp; Pilot Slot
                </div>
                <div className="mt-1.5 font-display text-xl font-semibold text-[#0E1120]">
                  {slots?.pilotPriceSlot ?? 'Custom quote'}
                </div>
                <p className="mt-1 text-xs leading-relaxed text-[#64748B]">
                  {slots?.pilotScopeNote ?? 'Edit src/data/sitePlaceholders.ts to add final commercial terms.'}
                </p>
              </div>
            </ScrollReveal>
          </div>

          {/* Related Products */}
          <div className="mt-14 border-t border-[#0E1120]/10 pt-12">
            <h3 className="font-display text-2xl font-semibold text-[#0E1120]">
              Explore more from Neluvi
            </h3>
            <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-3">
              {related.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onNavigate(getProductRoute(item.id))}
                  className="group flex h-full cursor-pointer flex-col justify-between rounded-2xl border border-[#0E1120]/10 bg-white p-5 text-left transition-[transform,border-color,box-shadow] hover:-translate-y-0.5 hover:border-[#5B41D9]/45 hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5B41D9] focus-visible:ring-offset-2"
                >
                  <div>
                    <ProductEmblem motif={item.motif} accent={item.accent} surface="light" className="h-8 w-12" />
                    <div className="mt-3 font-display text-lg font-semibold text-[#0E1120] group-hover:text-[#5B41D9]">
                      {item.name}
                    </div>
                    <p className="mt-1 text-xs leading-relaxed text-[#475569]">
                      {item.tagline}
                    </p>
                  </div>
                  <span className="mt-4 inline-flex items-center gap-1.5 font-mono text-[11px] font-medium text-[#5B41D9]">
                    View details
                    <ArrowRight className="h-3 w-3 transition-transform group-hover:translate-x-1" />
                  </span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
