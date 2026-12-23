import { Pause, Play, RotateCcw } from 'lucide-react';
import { useEffect, useState } from 'react';
import type { GateModeId } from '../data/sdlcData';

interface LogEntry {
  step: string;
  agent: string;
  message: string;
  metric: string;
  accent: 'mint' | 'violet' | 'slate';
}

const RUN_LOGS: LogEntry[] = [
  { step: '01', agent: 'brd-quality', message: 'Scored BRD on 10 criteria', metric: '84/100 PASS', accent: 'mint' },
  { step: '02', agent: 'analyst', message: 'Decomposed Jira epics & stories', metric: '18 stories', accent: 'violet' },
  { step: '03', agent: 'frd + judge', message: 'FRD generated & ambiguity audited', metric: 'PASS', accent: 'mint' },
  { step: '04', agent: 'tdd + critic', message: 'Pre-code tests reviewed adversarially', metric: '4,294+ cases', accent: 'mint' },
  { step: '05', agent: 'swagger-spec', message: 'Compiled OpenAPI 3.0 schemas', metric: '192 routes', accent: 'violet' },
  { step: '06', agent: 'phase-coder', message: 'Implemented modules across phases', metric: '0 lint errors', accent: 'slate' },
  { step: '07', agent: 'quality-qa', message: 'Sandbox suite & OWASP checks', metric: '0 failures', accent: 'mint' },
  { step: '08', agent: 'devops + deploy', message: 'Docker + Helm manifest staged', metric: 'READY', accent: 'violet' },
];

interface LiveTerminalProps {
  gateModeId: GateModeId;
}

/**
 * Cerebrium-inspired pure-code live execution terminal streaming the Neluvi SDLC run.
 */
export function LiveTerminal({ gateModeId }: LiveTerminalProps) {
  const [visibleCount, setVisibleCount] = useState(RUN_LOGS.length);
  const [running, setRunning] = useState(false);

  useEffect(() => {
    if (!running) {
      return;
    }
    if (visibleCount >= RUN_LOGS.length) {
      setRunning(false);
      return;
    }
    const timer = window.setTimeout(() => {
      setVisibleCount((prev) => prev + 1);
    }, 520);
    return () => window.clearTimeout(timer);
  }, [running, visibleCount]);

  const progress = Math.round((visibleCount / RUN_LOGS.length) * 100);
  const filledBars = Math.round((progress / 100) * 24);
  const progressBar = `${'█'.repeat(filledBars)}${'░'.repeat(24 - filledBars)}`;

  const handleReplay = () => {
    setVisibleCount(1);
    setRunning(true);
  };

  const gateFlag =
    gateModeId === 'full_hitl'
      ? '--gates=full-hitl'
      : gateModeId === 'semi_auto'
        ? '--gates=semi-auto'
        : '--gates=full-auto';

  return (
    <div className="rounded-xl border border-white/10 bg-[#0B0D16] overflow-hidden">
      <div className="flex items-center justify-between gap-2.5 border-b border-white/10 bg-[#0E111D] px-3.5 py-2.5 sm:gap-3 sm:px-4 sm:py-3">
        <div className="flex min-w-0 flex-1 items-center gap-2 font-mono text-[11px] text-[#94A3B8] sm:text-xs">
          <span className="shrink-0 text-[#2DD4BF]">$</span>
          <span className="truncate">neluvi run payment-brd.pdf {gateFlag}</span>
        </div>

        <div className="flex shrink-0 items-center gap-1.5">
          {running ? (
            <button
              type="button"
              onClick={() => setRunning(false)}
              aria-label="Pause pipeline replay"
              className="inline-flex min-h-[38px] cursor-pointer items-center gap-1.5 rounded bg-white/10 px-3 py-1.5 font-mono text-[11px] text-[#E2E8F0] transition-colors hover:bg-white/20"
            >
              <Pause className="h-3.5 w-3.5" />
              Pause
            </button>
          ) : (
            <button
              type="button"
              onClick={handleReplay}
              aria-label="Replay pipeline execution"
              className="inline-flex min-h-[38px] cursor-pointer items-center gap-1.5 rounded border border-[#7C5CFF]/45 bg-[#7C5CFF]/25 px-3 py-1.5 font-mono text-[11px] text-[#E2E8F0] transition-colors hover:bg-[#7C5CFF]/40"
            >
              {visibleCount < RUN_LOGS.length ? (
                <Play className="h-3.5 w-3.5" />
              ) : (
                <RotateCcw className="h-3.5 w-3.5" />
              )}
              {visibleCount < RUN_LOGS.length ? 'Resume' : 'Replay Run'}
            </button>
          )}
        </div>
      </div>

      <div className="min-h-[250px] space-y-2 p-3.5 font-mono text-[11.5px] leading-relaxed sm:min-h-[270px] sm:space-y-1.5 sm:p-5 sm:text-[12px]">
        {RUN_LOGS.slice(0, visibleCount).map((entry) => (
          <div
            key={entry.step}
            className="rounded-lg border border-white/[0.04] bg-white/[0.02] px-2.5 py-1.5 sm:grid sm:grid-cols-[26px_126px_1fr_auto] sm:items-baseline sm:gap-2.5 sm:rounded-none sm:border-0 sm:bg-transparent sm:p-0"
          >
            <div className="flex items-baseline justify-between gap-2 sm:contents">
              <div className="flex min-w-0 items-baseline gap-2 sm:contents">
                <span className="shrink-0 text-[#94A3B8] tabular-nums">{entry.step}</span>
                <span className="truncate text-[#9E86FF]">{entry.agent}</span>
              </div>
              <span
                className={`shrink-0 whitespace-nowrap text-right text-[10.5px] tabular-nums sm:order-last sm:text-[12px] ${
                  entry.accent === 'mint'
                    ? 'text-[#2DD4BF]'
                    : entry.accent === 'violet'
                      ? 'text-[#C4B5FD]'
                      : 'text-[#E2E8F0]'
                }`}
              >
                {entry.metric}
              </span>
            </div>
            <div className="mt-0.5 pl-6 text-[#CBD5E1] sm:mt-0 sm:truncate sm:pl-0">
              {entry.message}
            </div>
          </div>
        ))}

        {running && (
          <div className="flex items-center gap-1.5 pt-1 text-[#94A3B8]">
            <span>executing next agent</span>
            <span className="animate-blink-cursor inline-block h-3.5 w-2 bg-[#2DD4BF]" />
          </div>
        )}

        <div className="mt-4 space-y-2 border-t border-white/10 pt-4 text-[11px] sm:flex sm:flex-wrap sm:items-center sm:justify-between sm:gap-2 sm:space-y-0">
          <div className="flex items-center justify-between gap-3 sm:justify-start">
            <span className="text-[#94A3B8]">
              <span className="hidden sm:inline">Pipeline [{progressBar}] </span>
              <span className="sm:hidden">Progress </span>
              <strong className="text-white tabular-nums">{progress}%</strong>
            </span>
            <span className="text-[#2DD4BF] tabular-nums sm:hidden">
              {gateModeId === 'full_hitl'
                ? '8+ HITL gates'
                : gateModeId === 'semi_auto'
                  ? 'Critical gates'
                  : 'Auto-threshold'}
            </span>
          </div>
          <div className="h-1.5 w-full overflow-hidden rounded-full bg-white/10 sm:hidden">
            <div
              className="h-full w-full origin-left rounded-full bg-gradient-to-r from-[#7C5CFF] to-[#2DD4BF] transition-transform duration-300"
              style={{ transform: `scaleX(${progress / 100})` }}
            />
          </div>
          <span className="hidden tabular-nums text-[#2DD4BF] sm:inline">
            {gateModeId === 'full_hitl'
              ? '8+ HITL checkpoints armed'
              : gateModeId === 'semi_auto'
                ? 'Critical gates armed'
                : 'Auto-threshold mode'}
          </span>
        </div>
      </div>
    </div>
  );
}
