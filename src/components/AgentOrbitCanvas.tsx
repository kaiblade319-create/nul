import { useMemo, useState } from 'react';
import type { AgentCategoryId, AgentProfile } from '../data/sdlcData';

interface AgentOrbitCanvasProps {
  agents: AgentProfile[];
  activeCategory: AgentCategoryId;
  onSelectAgent: (agent: AgentProfile) => void;
}

const RING_RADIUS: Record<Exclude<AgentCategoryId, 'all'>, number> = {
  discovery: 108,
  quality: 164,
  build: 214,
  operations: 256,
};

const RING_COLOR: Record<Exclude<AgentCategoryId, 'all'>, string> = {
  discovery: '#9E86FF',
  quality: '#2DD4BF',
  build: '#C4B5FD',
  operations: '#38BDF8',
};

/**
 * Cyera-inspired orbital constellation SVG visualizing all 15 specialised AI agents
 * rotating around the Neluvi orchestration core in pure vector code.
 */
export function AgentOrbitCanvas({
  agents,
  activeCategory,
  onSelectAgent,
}: AgentOrbitCanvasProps) {
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  const positioned = useMemo(() => {
    const groups: Record<Exclude<AgentCategoryId, 'all'>, AgentProfile[]> = {
      discovery: [],
      quality: [],
      build: [],
      operations: [],
    };
    agents.forEach((a) => groups[a.category].push(a));

    const result: Array<{
      agent: AgentProfile;
      x: number;
      y: number;
      r: number;
      color: string;
    }> = [];

    (Object.keys(groups) as Exclude<AgentCategoryId, 'all'>[]).forEach((cat, catIdx) => {
      const list = groups[cat];
      const radius = RING_RADIUS[cat];
      const phaseOffset = catIdx * 0.65 - 0.8;
      list.forEach((agent, idx) => {
        const angle = phaseOffset + (idx / list.length) * Math.PI * 2;
        result.push({
          agent,
          x: 310 + Math.cos(angle) * radius,
          y: 310 + Math.sin(angle) * radius,
          r: radius,
          color: RING_COLOR[cat],
        });
      });
    });

    return result;
  }, [agents]);

  const hoveredItem = positioned.find((item) => item.agent.id === hoveredId) ?? null;

  return (
    <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-[#0B0D16] p-3.5 sm:p-6">
      <div className="mb-2 flex flex-wrap items-center justify-between gap-1 font-mono text-[11px] text-[#94A3B8] sm:text-xs">
        <span>Orbital Swarm Map · 15 Agents</span>
        <span className="text-[#2DD4BF]">Tap node to inspect</span>
      </div>

      <svg
        viewBox="0 0 620 620"
        className="w-full max-w-[540px] mx-auto block"
        role="img"
        aria-label="Interactive orbital map of all 15 specialised AI agents grouped in four concentric rings"
      >
        <defs>
          <radialGradient id="neluvi-orbit-glow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#7C5CFF" stopOpacity="0.28" />
            <stop offset="55%" stopColor="#2DD4BF" stopOpacity="0.06" />
            <stop offset="100%" stopColor="#0B0D16" stopOpacity="0" />
          </radialGradient>
        </defs>

        <circle cx="310" cy="310" r="290" fill="url(#neluvi-orbit-glow)" />

        {/* Crosshair radar axes */}
        <line x1="30" y1="310" x2="590" y2="310" stroke="rgba(255,255,255,0.06)" strokeWidth="1" />
        <line x1="310" y1="30" x2="310" y2="590" stroke="rgba(255,255,255,0.06)" strokeWidth="1" />

        {/* Concentric orbital tracks */}
        {(Object.keys(RING_RADIUS) as Exclude<AgentCategoryId, 'all'>[]).map((cat) => {
          const isMatch = activeCategory === 'all' || activeCategory === cat;
          return (
            <circle
              key={cat}
              cx="310"
              cy="310"
              r={RING_RADIUS[cat]}
              fill="none"
              stroke={isMatch ? RING_COLOR[cat] : 'rgba(255,255,255,0.08)'}
              strokeOpacity={isMatch ? 0.34 : 0.25}
              strokeDasharray="4 6"
              strokeWidth={isMatch ? 1.2 : 0.8}
              className={isMatch ? 'animate-flow-dash' : ''}
            />
          );
        })}

        {/* Connection lines from active or hovered nodes to core */}
        {positioned.map(({ agent, x, y, color }) => {
          const active = activeCategory === 'all' || activeCategory === agent.category;
          const hovered = hoveredId === agent.id;
          if (!hovered && activeCategory === 'all') return null;
          if (!active && !hovered) return null;
          return (
            <line
              key={`line-${agent.id}`}
              x1="310"
              y1="310"
              x2={x}
              y2={y}
              stroke={color}
              strokeOpacity={hovered ? 0.85 : 0.28}
              strokeWidth={hovered ? 1.6 : 1}
            />
          );
        })}

        {/* Core Neluvi Hub */}
        <circle
          cx="310"
          cy="310"
          r="52"
          fill="#111322"
          stroke="#7C5CFF"
          strokeWidth="1.5"
        />
        <text
          x="310"
          y="306"
          textAnchor="middle"
          fill="#FFFFFF"
          fontSize="13"
          fontWeight="600"
          fontFamily="Bricolage Grotesque, sans-serif"
        >
          Neluvi
        </text>
        <text
          x="310"
          y="324"
          textAnchor="middle"
          fill="#2DD4BF"
          fontSize="9.5"
          fontFamily="JetBrains Mono, monospace"
        >
          15 Agents
        </text>

        {/* Agent nodes */}
        {positioned.map(({ agent, x, y, color }) => {
          const isMatch = activeCategory === 'all' || activeCategory === agent.category;
          const hovered = hoveredId === agent.id;
          return (
            <g
              key={agent.id}
              transform={`translate(${x}, ${y})`}
              className="cursor-pointer focus-visible:outline-none"
              onMouseEnter={() => setHoveredId(agent.id)}
              onMouseLeave={() => setHoveredId(null)}
              onFocus={() => setHoveredId(agent.id)}
              onBlur={() => setHoveredId(null)}
              onClick={() => onSelectAgent(agent)}
              role="button"
              tabIndex={0}
              aria-label={`Open ${agent.name} details`}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  onSelectAgent(agent);
                }
              }}
            >
              {/* Generous invisible hit area for accurate mobile/tablet taps */}
              <circle r="28" fill="transparent" />
              <circle
                r={hovered ? 21 : 16}
                fill={hovered ? '#1B1E36' : '#0E101C'}
                stroke={color}
                strokeWidth={hovered ? 2 : 1.3}
                opacity={isMatch ? 1 : 0.28}
              />
              <text
                y="3.8"
                textAnchor="middle"
                fill={isMatch ? '#F8FAFC' : '#94A3B8'}
                fontSize="10.5"
                fontFamily="JetBrains Mono, monospace"
                fontWeight="600"
              >
                {agent.index}
              </text>
            </g>
          );
        })}
      </svg>

      {/* Live node readout bar */}
      <div className="mt-3 flex min-h-[54px] items-center justify-between gap-4 border-t border-white/10 pt-3 text-xs">
        {hoveredItem ? (
          <>
            <div className="min-w-0">
              <span className="mr-2 font-mono text-[#9E86FF] tabular-nums">{hoveredItem.agent.index}</span>
              <span className="font-semibold text-white">{hoveredItem.agent.name}</span>
              <p className="mt-0.5 line-clamp-1 text-[#94A3B8]">
                {hoveredItem.agent.shortDescription}
              </p>
            </div>
            <span className="shrink-0 whitespace-nowrap font-mono text-[#2DD4BF]">
              Inspect →
            </span>
          </>
        ) : (
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1 font-mono text-[10.5px] text-[#CBD5E1] sm:text-[11px]">
            <span><strong className="text-[#9E86FF]">●</strong> Discovery</span>
            <span><strong className="text-[#2DD4BF]">●</strong> Quality</span>
            <span><strong className="text-[#C4B5FD]">●</strong> Build</span>
            <span><strong className="text-[#38BDF8]">●</strong> Operations</span>
          </div>
        )}
      </div>
    </div>
  );
}
