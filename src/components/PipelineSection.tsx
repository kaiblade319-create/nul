import { ArrowRight, CheckCircle2, Lock, ShieldCheck } from 'lucide-react';
import { useState } from 'react';
import {
  GATE_MODES,
  PIPELINE_PHASES,
  PIPELINE_STAGES,
  TRACEABILITY_SAMPLE,
  type ComplianceId,
  type GateModeId,
} from '../data/sdlcData';
import { countActiveGates, getStageGateBehavior } from '../utils/sdlcEngine';
import { LiveTerminal } from './LiveTerminal';
import { PipelineTelemetrySvg } from './PipelineTelemetrySvg';

interface PipelineSectionProps {
  gateModeId: GateModeId;
  onGateModeChange: (id: GateModeId) => void;
  complianceId: ComplianceId;
}

/**
 * ACT II (Mid) — Cerebrium light architectural split:
 * 1) Editorial copy + floating dark CLI Terminal (matching cer-s3.png)
 * 2) Animated SVG Readiness Telemetry Chart + Stage Inspector
 * 3) Interactive 21-Stage Pipeline Circuit Grid
 * 4) Live Traceability Walkthrough
 */
export function PipelineSection({
  gateModeId,
  onGateModeChange,
  complianceId,
}: PipelineSectionProps) {
  const [selectedStageId, setSelectedStageId] = useState<string>(PIPELINE_STAGES[5].id);
  const [activeTraceId, setActiveTraceId] = useState<string>(TRACEABILITY_SAMPLE[0].id);

  const selectedStage =
    PIPELINE_STAGES.find((stage) => stage.id === selectedStageId) ?? PIPELINE_STAGES[0];
  const selectedBehavior = getStageGateBehavior(selectedStage, gateModeId);
  const gateCounts = countActiveGates(gateModeId);

  const activeTrace =
    TRACEABILITY_SAMPLE.find((item) => item.id === activeTraceId) ?? TRACEABILITY_SAMPLE[0];

  return (
    <section
      id="pipeline"
      className="scroll-mt-16 border-b border-[#0E1120]/10 bg-[#F6F7FB] py-20 text-[#0E1120] sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Cerebrium-style Split: Left headline + controls, Right floating dark CLI Terminal */}
        <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
          <div className="min-w-0 lg:col-span-5">
            <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#5B41D9]">
              • End-to-End Pipeline
            </div>
            <h2 className="mt-3 text-balance font-display text-[34px] font-medium leading-[1.06] tracking-[-0.03em] text-[#0E1120] sm:text-5xl">
              BRD to Production in{' '}
              <span className="font-editorial-italic font-normal text-[#0F766E]">One Flow</span>
            </h2>
            <p className="mt-4 text-[15px] leading-relaxed text-[#475569] sm:text-base">
              Every stage is automated with AI agents, each connected by HITL gates. No human
              bottlenecks, no traceability gaps.
            </p>

            {/* Gate Mode segmented switcher */}
            <div className="mt-8">
              <div className="mb-2 font-mono text-[11px] uppercase tracking-wider text-[#64748B]">
                Select Gate Mode
              </div>
              <div
                className="flex flex-wrap gap-1.5"
                role="group"
                aria-label="Select HITL gate mode"
              >
                {GATE_MODES.map((mode) => {
                  const active = mode.id === gateModeId;
                  return (
                    <button
                      key={mode.id}
                      type="button"
                      onClick={() => onGateModeChange(mode.id)}
                      aria-pressed={active}
                      className={`btn-tactile inline-flex min-h-[42px] shrink-0 cursor-pointer items-center whitespace-nowrap rounded-md px-3.5 py-2 text-xs font-medium ${
                        active
                          ? 'bg-[#0E1120] text-white'
                          : 'border border-[#0E1120]/15 bg-white text-[#334155] hover:border-[#0E1120]/35'
                      }`}
                    >
                      {mode.name}
                    </button>
                  );
                })}
              </div>

              <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1 font-mono text-[11px] text-[#475569] tabular-nums">
                <span>
                  <strong className="text-[#5B41D9]">{gateCounts.manual}</strong> manual approvals
                </span>
                <span>
                  <strong className="text-[#0F766E]">{gateCounts.automatedThresholds}</strong> policy
                  thresholds
                </span>
                <span>
                  <strong className="text-[#0E1120]">{gateCounts.autoProgressed}</strong>{' '}
                  auto-progressed
                </span>
              </div>
            </div>
          </div>

          <div className="min-w-0 lg:col-span-7">
            <div className="rounded-2xl shadow-2xl shadow-[#0E1120]/12">
              <LiveTerminal gateModeId={gateModeId} />
            </div>
          </div>
        </div>

        {/* Cerebrium Telemetry Chart + Live Stage Inspector */}
        <div className="mt-14 grid gap-6 lg:grid-cols-12 lg:items-stretch">
          <div className="min-w-0 lg:col-span-7">
            <PipelineTelemetrySvg complianceId={complianceId} gateModeId={gateModeId} />
          </div>

          <div className="flex min-w-0 flex-col justify-between rounded-2xl border border-[#0E1120]/10 bg-white p-5 sm:p-6 lg:col-span-5">
            <div>
              <div className="flex items-start justify-between gap-3 border-b border-[#0E1120]/10 pb-4">
                <div className="min-w-0">
                  <div className="font-mono text-[11px] uppercase tracking-wider text-[#64748B]">
                    Stage {String(selectedStage.order).padStart(2, '0')} · {selectedStage.phase}
                  </div>
                  <h3 className="mt-1 font-display text-xl font-semibold text-[#0E1120]">
                    {selectedStage.name}
                  </h3>
                </div>
                <span
                  className={`shrink-0 whitespace-nowrap font-mono text-[11px] font-semibold uppercase tracking-wider ${
                    selectedBehavior.mode === 'manual_approval'
                      ? 'text-[#5B41D9]'
                      : selectedBehavior.mode === 'policy_threshold'
                        ? 'text-[#0F766E]'
                        : 'text-[#334155]'
                  }`}
                >
                  {selectedBehavior.label}
                </span>
              </div>

              <p className="mt-4 text-sm leading-relaxed text-[#334155]">{selectedStage.summary}</p>
              <p className="mt-2 text-xs leading-relaxed text-[#64748B]">
                {selectedBehavior.description}
              </p>
            </div>

            <dl className="mt-5 grid grid-cols-1 gap-3 border-t border-[#0E1120]/10 pt-4 text-xs sm:grid-cols-2">
              <div>
                <dt className="font-mono text-[10px] uppercase tracking-wider text-[#64748B]">
                  Owner
                </dt>
                <dd className="mt-1 font-medium text-[#0E1120]">{selectedStage.ownerAgent}</dd>
              </div>
              <div>
                <dt className="font-mono text-[10px] uppercase tracking-wider text-[#64748B]">
                  Window
                </dt>
                <dd className="mt-1 font-mono font-medium text-[#0F766E]">
                  {selectedStage.durationLabel}
                </dd>
              </div>
              <div className="sm:col-span-2">
                <dt className="font-mono text-[10px] uppercase tracking-wider text-[#64748B]">
                  Output Artifact
                </dt>
                <dd className="mt-1 text-[#334155]">{selectedStage.outputArtifact}</dd>
              </div>
            </dl>
          </div>
        </div>

        {/* Clean hairline 21-Stage Circuit Directory */}
        <div className="mt-14 space-y-5">
          {PIPELINE_PHASES.map((phase) => {
            const stages = PIPELINE_STAGES.filter((s) => s.phaseIndex === phase.index);
            return (
              <div
                key={phase.index}
                className="border-t border-[#0E1120]/12 pt-5"
              >
                <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2.5">
                    <span className="font-mono text-xs font-semibold text-[#5B41D9]">
                      0{phase.index}
                    </span>
                    <span className="font-display text-sm font-semibold text-[#0E1120]">
                      {phase.name}
                    </span>
                  </div>
                  <span className="font-mono text-[11px] text-[#64748B] tabular-nums">
                    {stages.length} stages
                  </span>
                </div>

                {(() => {
                  const gridColsClass =
                    stages.length === 3
                      ? 'grid-cols-2 sm:grid-cols-3 lg:grid-cols-3'
                      : stages.length === 4
                        ? 'grid-cols-2 sm:grid-cols-2 lg:grid-cols-4'
                        : stages.length === 5
                          ? 'grid-cols-2 sm:grid-cols-6 lg:grid-cols-5'
                          : 'grid-cols-2 sm:grid-cols-3 lg:grid-cols-6';
                  return (
                    <div className={`grid gap-2 ${gridColsClass}`}>
                      {stages.map((stage, stageIdx) => {
                        const behavior = getStageGateBehavior(stage, gateModeId);
                        const isSelected = stage.id === selectedStageId;
                        const spanClass =
                          stages.length === 5
                            ? stageIdx < 3
                              ? 'sm:col-span-2 lg:col-span-1'
                              : stageIdx === 4
                                ? 'col-span-2 sm:col-span-3 lg:col-span-1'
                                : 'sm:col-span-3 lg:col-span-1'
                            : stages.length % 2 === 1 && stageIdx === stages.length - 1
                              ? 'col-span-2 sm:col-span-1'
                              : '';
                        return (
                          <button
                            key={stage.id}
                            type="button"
                            onClick={() => setSelectedStageId(stage.id)}
                            aria-label={`Inspect stage ${stage.order}: ${stage.name}`}
                            aria-pressed={isSelected}
                            className={`flex min-h-[88px] min-w-0 cursor-pointer flex-col justify-between rounded-lg border p-3 text-left transition-colors ${spanClass} ${
                              isSelected
                                ? 'border-[#5B41D9] bg-[#5B41D9] text-white'
                                : 'border-[#0E1120]/10 bg-white text-[#0E1120] hover:border-[#0E1120]/30'
                            }`}
                          >
                            <div className="flex items-center justify-between gap-2">
                              <span
                                className={`font-mono text-[10px] tabular-nums ${
                                  isSelected ? 'text-white/80' : 'text-[#64748B]'
                                }`}
                              >
                                {String(stage.order).padStart(2, '0')}
                              </span>
                              {behavior.mode === 'manual_approval' ? (
                                <Lock
                                  className={`h-3 w-3 shrink-0 ${isSelected ? 'text-white' : 'text-[#5B41D9]'}`}
                                />
                              ) : behavior.mode === 'policy_threshold' ? (
                                <ShieldCheck
                                  className={`h-3 w-3 shrink-0 ${isSelected ? 'text-[#2DD4BF]' : 'text-[#0F766E]'}`}
                                />
                              ) : (
                                <CheckCircle2
                                  className={`h-3 w-3 shrink-0 ${isSelected ? 'text-white/80' : 'text-[#94A3B8]'}`}
                                />
                              )}
                            </div>
                            <div className="mt-2.5 text-xs font-medium leading-snug">{stage.name}</div>
                            <div
                              className={`mt-1 truncate font-mono text-[10px] ${
                                isSelected ? 'text-white/80' : 'text-[#64748B]'
                              }`}
                            >
                              {behavior.label}
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  );
                })()}
              </div>
            );
          })}
        </div>

        {/* Live Traceability Chain */}
        <div className="mt-14 rounded-2xl border border-[#0E1120]/10 bg-white p-5 sm:p-7">
          <div className="flex flex-col gap-4 border-b border-[#0E1120]/10 pb-5 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <div className="font-mono text-[11px] uppercase tracking-wider text-[#0F766E]">
                Live Traceability Chain
              </div>
              <h3 className="mt-1 font-display text-xl font-semibold text-[#0E1120]">
                BRD → Jira → FRD → TDD → OpenAPI → Deploy
              </h3>
            </div>
            <div className="relative min-w-0 sm:max-w-full">
              <div
                className="no-scrollbar flex flex-nowrap gap-1.5 overflow-x-auto pb-1 pr-8 sm:flex-wrap sm:pb-0 sm:pr-0"
                role="tablist"
                aria-label="Traceability artifact chain"
              >
                {TRACEABILITY_SAMPLE.map((item, idx) => {
                  const active = item.id === activeTraceId;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setActiveTraceId(item.id)}
                      className={`inline-flex min-h-[40px] shrink-0 cursor-pointer items-center gap-1 whitespace-nowrap rounded-md px-3 py-2 font-mono text-[11px] transition-colors ${
                        active
                          ? 'bg-[#0E1120] text-white'
                          : 'border border-[#0E1120]/12 bg-[#F8FAFC] text-[#475569] hover:border-[#0E1120]/30'
                      }`}
                    >
                      <span>{item.stageLabel}</span>
                      {idx < TRACEABILITY_SAMPLE.length - 1 && (
                        <ArrowRight className="h-3 w-3 opacity-45" />
                      )}
                    </button>
                  );
                })}
              </div>
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-y-0 right-0 w-8 bg-gradient-to-l from-white to-transparent sm:hidden"
              />
            </div>
          </div>

          <div className="mt-6 grid gap-6 lg:grid-cols-12 lg:items-start">
            <div className="min-w-0 lg:col-span-5">
              <div className="font-mono text-xs font-medium text-[#5B41D9]">
                {activeTrace.refId} · {activeTrace.artifactType}
              </div>
              <h4 className="mt-1.5 font-display text-lg font-semibold text-[#0E1120]">
                {activeTrace.title}
              </h4>
              <p className="mt-2.5 text-sm leading-relaxed text-[#475569]">
                {activeTrace.summary}
              </p>
              <div className="mt-4 font-mono text-[11px] font-medium text-[#0F766E]">
                {activeTrace.owner}
              </div>
            </div>

            <div className="min-w-0 overflow-hidden lg:col-span-7">
              <pre className="max-w-full overflow-x-auto rounded-xl bg-[#0B0A12] p-4 font-mono text-[11.5px] leading-relaxed text-[#E2E8F0] sm:p-5 sm:text-xs">
                <code className="block">{activeTrace.snippet}</code>
              </pre>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
