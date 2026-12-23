import { ArrowRight, Search, X } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { createPortal } from 'react-dom';
import { AGENT_PLAIN_SUMMARY } from '../data/plainContent';
import {
  AGENT_CATEGORIES,
  AGENTS,
  type AgentCategoryId,
  type AgentProfile,
} from '../data/sdlcData';
import { filterAgents } from '../utils/sdlcEngine';
import { AgentOrbitCanvas } from './AgentOrbitCanvas';
import { ScrollReveal } from './MotionPrimitives';

/**
 * Interactive 15-agent swarm constellation + searchable directory
 * showing clear, results-focused descriptions and slide-over details.
 */
export function AgentsSection() {
  const [category, setCategory] = useState<AgentCategoryId>('all');
  const [query, setQuery] = useState('');
  const [selectedAgent, setSelectedAgent] = useState<AgentProfile | null>(null);

  const visibleAgents = useMemo(() => filterAgents(category, query, AGENTS), [category, query]);

  useEffect(() => {
    if (!selectedAgent) {
      return;
    }
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setSelectedAgent(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedAgent]);

  return (
    <section id="agents" className="scroll-mt-16 bg-[#F6F7FB] py-16 text-[#0E1120] sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
          {/* Dark inset orbital swarm radar */}
          <ScrollReveal direction="left" className="min-w-0 lg:col-span-6">
            <div className="rounded-2xl shadow-2xl shadow-[#0E1120]/14">
              <AgentOrbitCanvas
                agents={AGENTS}
                activeCategory={category}
                onSelectAgent={setSelectedAgent}
              />
            </div>
          </ScrollReveal>

          <ScrollReveal direction="right" delay={80} className="flex min-w-0 flex-col lg:col-span-6 lg:justify-center lg:pl-6">
            <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#5B41D9]">
              • The Swarm
            </div>
            <h2 className="mt-3 text-balance font-display text-[32px] font-medium leading-[1.08] tracking-[-0.03em] text-[#0E1120] sm:text-4xl lg:text-[42px]">
              Browse the{' '}
              <span className="font-editorial-italic font-normal text-[#6D4AFF]">Specialist Roster</span>
            </h2>
            <p className="mt-4 max-w-xl text-[15px] leading-relaxed text-[#475569] sm:text-base">
              Each agent has a defined scope, specialised prompts, and structured output. No agent
              does everything — and that&apos;s the point.
            </p>

            {/* Filter tabs */}
            <div
              className="mt-6 flex flex-wrap gap-1.5 sm:mt-7"
              role="tablist"
              aria-label="Filter AI agents by specialty"
            >
              {AGENT_CATEGORIES.map((cat) => {
                const active = cat.id === category;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setCategory(cat.id)}
                    className={`btn-tactile inline-flex min-h-[40px] shrink-0 cursor-pointer items-center whitespace-nowrap rounded-md px-3 py-2 text-xs font-medium ${
                      active
                        ? 'bg-[#0E1120] text-white'
                        : 'border border-[#0E1120]/14 bg-white text-[#334155] hover:border-[#0E1120]/35'
                    }`}
                  >
                    {cat.label}
                  </button>
                );
              })}
            </div>

            {/* Search */}
            <div className="relative mt-4 max-w-md">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#64748B]" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search agents, outputs, or specs..."
                aria-label="Search agents"
                className="min-h-[44px] w-full rounded-md border border-[#0E1120]/15 bg-white py-2.5 pl-9 pr-10 text-sm text-[#0E1120] placeholder-[#64748B] transition-colors focus:border-[#5B41D9] focus:outline-none"
              />
              {query.length > 0 && (
                <button
                  type="button"
                  onClick={() => setQuery('')}
                  aria-label="Clear search"
                  className="absolute right-1.5 top-1/2 inline-flex h-8 w-8 -translate-y-1/2 cursor-pointer items-center justify-center rounded text-[#64748B] transition-colors hover:bg-[#F1F5F9] hover:text-[#0E1120]"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              )}
            </div>

            <div className="mt-3 font-mono text-[11px] text-[#64748B] tabular-nums">
              Showing {visibleAgents.length} of {AGENTS.length} agents
            </div>

            <div className="mt-6 grid max-w-md grid-cols-2 gap-x-6 gap-y-3 border-t border-[#0E1120]/10 pt-5 sm:grid-cols-4 lg:max-w-lg">
              {AGENT_CATEGORIES.filter((cat) => cat.id !== 'all').map((cat) => {
                const count = AGENTS.filter((a) => a.category === cat.id).length;
                const active = cat.id === category;
                return (
                  <div key={cat.id}>
                    <div className={`font-display text-xl font-medium tabular-nums ${active ? 'text-[#5B41D9]' : 'text-[#0E1120]'}`}>
                      {count}
                    </div>
                    <div className="font-mono text-[10px] uppercase leading-tight tracking-wider text-[#64748B]">
                      {cat.label.split(' ')[0]}
                    </div>
                  </div>
                );
              })}
            </div>
          </ScrollReveal>
        </div>

        {/* Open 2-column horizontal hairline rows with arrows */}
        {visibleAgents.length === 0 ? (
          <div className="mt-14 border-y border-[#0E1120]/12 py-12 text-center">
            <p className="text-sm text-[#475569]">No agents match your current filter.</p>
            <button
              type="button"
              onClick={() => {
                setCategory('all');
                setQuery('');
              }}
              className="mt-3 cursor-pointer text-xs font-semibold text-[#5B41D9] hover:text-[#0E1120]"
            >
              Reset filters
            </button>
          </div>
        ) : (
          <div className="mt-12 grid grid-cols-1 gap-x-8 border-t border-[#0E1120]/14 sm:mt-16 md:grid-cols-2 lg:gap-x-12">
            {visibleAgents.map((agent) => {
              const plain = AGENT_PLAIN_SUMMARY[agent.id];
              return (
                <button
                  key={agent.id}
                  type="button"
                  onClick={() => setSelectedAgent(agent)}
                  aria-label={`View details for ${agent.name}`}
                  className="group flex w-full cursor-pointer items-start justify-between gap-4 border-b border-[#0E1120]/12 py-5 text-left transition-colors duration-200 hover:border-[#5B41D9]"
                >
                  <div className="flex min-w-0 flex-1 items-start gap-2.5 transition-transform duration-200 group-hover:translate-x-1">
                    <span className="mt-1 w-5 shrink-0 font-mono text-xs text-[#5B41D9] tabular-nums">
                      {agent.index}
                    </span>
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
                        <span className="font-display text-lg font-medium leading-snug text-[#0E1120] transition-colors group-hover:text-[#5B41D9]">
                          {agent.name}
                        </span>
                        {plain && (
                          <span className="inline-flex items-baseline gap-1.5 font-mono text-[10px] uppercase tracking-wider text-[#0F766E]">
                            <span className="hidden text-[#94A3B8] sm:inline" aria-hidden="true">·</span>
                            <span>{plain.role}</span>
                          </span>
                        )}
                        {agent.optional && (
                          <span className="font-mono text-[10px] uppercase tracking-wider text-[#64748B]">
                            Optional
                          </span>
                        )}
                      </div>
                      <p className="mt-1.5 text-sm leading-relaxed text-[#475569]">
                        {plain ? plain.plain : agent.shortDescription}
                      </p>
                    </div>
                  </div>
                  <ArrowRight className="mt-1.5 h-4 w-4 shrink-0 text-[#64748B] transition-[transform,color] duration-200 group-hover:translate-x-1.5 group-hover:text-[#5B41D9]" />
                </button>
              );
            })}
          </div>
        )}
      </div>

      {/* Accessible dark slide-over inspector drawer */}
      {selectedAgent &&
        createPortal(
          <div
            className="fixed inset-0 z-[60] flex justify-end bg-black/70 backdrop-blur-xs"
            onClick={() => setSelectedAgent(null)}
            role="dialog"
            aria-modal="true"
            aria-labelledby="agent-drawer-title"
          >
            <div
              className="animate-page-enter flex h-full w-full max-w-md flex-col justify-between overflow-y-auto border-l border-white/12 bg-[#0E0D18] p-6 text-[#F4F5F9] sm:p-7"
              onClick={(e) => e.stopPropagation()}
            >
              <div>
                <div className="flex items-start justify-between gap-4 border-b border-white/10 pb-4">
                  <div>
                    <div className="font-mono text-xs text-[#9E86FF]">
                      Agent {selectedAgent.index} · {selectedAgent.categoryLabel}
                    </div>
                    <h3
                      id="agent-drawer-title"
                      className="mt-1 font-display text-2xl font-semibold text-white"
                    >
                      {selectedAgent.name}
                    </h3>
                  </div>
                  <button
                    type="button"
                    onClick={() => setSelectedAgent(null)}
                    aria-label="Close agent details"
                    className="btn-tactile inline-flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-md border border-white/15 text-[#CBD5E1] hover:bg-white/10"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>

                {AGENT_PLAIN_SUMMARY[selectedAgent.id] && (
                  <div className="mt-5 rounded-xl border border-[#2DD4BF]/25 bg-[#2DD4BF]/8 p-4">
                    <div className="font-mono text-[10px] uppercase tracking-wider text-[#2DD4BF]">
                      {AGENT_PLAIN_SUMMARY[selectedAgent.id].role}
                    </div>
                    <p className="mt-1.5 text-sm leading-relaxed text-[#E2E8F0]">
                      {AGENT_PLAIN_SUMMARY[selectedAgent.id].plain}
                    </p>
                  </div>
                )}

                <p className="mt-5 text-sm leading-relaxed text-[#CBD5E1]">
                  {selectedAgent.shortDescription}
                </p>

                <dl className="mt-6 space-y-5 text-sm">
                  <div className="border-t border-white/10 pt-4">
                    <dt className="font-mono text-[11px] uppercase tracking-wider text-[#94A3B8]">
                      Operational Scope
                    </dt>
                    <dd className="mt-1.5 leading-relaxed text-[#E2E8F0]">{selectedAgent.scope}</dd>
                  </div>
                  <div className="border-t border-white/10 pt-4">
                    <dt className="font-mono text-[11px] uppercase tracking-wider text-[#94A3B8]">
                      Input Artifact
                    </dt>
                    <dd className="mt-1.5 text-[#E2E8F0]">{selectedAgent.input}</dd>
                  </div>
                  <div className="border-t border-white/10 pt-4">
                    <dt className="font-mono text-[11px] uppercase tracking-wider text-[#94A3B8]">
                      Output Artifact
                    </dt>
                    <dd className="mt-1.5 text-[#E2E8F0]">{selectedAgent.output}</dd>
                  </div>
                  <div className="border-t border-white/10 pt-4">
                    <dt className="font-mono text-[11px] uppercase tracking-wider text-[#2DD4BF]">
                      Guardrail Policy
                    </dt>
                    <dd className="mt-1.5 font-medium text-white">{selectedAgent.guardrail}</dd>
                  </div>
                </dl>
              </div>

              <button
                type="button"
                onClick={() => setSelectedAgent(null)}
                className="btn-tactile mt-8 min-h-[44px] w-full cursor-pointer rounded-md border border-white/15 bg-white/[0.04] py-2.5 text-sm font-medium text-white hover:bg-white/[0.09]"
              >
                Close Inspector
              </button>
            </div>
          </div>,
          document.body,
        )}
    </section>
  );
}
