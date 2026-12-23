import { ArrowRight, Check } from 'lucide-react';
import {
  CASE_STUDY_SLOTS,
  CUSTOMER_LOGO_SLOTS,
  PILOT_PLAN_SLOTS,
} from '../data/sitePlaceholders';
import type { PageRoute } from '../utils/router';
import { ScrollReveal, SpotlightCard } from './MotionPrimitives';

interface ProofAndPilotsSectionProps {
  onNavigate: (route: PageRoute) => void;
  onSelectPlan?: (planName: string) => void;
}

/**
 * Ready-to-fill customer proof, case-study story frames, and pilot/pricing slots.
 * All copy lives centrally in src/data/sitePlaceholders.ts for instant replacement before launch.
 */
export function ProofAndPilotsSection({ onNavigate, onSelectPlan }: ProofAndPilotsSectionProps) {
  return (
    <section className="border-t border-[#0E1120]/10 bg-[#F6F7FB] py-14 text-[#0E1120] sm:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Customer / Partner Logo Slots */}
        <ScrollReveal>
          <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#5B41D9]">
                • Customer Proof
              </div>
              <h2 className="mt-2 font-display text-3xl font-medium tracking-tight text-[#0E1120] sm:text-4xl">
                Trusted stories &amp;{' '}
                <span className="font-editorial-italic font-normal text-[#0F766E]">
                  partner logos
                </span>
              </h2>
            </div>
            <span className="font-mono text-[10.5px] uppercase tracking-wider text-[#64748B]">
              Ready to fill · Add approved names
            </span>
          </div>

          <div className="mt-7 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
            {CUSTOMER_LOGO_SLOTS.map((slot) => (
              <div
                key={slot.id}
                className="flex min-h-[72px] flex-col items-center justify-center rounded-xl border border-dashed border-[#0E1120]/20 bg-white/70 px-3 py-4 text-center"
              >
                <span className="font-display text-xs font-semibold text-[#334155]">
                  {slot.label}
                </span>
                <span className="mt-0.5 font-mono text-[10px] text-[#64748B]">{slot.sector}</span>
              </div>
            ))}
          </div>
        </ScrollReveal>

        {/* Case Study Slots */}
        <div className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-3">
          {CASE_STUDY_SLOTS.map((study, idx) => (
            <ScrollReveal key={study.id} delay={idx * 70} className="h-full">
              <div className="flex h-full flex-col justify-between rounded-2xl border border-dashed border-[#0E1120]/20 bg-white p-5 sm:p-6">
                <div>
                  <div className="flex items-center justify-between gap-2 font-mono text-[10px] uppercase tracking-wider">
                    <span className="text-[#0F766E]">{study.industry}</span>
                    <span className="text-[#64748B]">{study.metricSlotValue}</span>
                  </div>
                  <h3 className="mt-3 font-display text-lg font-semibold text-[#0E1120]">
                    {study.titleSlot}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-[#475569]">
                    {study.challengePrompt}
                  </p>
                  <p className="mt-2 text-xs leading-relaxed text-[#64748B]">
                    {study.outcomePrompt}
                  </p>
                </div>

                <div className="mt-5 border-t border-[#0E1120]/8 pt-3.5">
                  <p className="text-xs italic leading-relaxed text-[#475569]">
                    &ldquo;{study.quoteSlot}&rdquo;
                  </p>
                  <p className="mt-1.5 font-mono text-[10px] text-[#64748B]">
                    {study.attributionSlot}
                  </p>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>

        {/* Pilot & Pricing Slots */}
        <div className="mt-16 border-t border-[#0E1120]/12 pt-14 sm:mt-20 sm:pt-16">
          <ScrollReveal>
            <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
              <div className="max-w-2xl">
                <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#0F766E]">
                  • Pilots &amp; Engagement
                </div>
                <h2 className="mt-2 font-display text-3xl font-medium tracking-tight text-[#0E1120] sm:text-4xl">
                  Start small, scale across{' '}
                  <span className="font-editorial-italic font-normal text-[#6D4AFF]">
                    every team
                  </span>
                </h2>
              </div>
              <span className="font-mono text-[10.5px] uppercase tracking-wider text-[#64748B]">
                Ready to fill · Add final pricing
              </span>
            </div>
          </ScrollReveal>

          <div className="mt-8 grid grid-cols-1 gap-4 lg:grid-cols-3">
            {PILOT_PLAN_SLOTS.map((plan, idx) => {
              const featured = Boolean(plan.badge);
              return (
                <ScrollReveal key={plan.id} delay={idx * 75} className="h-full">
                  <SpotlightCard
                    tone={featured ? 'dark' : 'light'}
                    className={`flex h-full flex-col justify-between rounded-2xl border p-5 sm:p-6 md:p-7 lg:p-6 ${
                      featured
                        ? 'border-[#7C5CFF]/50 bg-[#0B0A12] text-white shadow-2xl shadow-[#0E1120]/15'
                        : 'border-[#0E1120]/12 bg-white text-[#0E1120]'
                    }`}
                  >
                    <div className="flex h-full flex-col justify-between md:grid md:grid-cols-12 md:gap-8 lg:flex lg:flex-col lg:justify-between lg:gap-0">
                      <div className="md:col-span-5">
                        <div className="flex flex-wrap items-center justify-between gap-2 md:flex-col md:items-start md:gap-1 lg:flex-row lg:items-center lg:justify-between">
                          <h3 className="font-display text-xl font-semibold">{plan.name}</h3>
                          {plan.badge && (
                            <span className="shrink-0 whitespace-nowrap font-mono text-[10px] uppercase tracking-wider text-[#2DD4BF] md:order-first lg:order-last">
                              {plan.badge}
                            </span>
                          )}
                        </div>
                        <p
                          className={`mt-2 text-sm leading-relaxed ${
                            featured ? 'text-[#CBD5E1]' : 'text-[#475569]'
                          }`}
                        >
                          {plan.summary}
                        </p>

                        <div
                          className={`mt-5 rounded-xl border border-dashed px-4 py-3 ${
                            featured
                              ? 'border-white/20 bg-white/[0.04]'
                              : 'border-[#0E1120]/20 bg-[#F8FAFC]'
                          }`}
                        >
                          <div className="font-display text-2xl font-medium tracking-tight">
                            {plan.priceSlot}
                          </div>
                          <div
                            className={`mt-0.5 font-mono text-[10px] ${
                              featured ? 'text-[#94A3B8]' : 'text-[#64748B]'
                            }`}
                          >
                            {plan.priceNote}
                          </div>
                        </div>
                      </div>

                      <div className="mt-5 flex flex-col justify-between md:col-span-7 md:mt-0 lg:mt-5 lg:flex-1">
                        <ul className="space-y-2 text-xs">
                          {plan.inclusions.map((item) => (
                            <li key={item} className="flex items-start gap-2">
                              <Check
                                className={`mt-0.5 h-3.5 w-3.5 shrink-0 ${
                                  featured ? 'text-[#2DD4BF]' : 'text-[#5B41D9]'
                                }`}
                              />
                              <span className={featured ? 'text-[#E2E8F0]' : 'text-[#334155]'}>
                                {item}
                              </span>
                            </li>
                          ))}
                        </ul>

                        <button
                          type="button"
                          onClick={() => {
                            if (onSelectPlan) {
                              onSelectPlan(plan.name);
                            } else {
                              onNavigate('/demo');
                            }
                          }}
                          className={`btn-tactile group mt-6 inline-flex min-h-[44px] w-full cursor-pointer items-center justify-center gap-2 rounded-md px-4 py-2.5 text-xs font-semibold ${
                            featured
                              ? 'bg-white text-[#0B0A12] hover:bg-[#E2E8F0]'
                              : 'bg-[#0E1120] text-white hover:bg-[#5B41D9]'
                          }`}
                        >
                          <span>{plan.ctaLabel}</span>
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
      </div>
    </section>
  );
}
