import { ArrowRight, Layers, Shield, Sparkles, Users } from 'lucide-react';
import { useState } from 'react';
import { IsometricSwarmCanvas } from '../components/IsometricSwarmCanvas';
import {
  CountUpValue,
  KineticMarquee,
  ScrollParallax,
  ScrollReveal,
  SpotlightCard,
} from '../components/MotionPrimitives';
import { ProblemSection } from '../components/ProblemSection';
import { ProofAndPilotsSection } from '../components/ProofAndPilotsSection';
import { MARQUEE_ITEMS, SIMPLE_FOUR_STEPS } from '../data/plainContent';
import {
  HERO_METRICS,
  type ComplianceId,
  type DeliveryScopeId,
  type GateModeId,
} from '../data/sdlcData';
import type { PageRoute } from '../utils/router';

interface HomePageProps {
  scopeId: DeliveryScopeId;
  onScopeChange: (id: DeliveryScopeId) => void;
  complianceId: ComplianceId;
  gateModeId: GateModeId;
  onNavigate: (route: PageRoute) => void;
  onSelectPlan?: (planName: string) => void;
}

const PORTALS = [
  {
    route: '/pipeline' as PageRoute,
    kicker: '01 · Interactive Tour',
    title: 'Pipeline & 3D Architecture',
    plain: 'Scroll through the 6-chapter visual story, watch a live simulated run, and click any of the 21 stages.',
    cta: 'Explore Pipeline',
    icon: Layers,
    accent: 'text-[#9E86FF]',
  },
  {
    route: '/agents' as PageRoute,
    kicker: '02 · Meet The Team',
    title: '15 Specialised AI Agents',
    plain: 'See the exact job each AI specialist handles—from reading your document to launching your app.',
    cta: 'Meet the 15 Agents',
    icon: Users,
    accent: 'text-[#2DD4BF]',
  },
  {
    route: '/security' as PageRoute,
    kicker: '03 · Rules & Cloud',
    title: 'Compliance & Multi-Cloud',
    plain: 'Check 9 built-in safety profiles (BFSI, HIPAA, SOC 2 & more) and pick Azure, AWS, Google Cloud, or On-Premise.',
    cta: 'View Security & Cloud',
    icon: Shield,
    accent: 'text-[#9E86FF]',
  },
  {
    route: '/products' as PageRoute,
    kicker: '04 · Product Suite',
    title: 'All 7 Neluvi Products',
    plain: 'Discover Sentinel, Sentimark, GEO, Horizon-Unbiased, Aethelgard, Prism-Nexsus, and SDLC Studio.',
    cta: 'Browse Products',
    icon: Sparkles,
    accent: 'text-[#2DD4BF]',
  },
];

export function HomePage({
  scopeId,
  onScopeChange,
  complianceId,
  gateModeId,
  onNavigate,
  onSelectPlan,
}: HomePageProps) {
  const [activeStep, setActiveStep] = useState(0);

  return (
    <div>
      {/* HERO — Compact, focused executive opening with live 3D isometric canvas */}
      <section className="relative overflow-hidden bg-[#0B0A12] pb-12 pt-8 text-[#F4F5F9] sm:pb-18 sm:pt-14 lg:pb-20 lg:pt-16">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-[520px] bg-[radial-gradient(ellipse_at_top,rgba(124,92,255,0.2),rgba(45,212,191,0.04)_48%,transparent_72%)]"
        />

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 sm:gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-6">
              <div className="mb-4 flex flex-col gap-0.5 font-mono text-[10px] uppercase tracking-[0.12em] sm:mb-5 sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-3 sm:gap-y-1 sm:text-[11px] sm:tracking-[0.14em]">
                <span className="text-[#2DD4BF]">Live — Production Ready</span>
                <span aria-hidden="true" className="hidden text-white/20 sm:inline">
                  /
                </span>
                <span className="text-[#94A3B8]">Enterprise AI · May 2026</span>
              </div>

              <h1 className="text-balance font-display text-[38px] font-medium leading-[1.03] tracking-[-0.03em] text-white min-[390px]:text-[42px] sm:text-6xl lg:text-[68px]">
                Neluvi SDLC{' '}
                <span className="font-editorial-italic font-normal text-[#9E86FF]">Studio</span>
              </h1>

              <p className="mt-4 max-w-xl text-[15px] leading-relaxed text-[#CBD5E1] sm:mt-5 sm:text-lg">
                Turn a written business idea into tested, secure, cloud-ready software in{' '}
                <span className="whitespace-nowrap font-semibold text-white">3–4 weeks</span>{' '}
                instead of 12—guided by 15 AI specialists with human sign-off at every key step.
              </p>

              <div className="mt-6 grid grid-cols-2 gap-3 sm:mt-8 sm:flex sm:flex-wrap sm:items-center sm:gap-3.5">
                <button
                  type="button"
                  onClick={() => onNavigate('/demo')}
                  className="btn-tactile group inline-flex min-h-[46px] shrink-0 cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-md bg-white px-4 py-3 text-sm font-semibold text-[#0B0A12] hover:bg-[#E2E8F0] hover:shadow-xl hover:shadow-[#7C5CFF]/20 sm:px-6"
                >
                  Book a Demo
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('/pipeline')}
                  className="btn-tactile inline-flex min-h-[46px] shrink-0 cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-md border border-white/18 px-4 py-3 text-sm font-medium text-[#E2E8F0] hover:border-white/40 hover:bg-white/[0.06] sm:px-6"
                >
                  See the Pipeline
                </button>
              </div>

              <div className="mt-2 sm:mt-3">
                <button
                  type="button"
                  onClick={() => onNavigate('/sandbox')}
                  className="link-underline group inline-flex min-h-[44px] cursor-pointer items-center gap-1.5 py-2 font-mono text-xs text-[#2DD4BF] transition-colors hover:text-white"
                >
                  <span>Or try the interactive Sample BRD Sandbox</span>
                  <ArrowRight className="h-3.5 w-3.5 shrink-0 transition-transform group-hover:translate-x-1" />
                </button>
              </div>
            </div>

            <div className="lg:col-span-6">
              <ScrollParallax speed={-0.06}>
                <div className="rounded-2xl border border-white/10 bg-[#0E0D18]/80 p-1.5 shadow-2xl shadow-black/50 sm:p-2">
                  <IsometricSwarmCanvas
                    activeChapterId="overview"
                    compact
                    onSelectNode={() => onNavigate('/pipeline')}
                  />
                  <div className="flex flex-wrap items-center justify-between gap-2 border-t border-white/8 px-3 py-1 font-mono text-[10.5px] text-[#94A3B8]">
                    <span>Interactive 3D architecture</span>
                    <button
                      type="button"
                      onClick={() => onNavigate('/pipeline')}
                      className="inline-flex min-h-[40px] cursor-pointer items-center whitespace-nowrap px-1 py-2 text-[#2DD4BF] transition-colors hover:text-white"
                    >
                      6-chapter tour →
                    </button>
                  </div>
                </div>
              </ScrollParallax>
            </div>
          </div>

          {/* Count-up Hairline Metric Bar — 2+2+1 on phone, symmetric 3+2 on tablet, 5-up on desktop */}
          <div className="mt-10 grid grid-cols-2 border-y border-white/10 sm:mt-14 sm:grid-cols-6 lg:grid-cols-5">
            {HERO_METRICS.map((metric, idx) => {
              const spanClass =
                idx < 3
                  ? 'sm:col-span-2 lg:col-span-1'
                  : idx === 3
                    ? 'sm:col-span-3 lg:col-span-1'
                    : 'col-span-2 sm:col-span-3 lg:col-span-1';
              const borderClass = [
                // Mobile (<640px): 2 cols (0|1, 2|3, 4)
                idx % 2 === 1 && idx < 4 ? 'border-l' : '',
                idx >= 2 ? 'border-t' : '',
                // Tablet (640-1023px): 3+2 (0|1|2, 3|4)
                idx === 1 || idx === 2 || idx === 4 ? 'sm:border-l' : 'sm:border-l-0',
                idx >= 3 ? 'sm:border-t' : 'sm:border-t-0',
                // Desktop (>=1024px): 5 cols (0|1|2|3|4)
                idx > 0 ? 'lg:border-l' : 'lg:border-l-0',
                'lg:border-t-0',
              ]
                .filter(Boolean)
                .join(' ');

              return (
                <ScrollReveal
                  key={metric.label}
                  delay={idx * 65}
                  className={`border-white/10 px-4 py-4 sm:px-5 sm:py-5 ${spanClass} ${borderClass}`}
                >
                  <div className="font-display text-2xl font-medium tracking-tight text-white tabular-nums sm:text-3xl lg:text-4xl">
                    <CountUpValue value={metric.value} />
                  </div>
                  <div className="mt-1 text-xs font-medium text-[#E2E8F0] sm:text-sm">
                    {metric.label}
                  </div>
                  <div className="mt-0.5 font-mono text-[10px] text-[#64748B] sm:text-[11px]">
                    {metric.detail}
                  </div>
                </ScrollReveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Pure CSS Kinetic Marquee (pauses on hover) */}
      <KineticMarquee items={MARQUEE_ITEMS} />

      {/* CRISP LIGHT INVERSION: 4-Step Walkthrough */}
      <section className="relative z-10 rounded-t-[28px] border-b border-[#0E1120]/10 bg-[#F6F7FB] py-14 text-[#0E1120] sm:rounded-t-[36px] sm:py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
              <div className="max-w-2xl">
                <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#5B41D9]">
                  • How It Works
                </div>
                <h2 className="mt-2.5 font-display text-3xl font-medium leading-[1.06] tracking-[-0.03em] text-[#0E1120] sm:mt-3 sm:text-5xl">
                  From idea to live app in{' '}
                  <span className="font-editorial-italic font-normal text-[#0F766E]">
                    4 simple steps
                  </span>
                </h2>
              </div>
              <button
                type="button"
                onClick={() => onNavigate('/pipeline')}
                className="btn-tactile group inline-flex min-h-[40px] shrink-0 cursor-pointer items-center gap-1.5 self-start whitespace-nowrap py-2 font-mono text-xs font-medium text-[#5B41D9] hover:text-[#0E1120] md:self-auto"
              >
                See all 21 stages
                <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
              </button>
            </div>
          </ScrollReveal>

          <div className="mt-8 grid grid-cols-1 gap-3.5 sm:mt-12 sm:gap-4 md:grid-cols-2 lg:grid-cols-4">
            {SIMPLE_FOUR_STEPS.map((step, idx) => {
              const selected = activeStep === idx;
              return (
                <ScrollReveal key={step.num} delay={idx * 80} className="h-full">
                  <SpotlightCard
                    tone="light"
                    onClick={() => setActiveStep(idx)}
                    className={`flex h-full cursor-pointer flex-col justify-between rounded-2xl border p-5 sm:p-6 ${
                      selected
                        ? 'border-[#5B41D9] bg-white shadow-xl shadow-[#5B41D9]/8 -translate-y-0.5 sm:-translate-y-1'
                        : 'border-[#0E1120]/10 bg-white/75 hover:-translate-y-0.5 hover:border-[#0E1120]/25 hover:bg-white'
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2 font-mono text-[11px] uppercase tracking-wider">
                        <span className={step.accent === 'mint' ? 'text-[#0F766E]' : 'text-[#5B41D9]'}>
                          {step.num} · {step.label}
                        </span>
                        <span
                          className={`text-[10px] tracking-[0.12em] ${
                            selected ? 'font-semibold text-[#5B41D9]' : 'text-[#94A3B8]'
                          }`}
                        >
                          {selected ? 'Active' : 'View'}
                        </span>
                      </div>
                      <h3 className="mt-3.5 font-display text-lg font-semibold text-[#0E1120] sm:mt-4 sm:text-xl">
                        {step.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-[#475569] sm:mt-2.5">
                        {step.plainDescription}
                      </p>
                    </div>
                    <p className="mt-4 border-t border-[#0E1120]/8 pt-3 font-mono text-[11px] leading-relaxed text-[#64748B] sm:mt-5 sm:pt-3.5">
                      {step.example}
                    </p>
                  </SpotlightCard>
                </ScrollReveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Problem & Animated Delivery Cycle Comparison (kept lean & crisp) */}
      <ProblemSection
        scopeId={scopeId}
        onScopeChange={onScopeChange}
        complianceId={complianceId}
        gateModeId={gateModeId}
        onOpenSecurity={() => onNavigate('/security')}
      />

      {/* Ready-to-fill customer proof, case study story frames & pilot/pricing slots */}
      <ProofAndPilotsSection onNavigate={onNavigate} onSelectPlan={onSelectPlan} />

      {/* Interactive Explore-More Multi-Page Portal Cards */}
      <section className="border-t border-[#0E1120]/10 bg-[#F6F7FB] py-14 text-[#0E1120] sm:py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="max-w-2xl">
              <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#0F766E]">
                • Go Deeper
              </div>
              <h2 className="mt-2.5 font-display text-3xl font-medium leading-[1.06] tracking-[-0.03em] text-[#0E1120] sm:mt-3 sm:text-5xl">
                Pick what you want to{' '}
                <span className="font-editorial-italic font-normal text-[#6D4AFF]">explore</span>
              </h2>
              <p className="mt-2.5 text-sm text-[#475569] sm:mt-3 sm:text-base">
                Every section lives on its own focused page so nothing feels overwhelming or crowded.
              </p>
            </div>
          </ScrollReveal>

          <div className="mt-8 grid grid-cols-1 gap-4 sm:mt-10 sm:gap-5 md:grid-cols-2">
            {PORTALS.map((portal, idx) => {
              const Icon = portal.icon;
              return (
                <ScrollReveal
                  key={portal.route}
                  delay={idx * 75}
                  direction={idx % 2 === 0 ? 'left' : 'right'}
                  className="h-full"
                >
                  <SpotlightCard
                    tone="dark"
                    onClick={() => onNavigate(portal.route)}
                    className="group flex h-full cursor-pointer flex-col justify-between rounded-2xl border border-white/10 bg-[#0B0A12] p-5 text-white hover:-translate-y-1 hover:border-[#7C5CFF]/60 hover:shadow-2xl hover:shadow-[#7C5CFF]/15 sm:p-7"
                  >
                    <div>
                      <div className="flex items-center justify-between">
                        <span className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-[#94A3B8] sm:text-[11px]">
                          {portal.kicker}
                        </span>
                        <Icon className={`h-5 w-5 ${portal.accent} transition-transform duration-300 group-hover:scale-110`} />
                      </div>
                      <h3 className="mt-3.5 font-display text-xl font-semibold text-white sm:mt-4 sm:text-2xl">
                        {portal.title}
                      </h3>
                      <p className="mt-2 max-w-md text-sm leading-relaxed text-[#94A3B8] sm:mt-2.5">
                        {portal.plain}
                      </p>
                    </div>
                    <div className="mt-6 inline-flex items-center gap-2 border-t border-white/10 pt-4 font-mono text-xs font-medium text-[#2DD4BF] sm:mt-7">
                      <span>{portal.cta}</span>
                      <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1.5" />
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
