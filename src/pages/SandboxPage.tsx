import { ArrowRight, CheckCircle2, CircleAlert, RotateCcw } from 'lucide-react';
import { useMemo, useState } from 'react';
import { PageIntroBanner, ScrollReveal } from '../components/MotionPrimitives';
import { COMPLIANCE_PROFILES, type ComplianceId, type GateModeId } from '../data/sdlcData';
import type { PageRoute } from '../utils/router';
import { analyzeBrdBrief, SAMPLE_BRDS } from '../utils/sandboxEngine';

interface SandboxPageProps {
  onSendToDemo: (payload: {
    complianceId: ComplianceId;
    gateModeId: GateModeId;
    notes: string;
    productName: string;
  }) => void;
  onNavigate: (route: PageRoute) => void;
}

export function SandboxPage({ onSendToDemo, onNavigate }: SandboxPageProps) {
  const [selectedSampleId, setSelectedSampleId] = useState(SAMPLE_BRDS[0].id);
  const [briefText, setBriefText] = useState(SAMPLE_BRDS[0].text);

  const analysis = useMemo(() => analyzeBrdBrief(briefText), [briefText]);
  const selectedCompliance =
    COMPLIANCE_PROFILES.find((item) => item.id === analysis.recommendedCompliance) ??
    COMPLIANCE_PROFILES[0];

  const radius = 42;
  const circumference = 2 * Math.PI * radius;
  const dashOffset = circumference * (1 - analysis.score / 100);
  const ringColor = analysis.gateStatus === 'pass' ? '#2DD4BF' : '#F59E0B';

  const pickSample = (sampleId: string) => {
    const found = SAMPLE_BRDS.find((item) => item.id === sampleId);
    if (!found) return;
    setSelectedSampleId(found.id);
    setBriefText(found.text);
  };

  return (
    <div>
      <PageIntroBanner
        kicker="Interactive Sample Sandbox"
        title="Test a project brief"
        accentWord="before you book."
        subtitle="Pick a sample business brief or paste your own idea to preview Neluvi's 10-criteria clarity score, Jira stories, API contract outline, and rollout estimate."
        plainNote="Interactive preview runs instantly in your browser—connect VITE_SANDBOX_API_URL in .env when ready to attach your live engine."
      />

      <section className="relative z-10 -mt-8 rounded-t-[28px] bg-[#F6F7FB] py-12 text-[#0E1120] sm:rounded-t-[36px] sm:py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Sample Selector Strip */}
          <div className="flex flex-col gap-3 border-b border-[#0E1120]/10 pb-5 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex flex-col gap-2 sm:flex-row sm:flex-wrap" role="group" aria-label="Sample project briefs">
              {SAMPLE_BRDS.map((sample) => {
                const active = sample.id === selectedSampleId;
                return (
                  <button
                    key={sample.id}
                    type="button"
                    aria-pressed={active}
                    onClick={() => pickSample(sample.id)}
                    className={`btn-tactile inline-flex min-h-[40px] w-full cursor-pointer items-center justify-start rounded-md px-3.5 py-2 text-left text-xs font-medium sm:w-auto sm:justify-center sm:text-center ${
                      active
                        ? 'bg-[#0E1120] text-white'
                        : 'border border-[#0E1120]/15 bg-white text-[#334155] hover:border-[#0E1120]/35'
                    }`}
                  >
                    {sample.label}
                  </button>
                );
              })}
            </div>
            <button
              type="button"
              onClick={() => pickSample(selectedSampleId)}
              className="inline-flex min-h-[40px] shrink-0 cursor-pointer items-center gap-1.5 self-start px-1 py-2 font-mono text-[11px] text-[#5B41D9] transition-colors hover:text-[#0E1120] sm:self-auto"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Reset Sample
            </button>
          </div>

          <div className="mt-8 grid gap-8 lg:grid-cols-12 lg:items-start">
            {/* Left: Editable Brief Input */}
            <ScrollReveal className="lg:col-span-6">
              <div className="rounded-2xl border border-[#0E1120]/10 bg-white p-5 shadow-lg shadow-[#0E1120]/4 sm:p-6">
                <div className="flex items-center justify-between gap-2">
                  <label
                    htmlFor="sandbox-brief"
                    className="font-mono text-[11px] uppercase tracking-wider text-[#5B41D9]"
                  >
                    Your Business Requirement Brief
                  </label>
                  <span className="font-mono text-[10.5px] text-[#64748B] tabular-nums">
                    {briefText.trim().split(/\s+/).filter(Boolean).length} words
                  </span>
                </div>
                <textarea
                  id="sandbox-brief"
                  rows={12}
                  value={briefText}
                  onChange={(e) => setBriefText(e.target.value)}
                  placeholder="Describe your goal, users, workflow steps, compliance rules, integrations, and target launch timeline..."
                  className="mt-3 w-full resize-y rounded-xl border border-[#0E1120]/15 bg-[#F8FAFC] p-4 font-sans text-sm leading-relaxed text-[#0E1120] placeholder-[#94A3B8] focus:border-[#5B41D9] focus:bg-white focus:outline-none"
                />

                {/* 10 Criteria Checklist */}
                <div className="mt-6">
                  <div className="flex items-center justify-between font-mono text-[11px] uppercase tracking-wider text-[#64748B]">
                    <span>10-Criteria Quality Check</span>
                    <span className="text-[#0E1120] tabular-nums">
                      {analysis.passedCount} / {analysis.totalCriteria} met
                    </span>
                  </div>
                  <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
                    {analysis.criteria.map((item) => (
                      <div
                        key={item.id}
                        className={`flex min-h-[38px] items-center gap-2 rounded-lg border px-3 py-2 text-xs ${
                          item.passed
                            ? 'border-[#0F766E]/25 bg-[#0F766E]/6 text-[#0E1120]'
                            : 'border-amber-500/25 bg-amber-50 text-[#78350F]'
                        }`}
                      >
                        {item.passed ? (
                          <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-[#0F766E]" />
                        ) : (
                          <CircleAlert className="h-3.5 w-3.5 shrink-0 text-amber-600" />
                        )}
                        <span className="font-medium leading-snug">{item.label}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </ScrollReveal>

            {/* Right: Instant Output Preview */}
            <ScrollReveal delay={80} className="space-y-5 lg:col-span-6">
              {/* Score Ring Card */}
              <div className="rounded-2xl border border-white/10 bg-[#0B0A12] p-5 text-white shadow-2xl shadow-[#0E1120]/15 sm:p-6">
                <div className="flex flex-col items-start gap-5 sm:flex-row sm:items-center sm:justify-between">
                  <div className="flex items-center gap-4">
                    <svg viewBox="0 0 100 100" className="h-24 w-24 shrink-0" aria-label={`Readiness score ${analysis.score} out of 100`}>
                      <circle cx="50" cy="50" r={radius} fill="none" stroke="rgba(255,255,255,0.12)" strokeWidth="8" />
                      <circle
                        cx="50"
                        cy="50"
                        r={radius}
                        fill="none"
                        stroke={ringColor}
                        strokeWidth="8"
                        strokeLinecap="round"
                        strokeDasharray={circumference}
                        strokeDashoffset={dashOffset}
                        transform="rotate(-90 50 50)"
                        className="transition-[stroke-dashoffset,stroke] duration-500"
                      />
                      <text x="50" y="54" textAnchor="middle" fill="#FFFFFF" fontSize="22" fontWeight="700" fontFamily="Bricolage Grotesque, sans-serif">
                        {analysis.score}
                      </text>
                      <text x="50" y="68" textAnchor="middle" fill="#94A3B8" fontSize="8" fontFamily="JetBrains Mono, monospace">
                        / 100
                      </text>
                    </svg>

                    <div>
                      <div
                        className={`font-mono text-[10.5px] uppercase tracking-[0.08em] leading-snug sm:text-[11px] sm:tracking-wider ${
                          analysis.gateStatus === 'pass' ? 'text-[#2DD4BF]' : 'text-amber-400'
                        }`}
                      >
                        {analysis.gateStatus === 'pass'
                          ? 'Gate Passed · Ready to Build'
                          : 'Needs Clarity Before Coding'}
                      </div>
                      <h2 className="mt-1 font-display text-2xl font-semibold text-white">
                        {analysis.timelineLabel}
                      </h2>
                      <p className="mt-1 text-xs text-[#94A3B8]">
                        Recommended profile:{' '}
                        <strong className="text-white">{selectedCompliance.name}</strong> (OWASP ≥{' '}
                        {selectedCompliance.owaspMinScore})
                      </p>
                    </div>
                  </div>
                </div>

                <div className="mt-6 grid grid-cols-3 gap-3 border-t border-white/10 pt-5 text-center">
                  <div>
                    <div className="font-display text-2xl font-medium text-white tabular-nums">
                      {analysis.estimatedStories}
                    </div>
                    <div className="font-mono text-[10px] uppercase tracking-wider text-[#94A3B8]">
                      Jira Stories
                    </div>
                  </div>
                  <div className="border-x border-white/10">
                    <div className="font-display text-2xl font-medium text-[#2DD4BF] tabular-nums">
                      {analysis.estimatedEndpoints}
                    </div>
                    <div className="font-mono text-[10px] uppercase tracking-wider text-[#94A3B8]">
                      API Routes
                    </div>
                  </div>
                  <div>
                    <div className="font-display text-2xl font-medium text-[#9E86FF] tabular-nums">
                      {analysis.estimatedTestCases}+
                    </div>
                    <div className="font-mono text-[10px] uppercase tracking-wider text-[#94A3B8]">
                      Test Cases
                    </div>
                  </div>
                </div>
              </div>

              {/* Missing Suggestions (if any) */}
              {analysis.missingTips.length > 0 && (
                <div className="rounded-2xl border border-amber-500/30 bg-amber-50 p-5">
                  <div className="font-mono text-[11px] uppercase tracking-wider text-amber-800">
                    Improve Your Score ({analysis.missingTips.length} quick wins)
                  </div>
                  <ul className="mt-2.5 space-y-1.5 text-xs leading-relaxed text-amber-950">
                    {analysis.missingTips.slice(0, 4).map((tip) => (
                      <li key={tip}>• {tip}</li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Generated Story & API Preview */}
              <div className="rounded-2xl border border-[#0E1120]/10 bg-white p-5 sm:p-6">
                <div className="font-mono text-[11px] uppercase tracking-wider text-[#5B41D9]">
                  Sample Output Preview
                </div>
                <div className="mt-3 divide-y divide-[#0E1120]/8">
                  {analysis.sampleStories.map((story) => (
                    <div key={story.id} className="flex items-baseline justify-between gap-3 py-2.5 text-xs">
                      <div className="flex min-w-0 items-baseline gap-2">
                        <span className="shrink-0 font-mono text-[#5B41D9] tabular-nums">{story.id}</span>
                        <span className="text-[#0E1120] leading-snug">{story.title}</span>
                      </div>
                      <span className="shrink-0 font-mono text-[10px] uppercase text-[#64748B]">
                        {story.priority}
                      </span>
                    </div>
                  ))}
                </div>

                <div className="mt-4 space-y-2.5 overflow-x-auto rounded-xl bg-[#0B0A12] p-4 font-mono text-[10.5px] text-[#E2E8F0] sm:text-[11px]">
                  {analysis.sampleEndpoints.map((ep) => (
                    <div key={ep.path} className="flex flex-col gap-0.5 sm:flex-row sm:flex-wrap sm:items-baseline sm:gap-x-2">
                      <div className="flex items-baseline gap-2 whitespace-nowrap">
                        <span className="w-11 shrink-0 text-[#2DD4BF]">{ep.method}</span>
                        <span className="text-[#9E86FF]">{ep.path}</span>
                      </div>
                      <span className="text-[#94A3B8]">— {ep.summary}</span>
                    </div>
                  ))}
                </div>

                <div className="mt-5 flex flex-col gap-3 sm:flex-row">
                  <button
                    type="button"
                    onClick={() =>
                      onSendToDemo({
                        complianceId: analysis.recommendedCompliance,
                        gateModeId:
                          analysis.recommendedCompliance === 'bfsi' ||
                          analysis.recommendedCompliance === 'hipaa'
                            ? 'full_hitl'
                            : 'semi_auto',
                        productName: 'Neluvi SDLC Studio',
                        notes: `Sandbox preview score: ${analysis.score}/100 (${analysis.passedCount}/10 criteria).\n\n${briefText.slice(0, 600)}`,
                      })
                    }
                    className="btn-tactile group inline-flex min-h-[44px] flex-1 cursor-pointer items-center justify-center gap-2 rounded-md bg-[#0E1120] px-5 py-3 text-xs font-semibold text-white hover:bg-[#5B41D9]"
                  >
                    <span>Bring Brief to Live Demo</span>
                    <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                  </button>
                  <button
                    type="button"
                    onClick={() => onNavigate('/pipeline')}
                    className="btn-tactile inline-flex min-h-[44px] cursor-pointer items-center justify-center rounded-md border border-[#0E1120]/15 px-4 py-3 text-xs font-medium text-[#334155] hover:border-[#0E1120]/35"
                  >
                    See All 21 Stages
                  </button>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>
    </div>
  );
}
