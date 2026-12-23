import { COMPLIANCE_PROFILES, type ComplianceId, type GateModeId } from '../data/sdlcData';

interface PipelineTelemetrySvgProps {
  complianceId: ComplianceId;
  gateModeId: GateModeId;
}

const PHASE_LABELS = ['Intake', 'Spec', 'Design', 'Build', 'Release'];

/**
 * Cerebrium-inspired pure SVG telemetry chart plotting real-time verification readiness,
 * OWASP compliance gate, and automated coverage across all 5 pipeline phases.
 */
export function PipelineTelemetrySvg({ complianceId, gateModeId }: PipelineTelemetrySvgProps) {
  const compliance =
    COMPLIANCE_PROFILES.find((item) => item.id === complianceId) ?? COMPLIANCE_PROFILES[0];

  const gateBoost = gateModeId === 'full_hitl' ? 4 : gateModeId === 'semi_auto' ? 2 : 0;
  const owasp = compliance.owaspMinScore;

  // Derived phase series (deterministic pure computation from props)
  const verificationSeries = [
    Math.min(100, 68 + gateBoost),
    Math.min(100, 79 + gateBoost),
    Math.min(100, 86 + gateBoost),
    Math.min(100, 93 + Math.min(gateBoost, 3)),
    Math.min(100, 96 + Math.min(gateBoost, 4)),
  ];

  const manualSiloBaseline = [42, 48, 55, 62, 71];

  const width = 560;
  const height = 190;
  const padL = 40;
  const padR = 20;
  const padT = 18;
  const padB = 34;
  const innerW = width - padL - padR;
  const innerH = height - padT - padB;

  const toX = (i: number) => padL + (i / (PHASE_LABELS.length - 1)) * innerW;
  const toY = (val: number) => padT + (1 - val / 100) * innerH;

  const linePath = (pts: number[]) =>
    pts.map((v, i) => `${i === 0 ? 'M' : 'L'} ${toX(i).toFixed(1)} ${toY(v).toFixed(1)}`).join(' ');

  const areaPath = `${linePath(verificationSeries)} L ${toX(4).toFixed(1)} ${(padT + innerH).toFixed(1)} L ${toX(0).toFixed(1)} ${(padT + innerH).toFixed(1)} Z`;

  const owaspY = toY(owasp);

  return (
    <div className="flex h-full flex-col justify-between rounded-2xl border border-[#0E1120]/10 bg-white p-5 sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-[#0E1120]/8">
        <div>
          <div className="font-mono text-[11px] uppercase tracking-wider text-[#64748B]">
            Audit &amp; Quality Readiness
          </div>
          <h4 className="font-display text-base font-semibold text-[#0E1120]">
            Continuous Gate Confidence by Phase
          </h4>
        </div>
        <div className="flex items-center gap-4 font-mono text-[11px]">
          <span className="inline-flex items-center gap-1.5 text-[#0E1120]">
            <span className="inline-block h-2 w-2 rounded-full bg-[#7C5CFF]" />
            Neluvi Flow
          </span>
          <span className="inline-flex items-center gap-1.5 text-[#64748B]">
            <span className="inline-block h-2 w-2 rounded-full bg-[#CBD5E1]" />
            Manual Silos
          </span>
        </div>
      </div>

      <svg
        viewBox={`0 0 ${width} ${height}`}
        className="mt-4 block h-auto w-full"
        role="img"
        aria-label={`Readiness chart showing Neluvi reaching ${verificationSeries[4]} percent confidence versus manual silos at 71 percent with ${compliance.name} OWASP threshold ${owasp}`}
      >
        <defs>
          <linearGradient id="neluvi-area-light" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#7C5CFF" stopOpacity="0.24" />
            <stop offset="100%" stopColor="#2DD4BF" stopOpacity="0.02" />
          </linearGradient>
        </defs>

        {/* Horizontal gridlines */}
        {[25, 50, 75, 100].map((tick) => {
          const y = toY(tick);
          return (
            <g key={tick}>
              <line x1={padL} y1={y} x2={width - padR} y2={y} stroke="#E2E8F0" strokeWidth="1" />
              <text
                x={padL - 8}
                y={y + 3.5}
                textAnchor="end"
                fill="#64748B"
                fontSize="9.5"
                fontFamily="JetBrains Mono, monospace"
              >
                {tick}
              </text>
            </g>
          );
        })}

        {/* OWASP threshold reference line */}
        <line
          x1={padL}
          y1={owaspY}
          x2={width - padR}
          y2={owaspY}
          stroke="#0D9488"
          strokeWidth="1.2"
          strokeDasharray="4 4"
          className="animate-flow-dash"
        />
        {(() => {
          const owaspLabel = `${compliance.name} OWASP ${owasp}`;
          const labelW = Math.max(98, owaspLabel.length * 5.8 + 12);
          const rectY = owaspY < padT + 14 ? owaspY + 3 : owaspY - 15;
          const textY = rectY + 9.5;
          return (
            <g>
              <rect
                x={padL + 6}
                y={rectY}
                width={labelW}
                height="13"
                rx="2"
                fill="#FFFFFF"
                fillOpacity="0.96"
              />
              <text
                x={padL + 11}
                y={textY}
                textAnchor="start"
                fill="#0F766E"
                fontSize="9"
                fontWeight="600"
                fontFamily="JetBrains Mono, monospace"
              >
                {owaspLabel}
              </text>
            </g>
          );
        })()}

        {/* Manual baseline */}
        <path
          d={linePath(manualSiloBaseline)}
          fill="none"
          stroke="#94A3B8"
          strokeWidth="1.8"
          strokeDasharray="3 4"
        />

        {/* Neluvi area + line */}
        <path d={areaPath} fill="url(#neluvi-area-light)" />
        <path d={linePath(verificationSeries)} fill="none" stroke="#7C5CFF" strokeWidth="2.4" />

        {/* Phase points & labels */}
        {PHASE_LABELS.map((label, i) => (
          <g key={label}>
            <circle cx={toX(i)} cy={toY(verificationSeries[i])} r="4" fill="#FFFFFF" stroke="#7C5CFF" strokeWidth="2.2" />
            <text
              x={toX(i)}
              y={height - 10}
              textAnchor="middle"
              fill="#475569"
              fontSize="10"
              fontFamily="JetBrains Mono, monospace"
            >
              {label}
            </text>
          </g>
        ))}
      </svg>
    </div>
  );
}
