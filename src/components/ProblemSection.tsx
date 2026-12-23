import { ArrowRight } from 'lucide-react';
import {
  COMPLIANCE_PROFILES,
  DELIVERY_SCOPES,
  PROBLEM_BENCHMARKS,
  PROBLEM_POINTS,
  type ComplianceId,
  type DeliveryScopeId,
  type GateModeId,
} from '../data/sdlcData';
import { estimateDelivery } from '../utils/sdlcEngine';
import { CountUpValue, ScrollReveal } from './MotionPrimitives';

interface ProblemSectionProps {
  scopeId: DeliveryScopeId;
  onScopeChange: (id: DeliveryScopeId) => void;
  complianceId: ComplianceId;
  gateModeId: GateModeId;
  onOpenSecurity?: () => void;
}

/**
 * Compact side-by-side comparison of manual delivery vs Neluvi AI delivery
 * with animated horizontal benchmark bars and count-up industry stats.
 */
export function ProblemSection({
  scopeId,
  onScopeChange,
  complianceId,
  gateModeId,
  onOpenSecurity,
}: ProblemSectionProps) {
  const autoEst = estimateDelivery(scopeId, complianceId, 'full_auto');
  const semiEst = estimateDelivery(scopeId, complianceId, 'semi_auto');
  const hitlEst = estimateDelivery(scopeId, complianceId, 'full_hitl');
  const activeEst = estimateDelivery(scopeId, complianceId, gateModeId);

  const selectedCompliance =
    COMPLIANCE_PROFILES.find((item) => item.id === complianceId) ?? COMPLIANCE_PROFILES[0];

  const rows = [
    {
      label: 'Neluvi (Full Auto)',
      weeks: autoEst.projectedWeeks,
      pct: Math.max(12, Math.round((autoEst.projectedWeeks / autoEst.baselineWeeks) * 100)),
      active: gateModeId === 'full_auto',
      barClass: 'bg-gradient-to-r from-[#7C5CFF] to-[#2DD4BF]',
    },
    {
      label: 'Neluvi (Semi-Auto)',
      weeks: semiEst.projectedWeeks,
      pct: Math.max(14, Math.round((semiEst.projectedWeeks / semiEst.baselineWeeks) * 100)),
      active: gateModeId === 'semi_auto',
      barClass: 'bg-[#7C5CFF]',
    },
    {
      label: 'Neluvi (Full HITL)',
      weeks: hitlEst.projectedWeeks,
      pct: Math.max(16, Math.round((hitlEst.projectedWeeks / hitlEst.baselineWeeks) * 100)),
      active: gateModeId === 'full_hitl',
      barClass: 'bg-[#4C35C4]',
    },
    {
      label: 'Traditional Manual SDLC',
      weeks: hitlEst.baselineWeeks,
      pct: 100,
      active: false,
      barClass: 'bg-[#CBD5E1]',
    },
  ];

  return (
    <section
      id="problem"
      className="relative z-10 border-b border-[#0E1120]/10 bg-[#F6F7FB] py-14 text-[#0E1120] sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
          <ScrollReveal direction="left" className="lg:col-span-5">
            <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#5B41D9]">
              • The Problem
            </div>
            <h2 className="mt-3 text-balance font-display text-[34px] font-medium leading-[1.06] tracking-[-0.03em] text-[#0E1120] sm:text-5xl lg:text-[54px]">
              Traditional SDLC is{' '}
              <span className="font-editorial-italic font-normal text-[#6D4AFF]">Broken</span>
            </h2>
            <p className="mt-4 text-[15px] leading-relaxed text-[#475569] sm:mt-5 sm:text-base">
              70% of enterprise software projects miss their delivery deadline. The average cost
              overrun is $2.8M per delayed project.
            </p>

            {/* Unboxed hairline editorial list */}
            <div className="mt-8 divide-y divide-[#0E1120]/12 border-y border-[#0E1120]/12 sm:mt-10">
              {PROBLEM_POINTS.map((point, idx) => (
                <div key={point.title} className="py-4 sm:py-5">
                  <div className="flex items-baseline gap-3">
                    <span className="font-mono text-xs text-[#0F766E] tabular-nums">0{idx + 1}</span>
                    <h3 className="font-display text-base font-semibold text-[#0E1120] sm:text-lg">
                      {point.title}
                    </h3>
                  </div>
                  <p className="mt-1.5 pl-7 text-sm leading-relaxed text-[#475569] sm:mt-2">
                    {point.description}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-8 grid grid-cols-2 gap-4 sm:gap-6">
              {PROBLEM_BENCHMARKS.map((b) => (
                <div key={b.figure}>
                  <div className="font-display text-3xl font-medium tracking-tight text-[#0E1120] tabular-nums sm:text-4xl">
                    <CountUpValue value={b.figure} />
                  </div>
                  <div className="mt-1 text-xs font-medium text-[#1E293B] sm:text-sm">{b.claim}</div>
                  <div className="mt-1 font-mono text-[10px] text-[#64748B] sm:text-[11px]">{b.source}</div>
                </div>
              ))}
            </div>
          </ScrollReveal>

          {/* Right Animated Horizontal Benchmark Bars */}
          <ScrollReveal direction="right" delay={100} className="min-w-0 lg:col-span-7 lg:pl-6">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#0E1120]/12 pb-4">
              <div>
                <h3 className="font-mono text-xs uppercase tracking-[0.12em] text-[#0E1120]">
                  Delivery Cycle Benchmark
                </h3>
                <p className="mt-0.5 text-xs text-[#64748B]">
                  {selectedCompliance.name} compliance profile · OWASP ≥ {activeEst.owaspThreshold}
                </p>
              </div>
              <span className="font-mono text-xs font-semibold text-[#0F766E] tabular-nums">
                {activeEst.compressionPercent}% faster ({activeEst.weeksSaved.toFixed(1)} wks saved)
              </span>
            </div>

            {/* Scope selector tabs with subtle mobile scroll edge fade */}
            <div className="relative mt-5">
              <div
                className="no-scrollbar flex flex-nowrap gap-2 overflow-x-auto pb-1 pr-6 sm:flex-wrap sm:pb-0 sm:pr-0"
                role="tablist"
                aria-label="Delivery project scope"
              >
                {DELIVERY_SCOPES.map((scope) => {
                  const active = scope.id === scopeId;
                  return (
                    <button
                      key={scope.id}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => onScopeChange(scope.id)}
                      className={`btn-tactile min-h-[40px] shrink-0 cursor-pointer whitespace-nowrap rounded-md px-3.5 py-2 text-xs font-medium ${
                        active
                          ? 'bg-[#0E1120] text-white'
                          : 'border border-[#0E1120]/15 bg-white text-[#334155] hover:border-[#0E1120]/35'
                      }`}
                    >
                      {scope.name}
                    </button>
                  );
                })}
              </div>
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-y-0 right-0 w-8 bg-gradient-to-l from-[#F6F7FB] to-transparent sm:hidden"
              />
            </div>

            {/* Open editorial benchmark bar rows */}
            <div className="mt-8 space-y-6">
              {rows.map((row) => (
                <div key={row.label} className="group border-b border-[#0E1120]/8 pb-5">
                  <div className="mb-2.5 flex items-baseline justify-between gap-3">
                    <div className="flex items-center gap-2">
                      <span
                        className={`font-mono text-xs uppercase tracking-wider ${
                          row.active ? 'font-semibold text-[#5B41D9]' : 'text-[#334155]'
                        }`}
                      >
                        {row.label}
                      </span>
                      {row.active && (
                        <span className="font-mono text-[10px] uppercase tracking-wider text-[#0F766E]">
                          · Active
                        </span>
                      )}
                    </div>
                    <span className="font-display text-xl font-medium text-[#0E1120] tabular-nums">
                      {row.weeks.toFixed(1)} wks
                    </span>
                  </div>
                  <div className="h-3.5 w-full overflow-hidden rounded-full bg-[#E2E8F0]">
                    <div
                      style={{ transform: `scaleX(${row.pct / 100})` }}
                      className={`h-full w-full origin-left rounded-full transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${row.barClass} group-hover:brightness-105`}
                    />
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-3 text-xs text-[#475569]">
              <span className="font-mono text-[11px] tabular-nums">
                Active mode: <strong className="text-[#0E1120]">{activeEst.activeManualGates}</strong>{' '}
                manual approvals ·{' '}
                <strong className="text-[#0E1120]">{activeEst.automatedGates}</strong> automated gates
              </span>
              {onOpenSecurity ? (
                <button
                  type="button"
                  onClick={onOpenSecurity}
                  className="btn-tactile group inline-flex min-h-[40px] shrink-0 cursor-pointer items-center gap-1 whitespace-nowrap py-2 font-medium text-[#5B41D9] hover:text-[#0E1120]"
                >
                  Switch compliance profile
                  <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                </button>
              ) : (
                <a
                  href="#/security"
                  className="inline-flex min-h-[40px] shrink-0 items-center gap-1 whitespace-nowrap py-2 font-medium text-[#5B41D9] transition-colors hover:text-[#0E1120]"
                >
                  Switch compliance profile
                  <ArrowRight className="h-3.5 w-3.5" />
                </a>
              )}
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
