import { ArrowRight, Check } from 'lucide-react';
import { COMPLIANCE_PLAIN_SUMMARY } from '../data/plainContent';
import {
  CAPABILITY_PILLARS,
  CLOUD_TARGETS,
  COMPLIANCE_PROFILES,
  GATE_MODES,
  type CloudTargetId,
  type ComplianceId,
  type GateModeId,
} from '../data/sdlcData';
import { CloudTopologySvg } from './CloudTopologySvg';

interface ComplianceSectionProps {
  complianceId: ComplianceId;
  onComplianceChange: (id: ComplianceId) => void;
  cloudTargetId: CloudTargetId;
  onCloudTargetChange: (id: CloudTargetId) => void;
  gateModeId: GateModeId;
  onGateModeChange: (id: GateModeId) => void;
  onApplyAndRequestDemo: (recommendedGateMode: GateModeId) => void;
}

function PillarMotif({ index }: { index: string }) {
  if (index === '01') {
    return (
      <svg viewBox="0 0 64 28" className="h-6 w-12 shrink-0" fill="none" aria-hidden="true">
        <path
          d="M4 14h16l8-7h16l16 7"
          stroke="#9E86FF"
          strokeWidth="1.5"
          strokeDasharray="4 4"
          className="animate-flow-dash"
        />
        <circle cx="4" cy="14" r="3" fill="#2DD4BF" />
        <circle cx="28" cy="7" r="3" fill="#9E86FF" />
        <circle cx="60" cy="14" r="3" fill="#2DD4BF" />
      </svg>
    );
  }
  if (index === '02') {
    return (
      <svg viewBox="0 0 64 28" className="h-6 w-12 shrink-0" fill="none" aria-hidden="true">
        <rect x="4" y="5" width="14" height="18" rx="2" stroke="#9E86FF" strokeWidth="1.4" />
        <rect x="25" y="5" width="14" height="18" rx="2" stroke="#2DD4BF" strokeWidth="1.4" />
        <rect x="46" y="5" width="14" height="18" rx="2" stroke="rgba(255,255,255,0.4)" strokeWidth="1.4" />
      </svg>
    );
  }
  if (index === '03') {
    return (
      <svg viewBox="0 0 64 28" className="h-6 w-12 shrink-0" fill="none" aria-hidden="true">
        <polygon points="32,2 54,11 32,20 10,11" stroke="#2DD4BF" strokeWidth="1.4" />
        <polyline points="10,17 32,26 54,17" stroke="#9E86FF" strokeWidth="1.4" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 64 28" className="h-6 w-12 shrink-0" fill="none" aria-hidden="true">
      <circle cx="18" cy="14" r="9" stroke="#9E86FF" strokeWidth="1.4" strokeDasharray="3 3" />
      <circle cx="32" cy="14" r="9" stroke="#2DD4BF" strokeWidth="1.4" />
      <circle cx="46" cy="14" r="9" stroke="rgba(255,255,255,0.4)" strokeWidth="1.4" />
    </svg>
  );
}

/**
 * ACT III — Rounded dark obsidian band sandwiched between crisp light sections
 * (matching Cerebrium's high-contrast section inversion rhythm).
 */
export function ComplianceSection({
  complianceId,
  onComplianceChange,
  cloudTargetId,
  onCloudTargetChange,
  gateModeId,
  onGateModeChange,
  onApplyAndRequestDemo,
}: ComplianceSectionProps) {
  const selectedCompliance =
    COMPLIANCE_PROFILES.find((item) => item.id === complianceId) ?? COMPLIANCE_PROFILES[0];
  const selectedCloud =
    CLOUD_TARGETS.find((item) => item.id === cloudTargetId) ?? CLOUD_TARGETS[0];
  const recommendedGate =
    GATE_MODES.find((mode) => mode.id === selectedCompliance.recommendedGateMode) ?? GATE_MODES[0];

  return (
    <section id="compliance" className="scroll-mt-16 bg-[#F6F7FB] px-2 sm:px-4 lg:px-6">
      <div className="mx-auto max-w-[1440px] rounded-[28px] bg-[#0B0A12] px-4 py-14 text-[#F4F5F9] sm:rounded-[40px] sm:px-8 sm:py-20 lg:px-14 lg:py-24">
        <div className="mx-auto max-w-7xl">
          {/* Open hairline Key Capabilities row matching cer-s7.png */}
          <div className="grid gap-10 border-b border-white/10 pb-16 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#2DD4BF]">
                • Key Capabilities
              </div>
              <h2 className="mt-3 text-balance font-display text-3xl font-medium leading-[1.08] tracking-[-0.03em] text-white sm:text-4xl">
                One Platform. Full SDLC.{' '}
                <span className="font-editorial-italic font-normal text-[#9E86FF]">
                  Automated.
                </span>
              </h2>
            </div>

            <div className="grid grid-cols-1 gap-x-10 gap-y-8 sm:grid-cols-2 lg:col-span-8">
              {CAPABILITY_PILLARS.map((pillar) => (
                <div key={pillar.index} className="border-t border-white/12 pt-5">
                  <div className="flex items-center justify-between gap-3">
                    <PillarMotif index={pillar.index} />
                    <span className="font-mono text-[11px] text-[#94A3B8] tabular-nums">{pillar.index}</span>
                  </div>
                  <h3 className="mt-4 font-display text-lg font-medium text-white">
                    {pillar.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#CBD5E1]">{pillar.summary}</p>
                  <div className="mt-3 font-mono text-[11px] text-[#2DD4BF]">
                    {pillar.highlight}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Compliance Profiles + Animated CloudTopologySvg */}
          <div className="mt-16 grid gap-10 lg:grid-cols-12 lg:items-start">
            <div className="min-w-0 lg:col-span-7">
              <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#9E86FF]">
                • Governance &amp; Multi-Cloud
              </div>
              <h3 className="mt-2 text-balance font-display text-3xl font-medium tracking-tight text-white">
                Compliance Profiles
              </h3>
              <p className="mt-2 text-sm text-[#94A3B8]">
                Select any regulatory baseline to inspect enforced OWASP thresholds, audit
                retention, and recommended HITL posture.
              </p>

              <div
                className="mt-6 grid grid-cols-2 gap-2 sm:grid-cols-3"
                role="radiogroup"
                aria-label="Compliance profiles"
              >
                {COMPLIANCE_PROFILES.map((profile, idx) => {
                  const active = profile.id === complianceId;
                  const isLastOdd =
                    COMPLIANCE_PROFILES.length % 2 === 1 &&
                    idx === COMPLIANCE_PROFILES.length - 1;
                  return (
                    <button
                      key={profile.id}
                      type="button"
                      role="radio"
                      aria-checked={active}
                      onClick={() => onComplianceChange(profile.id)}
                      className={`min-h-[60px] cursor-pointer rounded-lg border px-3 py-2.5 text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2DD4BF] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0B0A12] sm:px-4 sm:py-3 ${
                        isLastOdd ? 'col-span-2 sm:col-span-1' : ''
                      } ${
                        active
                          ? 'border-[#2DD4BF] bg-[#2DD4BF]/12 text-white'
                          : 'border-white/12 bg-white/[0.02] text-[#CBD5E1] hover:border-white/30'
                      }`}
                    >
                      <div className="font-display text-sm font-semibold">{profile.name}</div>
                      <div
                        className={`mt-0.5 font-mono text-[10.5px] tabular-nums sm:mt-1 sm:text-[11px] ${
                          active ? 'text-[#99F6E4]' : 'text-[#94A3B8]'
                        }`}
                      >
                        OWASP ≥ {profile.owaspMinScore}
                      </div>
                    </button>
                  );
                })}
              </div>

              <div className="mt-6 border-t border-white/12 pt-5">
                <div className="flex flex-wrap items-start justify-between gap-x-6 gap-y-3">
                  <div className="min-w-0 max-w-md">
                    <div className="font-mono text-[11px] uppercase tracking-wider text-[#2DD4BF]">
                      {selectedCompliance.sector}
                    </div>
                    <div className="mt-1 font-display text-xl font-semibold text-white">
                      {selectedCompliance.name} Baseline
                    </div>
                    <p className="mt-1.5 text-xs leading-relaxed text-[#CBD5E1]">
                      {COMPLIANCE_PLAIN_SUMMARY[selectedCompliance.id]}
                    </p>
                  </div>
                  <div className="flex gap-6 font-mono text-xs tabular-nums">
                    <div>
                      <div className="text-[10px] tracking-wider text-[#94A3B8]">RETENTION</div>
                      <div className="mt-0.5 text-white">{selectedCompliance.auditRetention}</div>
                    </div>
                    <div>
                      <div className="text-[10px] tracking-wider text-[#94A3B8]">GATE POSTURE</div>
                      <div className="mt-0.5 text-[#C4B5FD]">{recommendedGate.name}</div>
                    </div>
                  </div>
                </div>

                <ul className="mt-4 space-y-2 text-sm text-[#CBD5E1]">
                  {selectedCompliance.controls.map((control) => (
                    <li key={control} className="flex items-start gap-2.5">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#2DD4BF]" />
                      <span>{control}</span>
                    </li>
                  ))}
                </ul>

                <button
                  type="button"
                  onClick={() => onApplyAndRequestDemo(selectedCompliance.recommendedGateMode)}
                  className="btn-tactile group mt-6 inline-flex min-h-[44px] w-full shrink-0 cursor-pointer items-center justify-center gap-2 rounded-md bg-white px-5 py-2.5 text-xs font-semibold text-[#0B0A12] hover:bg-[#E2E8F0] sm:w-auto sm:whitespace-nowrap"
                >
                  <span>Configure Sandbox for {selectedCompliance.name}</span>
                  <ArrowRight className="h-3.5 w-3.5 shrink-0 transition-transform group-hover:translate-x-1" />
                </button>
              </div>
            </div>

            <div className="min-w-0 space-y-5 lg:sticky lg:top-24 lg:col-span-5">
              <CloudTopologySvg
                activeCloudId={cloudTargetId}
                owaspScore={selectedCompliance.owaspMinScore}
                complianceName={selectedCompliance.name}
              />

              <div className="border-t border-white/12 pt-4 text-xs">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-display text-base font-semibold text-white">
                    {selectedCloud.name}
                  </span>
                  <span className="font-mono text-[11px] text-[#2DD4BF] tabular-nums">
                    {selectedCloud.estimatedSetup}
                  </span>
                </div>
                <p className="mt-2 leading-relaxed text-[#CBD5E1]">
                  {selectedCloud.deploymentNote}
                </p>
              </div>
            </div>
          </div>

          {/* Cloud Targets & Gate Modes */}
          <div className="mt-14 grid gap-10 border-t border-white/10 pt-12 lg:grid-cols-12">
            <div className="min-w-0 lg:col-span-7">
              <h3 className="font-display text-xl font-medium text-white">Cloud Targets</h3>
              <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                {CLOUD_TARGETS.map((target) => {
                  const active = target.id === cloudTargetId;
                  return (
                    <button
                      key={target.id}
                      type="button"
                      onClick={() => onCloudTargetChange(target.id)}
                      aria-pressed={active}
                      className={`flex h-full cursor-pointer flex-col rounded-xl border p-4 text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2DD4BF] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0B0A12] ${
                        active
                          ? 'border-[#2DD4BF] bg-[#2DD4BF]/10'
                          : 'border-white/12 bg-white/[0.02] hover:border-white/30'
                      }`}
                    >
                      <div className="font-display text-base font-semibold text-white">
                        {target.name}
                      </div>
                      <div
                        className={`mt-0.5 font-mono text-[11px] ${
                          active ? 'text-[#99F6E4]' : 'text-[#94A3B8]'
                        }`}
                      >
                        {target.provider}
                      </div>
                      <div className="mt-2 text-xs text-[#CBD5E1]">{target.orchestration}</div>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="min-w-0 lg:col-span-5">
              <h3 className="font-display text-xl font-medium text-white">Gate Modes</h3>
              <div className="mt-4 divide-y divide-white/10 border-y border-white/10">
                {GATE_MODES.map((mode) => {
                  const active = mode.id === gateModeId;
                  return (
                    <button
                      key={mode.id}
                      type="button"
                      onClick={() => onGateModeChange(mode.id)}
                      aria-pressed={active}
                      className={`w-full cursor-pointer py-4 text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#2DD4BF] ${
                        active ? 'text-white' : 'text-[#CBD5E1] hover:text-white'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-display text-sm font-semibold">
                          {mode.name} — {mode.shortLabel}
                        </span>
                        {active && (
                          <span className="shrink-0 font-mono text-[10px] uppercase tracking-wider text-[#2DD4BF]">
                            Active
                          </span>
                        )}
                      </div>
                      <p className="mt-1 text-xs leading-relaxed text-[#94A3B8]">{mode.summary}</p>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
