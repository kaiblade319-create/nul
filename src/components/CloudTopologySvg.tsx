import type { CloudTargetId } from '../data/sdlcData';

interface CloudTopologySvgProps {
  activeCloudId: CloudTargetId;
  owaspScore: number;
  complianceName: string;
}

const TARGET_NODES: { id: CloudTargetId; label: string; x: number; y: number }[] = [
  { id: 'aks', label: 'Azure AKS', x: 75, y: 215 },
  { id: 'eks', label: 'AWS EKS', x: 185, y: 215 },
  { id: 'gke', label: 'GCP GKE', x: 295, y: 215 },
  { id: 'on_prem', label: 'On-Premise', x: 405, y: 215 },
];

/**
 * Pure SVG animated multi-cloud Kubernetes deployment topology + OWASP compliance gauge.
 */
export function CloudTopologySvg({
  activeCloudId,
  owaspScore,
  complianceName,
}: CloudTopologySvgProps) {
  const radius = 34;
  const circumference = 2 * Math.PI * radius;
  const dashOffset = circumference * (1 - owaspScore / 100);

  return (
    <div className="rounded-xl border border-white/10 bg-[#0B0D16] p-4 sm:p-5">
      <div className="mb-3 flex flex-wrap items-center justify-between gap-1 font-mono text-[11px] text-[#94A3B8] sm:text-xs">
        <span>Multi-Cloud Deployment Topology</span>
        <span className="text-[#2DD4BF]">Docker + Helm v3</span>
      </div>

      <svg
        viewBox="0 0 480 250"
        className="w-full h-auto block"
        role="img"
        aria-label={`Animated deployment topology routing GitHub CI/CD manifests to ${activeCloudId.toUpperCase()} with ${complianceName} OWASP threshold ${owaspScore}`}
      >
        {/* Top GitHub mandatory hub */}
        <rect
          x="150"
          y="16"
          width="180"
          height="42"
          rx="8"
          fill="#141726"
          stroke="rgba(255,255,255,0.22)"
          strokeWidth="1.2"
        />
        <text
          x="240"
          y="34"
          textAnchor="middle"
          fill="#FFFFFF"
          fontSize="11.5"
          fontWeight="600"
          fontFamily="Bricolage Grotesque, sans-serif"
        >
          GitHub CI/CD + Helm
        </text>
        <text
          x="240"
          y="48"
          textAnchor="middle"
          fill="#94A3B8"
          fontSize="9"
          fontFamily="JetBrains Mono, monospace"
        >
          Mandatory Promotion
        </text>

        {/* Middle Audit & OWASP ring gate */}
        <line
          x1="240"
          y1="58"
          x2="240"
          y2="82"
          stroke="#7C5CFF"
          strokeWidth="1.4"
          strokeDasharray="4 4"
          className="animate-flow-dash"
        />

        <g transform="translate(240, 122)">
          <circle r={radius} fill="#0E1019" stroke="rgba(255,255,255,0.1)" strokeWidth="5" />
          <circle
            r={radius}
            fill="none"
            stroke="#2DD4BF"
            strokeWidth="5"
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={dashOffset}
            transform="rotate(-90)"
            className="transition-[stroke-dashoffset] duration-500 ease-out"
          />
          <text
            y="2"
            textAnchor="middle"
            fill="#FFFFFF"
            fontSize="14"
            fontWeight="700"
            fontFamily="Bricolage Grotesque, sans-serif"
          >
            {owaspScore}
          </text>
          <text
            y="14"
            textAnchor="middle"
            fill="#94A3B8"
            fontSize="7.5"
            fontFamily="JetBrains Mono, monospace"
          >
            OWASP
          </text>
        </g>

        <text
          x="335"
          y="120"
          fill="#C4B5FD"
          fontSize="9.5"
          fontFamily="JetBrains Mono, monospace"
        >
          {complianceName}
        </text>
        <text
          x="335"
          y="133"
          fill="#94A3B8"
          fontSize="8.5"
          fontFamily="JetBrains Mono, monospace"
        >
          Audit Gate Active
        </text>

        {/* Branches to 4 cloud targets */}
        {TARGET_NODES.map((node) => {
          const active = node.id === activeCloudId;
          return (
            <g key={node.id}>
              <path
                d={`M 240 156 C 240 180, ${node.x} 174, ${node.x} 194`}
                fill="none"
                stroke={active ? '#2DD4BF' : 'rgba(255,255,255,0.14)'}
                strokeWidth={active ? 2 : 1}
                strokeDasharray={active ? '5 5' : undefined}
                className={active ? 'animate-flow-dash' : ''}
              />
              <rect
                x={node.x - 48}
                y={node.y - 18}
                width="96"
                height="36"
                rx="6"
                fill={active ? '#162329' : '#111320'}
                stroke={active ? '#2DD4BF' : 'rgba(255,255,255,0.14)'}
                strokeWidth={active ? 1.6 : 1}
              />
              <text
                x={node.x}
                y={node.y + 3}
                textAnchor="middle"
                fill={active ? '#FFFFFF' : '#94A3B8'}
                fontSize="10.5"
                fontWeight={active ? '600' : '500'}
                fontFamily="Bricolage Grotesque, sans-serif"
              >
                {node.label}
              </text>
            </g>
          );
        })}
      </svg>
    </div>
  );
}
