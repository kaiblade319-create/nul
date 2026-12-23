import { ArrowRight } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { ISO_CHAPTER_TARGETS, IsometricSwarmCanvas } from '../components/IsometricSwarmCanvas';
import { PageIntroBanner, ScrollReveal } from '../components/MotionPrimitives';
import { PipelineSection } from '../components/PipelineSection';
import type { ComplianceId, GateModeId } from '../data/sdlcData';
import type { PageRoute } from '../utils/router';

interface PipelinePageProps {
  gateModeId: GateModeId;
  onGateModeChange: (id: GateModeId) => void;
  complianceId: ComplianceId;
  onNavigate: (route: PageRoute) => void;
}

const STORY_CHAPTERS = [
  {
    id: 'intake',
    num: '01',
    kicker: 'Intake & Quality Gate',
    title: 'It starts with your',
    accentWord: 'BRD.',
    description:
      'BRD Quality Agent scores incoming requirements on 10 criteria (0–100) and blocks downstream spend automatically if clarity falls below 60.',
    plainHint: 'No confusing briefs allowed—missing details are flagged before work begins.',
    metric: 'Score ≥ 60 Gate',
  },
  {
    id: 'spec',
    num: '02',
    kicker: 'Backlog & Specification',
    title: 'Stories audited before',
    accentWord: 'code.',
    description:
      'Analyst Agent decomposes epics into Jira-ready stories; FRD Agent authors structured specs; Judge Agent checks completeness and ambiguity with pass/fail verdicts.',
    plainHint: 'Every business goal is turned into clear tasks and double-checked.',
    metric: '100% ID Traceability',
  },
  {
    id: 'tdd',
    num: '03',
    kicker: 'Adversarial Verification',
    title: 'Tests written before',
    accentWord: 'implementation.',
    description:
      'TDD Agent authors unit, integration, and E2E specifications upfront while Critic Agent adversarially reviews coverage gaps and edge cases.',
    plainHint: 'The grading checklist is written first so nothing slips through later.',
    metric: '4,294+ Tests · 0 Failures',
  },
  {
    id: 'contract',
    num: '04',
    kicker: 'Design & Contracts',
    title: 'Typed contracts drive every',
    accentWord: 'phase.',
    description:
      'Swagger Spec Agent emits validated OpenAPI 3.0 schemas, optional UI Workflow Agent produces screen flows, and Phase Planner sequences delivery.',
    plainHint: 'Screens and servers agree on exact data rules before building starts.',
    metric: '192 API Endpoints',
  },
  {
    id: 'build',
    num: '05',
    kicker: 'Autonomous Build & QA',
    title: 'Hardened modules verified in',
    accentWord: 'sandbox.',
    description:
      'Phase Coder Agent builds strictly against Swagger and TDD contracts; Quality Agent enforces static analysis, OWASP scoring, and sandbox execution.',
    plainHint: 'Code is written in small chunks and crash-tested in a locked sandbox.',
    metric: '9 Compliance Profiles',
  },
  {
    id: 'release',
    num: '06',
    kicker: 'Release & Rollback',
    title: 'Ship multi-cloud with',
    accentWord: 'confidence.',
    description:
      'DevOps Agent generates Docker + Helm manifests; Infra Advisor sizes clusters; Deploy Agent promotes to AKS, EKS, GKE, or On-Premise with rollback triggers.',
    plainHint: 'Your app launches safely with an automatic undo button ready.',
    metric: '8+ HITL Checkpoints',
  },
];

export function PipelinePage({
  gateModeId,
  onGateModeChange,
  complianceId,
  onNavigate,
}: PipelinePageProps) {
  const [activeChapterId, setActiveChapterId] = useState<string>('overview');
  const chapterRefs = useRef<Record<string, HTMLDivElement | null>>({});
  const scrollLockRef = useRef<number | null>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (scrollLockRef.current !== null) return;
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]) {
          const chId = visible[0].target.getAttribute('data-chapter-id');
          if (chId) setActiveChapterId(chId);
        }
      },
      { rootMargin: '-28% 0px -38% 0px', threshold: [0.15, 0.4, 0.7] },
    );

    Object.values(chapterRefs.current).forEach((el) => {
      if (el) observer.observe(el);
    });

    return () => {
      observer.disconnect();
      if (scrollLockRef.current !== null) window.clearTimeout(scrollLockRef.current);
    };
  }, []);

  const jumpToChapter = (id: string) => {
    if (scrollLockRef.current !== null) window.clearTimeout(scrollLockRef.current);
    scrollLockRef.current = window.setTimeout(() => {
      scrollLockRef.current = null;
    }, 750);

    setActiveChapterId(id);
    if (id === 'overview') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    const target = chapterRefs.current[id];
    if (target) target.scrollIntoView({ behavior: 'smooth', block: 'center' });
  };

  return (
    <div>
      <PageIntroBanner
        kicker="Interactive Pipeline Tour"
        title="How ideas become"
        accentWord="live software."
        subtitle="Scroll through the 6-chapter 3D walkthrough below, replay a live terminal run, or inspect any of the 21 automated delivery stages."
        plainNote="Every box you see is a quality checkpoint that keeps your software clear, tested, and ready to launch."
      />

      {/* Pinned Rasa Mantle-style Interactive Isometric 3D Scrollytelling Theater */}
      <section className="bg-[#0B0A12] pb-16 text-[#F4F5F9] sm:pb-20">
        <div id="swarm-story" className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-4 flex flex-col gap-3 border-b border-white/10 pb-3 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between">
            <span className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-[#94A3B8] sm:text-[11px]">
              06 Chapters · 21 Stages · 15 Agents
            </span>
            <div className="relative min-w-0 sm:max-w-full">
              <div
                className="no-scrollbar flex flex-nowrap gap-1.5 overflow-x-auto pb-0.5 pr-8 sm:flex-wrap sm:pr-0"
                role="tablist"
                aria-label="Architecture story chapters"
              >
                {ISO_CHAPTER_TARGETS.map((target) => {
                  const active = activeChapterId === target.id;
                  return (
                    <button
                      key={target.id}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => jumpToChapter(target.id)}
                      className={`btn-tactile inline-flex min-h-[38px] shrink-0 cursor-pointer items-center whitespace-nowrap rounded px-3 py-2 font-mono text-[10px] uppercase tracking-wider ${
                        active
                          ? 'bg-[#7C5CFF] text-white'
                          : 'border border-white/10 bg-white/[0.03] text-[#CBD5E1] hover:bg-white/10 hover:text-white lg:border-0 lg:bg-transparent'
                      }`}
                    >
                      {target.label}
                    </button>
                  );
                })}
              </div>
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-y-0 right-0 w-8 bg-gradient-to-l from-[#0B0A12] to-transparent sm:hidden"
              />
            </div>
          </div>

          <div className="grid gap-6 sm:gap-8 lg:grid-cols-12 lg:items-start lg:gap-10">
            <div className="order-2 space-y-3 lg:order-1 lg:col-span-5 lg:space-y-6 lg:py-8">
              {STORY_CHAPTERS.map((chapter) => {
                const active = activeChapterId === chapter.id;
                return (
                  <div
                    key={chapter.id}
                    data-chapter-id={chapter.id}
                    role="button"
                    tabIndex={0}
                    aria-pressed={active}
                    ref={(el) => {
                      chapterRefs.current[chapter.id] = el;
                    }}
                    onClick={() => setActiveChapterId(chapter.id)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        setActiveChapterId(chapter.id);
                      }
                    }}
                    className={`cursor-pointer rounded-xl border p-4 transition-[border-color,background-color,opacity] duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2DD4BF] lg:rounded-none lg:border-0 lg:border-b lg:border-white/10 lg:bg-transparent lg:px-0 lg:py-8 ${
                      active
                        ? 'border-[#7C5CFF]/60 bg-white/[0.05] opacity-100'
                        : 'border-white/10 bg-white/[0.02] opacity-90 hover:opacity-100 lg:opacity-60 lg:hover:opacity-90'
                    }`}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[10.5px] uppercase tracking-[0.12em] sm:text-[11px] sm:tracking-[0.14em]">
                      <span className={active ? 'text-[#2DD4BF]' : 'text-[#94A3B8]'}>
                        {chapter.num} · {chapter.kicker}
                      </span>
                      <span className="text-[#9E86FF] tabular-nums">{chapter.metric}</span>
                    </div>
                    <h2 className="mt-2.5 font-display text-2xl font-medium leading-[1.12] tracking-tight text-white sm:mt-3 sm:text-[34px]">
                      {chapter.title}{' '}
                      <span className="font-editorial-italic font-normal text-[#9E86FF]">
                        {chapter.accentWord}
                      </span>
                    </h2>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#CBD5E1] sm:mt-3 sm:text-[15px] lg:text-[#94A3B8]">
                      {chapter.description}
                    </p>
                    <p className="mt-2.5 font-mono text-[11px] text-[#2DD4BF]/90 sm:mt-3">
                      {chapter.plainHint}
                    </p>
                  </div>
                );
              })}
            </div>

            <div className="order-1 lg:sticky lg:top-24 lg:order-2 lg:col-span-7">
              <div className="rounded-2xl border border-white/10 bg-[#0E0D18]/80 p-1.5 shadow-2xl shadow-black/50 sm:p-2">
                <IsometricSwarmCanvas
                  activeChapterId={activeChapterId}
                  compact
                  onSelectNode={(nodeId) => {
                    if (nodeId === 'brd' || nodeId === 'analyst') setActiveChapterId('intake');
                    else if (nodeId === 'frd') setActiveChapterId('spec');
                    else if (nodeId === 'tdd') setActiveChapterId('tdd');
                    else if (nodeId === 'swagger') setActiveChapterId('contract');
                    else if (nodeId === 'coder') setActiveChapterId('build');
                    else if (nodeId === 'deploy') setActiveChapterId('release');
                    else setActiveChapterId('overview');
                  }}
                />
                <div className="flex flex-wrap items-center justify-between gap-2 border-t border-white/8 px-3 py-2 font-mono text-[10.5px] text-[#94A3B8]">
                  <span>Tap a node or chapter</span>
                  <span className="text-[#2DD4BF]">
                    {ISO_CHAPTER_TARGETS.find((c) => c.id === activeChapterId)?.label ?? 'Full Swarm'}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Rounded light transition into full interactive 21-stage Pipeline section */}
      <div className="relative z-10 -mt-8 rounded-t-[28px] bg-[#F6F7FB] pt-4 sm:rounded-t-[36px]">
        <PipelineSection
          gateModeId={gateModeId}
          onGateModeChange={onGateModeChange}
          complianceId={complianceId}
        />

        {/* Next Page CTA */}
        <ScrollReveal>
          <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-4 px-4 py-12 sm:flex-row sm:items-center sm:px-6 sm:py-14 lg:px-8">
            <div>
              <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#5B41D9]">
                Next Stop
              </div>
              <h3 className="mt-1 font-display text-2xl font-semibold text-[#0E1120]">
                Want to meet the 15 AI teammates behind these stages?
              </h3>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('/agents')}
              className="btn-tactile group inline-flex min-h-[44px] shrink-0 cursor-pointer items-center gap-2 whitespace-nowrap rounded-md bg-[#0E1120] px-5 py-3 text-xs font-semibold text-white hover:bg-[#5B41D9]"
            >
              Meet the 15 Agents
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </button>
          </div>
        </ScrollReveal>
      </div>
    </div>
  );
}
