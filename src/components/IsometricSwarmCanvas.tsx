import { useEffect, useRef } from 'react';

export interface IsoChapterTarget {
  id: string;
  label: string;
  activeNodes: string[];
  activeRoutes: [string, string][];
  yawBias: number;
  accentColor: 'violet' | 'mint';
}

export const ISO_CHAPTER_TARGETS: IsoChapterTarget[] = [
  {
    id: 'overview',
    label: 'Full Swarm',
    activeNodes: ['core', 'brd', 'analyst', 'frd', 'tdd', 'swagger', 'coder', 'deploy'],
    activeRoutes: [
      ['brd', 'core'],
      ['analyst', 'core'],
      ['frd', 'core'],
      ['tdd', 'core'],
      ['swagger', 'core'],
      ['coder', 'core'],
      ['deploy', 'core'],
    ],
    yawBias: 0,
    accentColor: 'violet',
  },
  {
    id: 'intake',
    label: 'Intake & Quality',
    activeNodes: ['brd', 'analyst', 'core'],
    activeRoutes: [
      ['brd', 'core'],
      ['brd', 'analyst'],
      ['analyst', 'core'],
    ],
    yawBias: -0.22,
    accentColor: 'mint',
  },
  {
    id: 'spec',
    label: 'FRD & Judge',
    activeNodes: ['analyst', 'frd', 'core'],
    activeRoutes: [
      ['analyst', 'frd'],
      ['frd', 'core'],
    ],
    yawBias: -0.08,
    accentColor: 'violet',
  },
  {
    id: 'tdd',
    label: 'TDD & Critic',
    activeNodes: ['frd', 'tdd', 'core'],
    activeRoutes: [
      ['frd', 'tdd'],
      ['tdd', 'core'],
    ],
    yawBias: 0.1,
    accentColor: 'mint',
  },
  {
    id: 'contract',
    label: 'Swagger & UI',
    activeNodes: ['tdd', 'swagger', 'core'],
    activeRoutes: [
      ['tdd', 'swagger'],
      ['swagger', 'core'],
    ],
    yawBias: 0.24,
    accentColor: 'violet',
  },
  {
    id: 'build',
    label: 'Code & QA',
    activeNodes: ['swagger', 'coder', 'core'],
    activeRoutes: [
      ['swagger', 'coder'],
      ['coder', 'core'],
    ],
    yawBias: 0.14,
    accentColor: 'mint',
  },
  {
    id: 'release',
    label: 'Multi-Cloud Deploy',
    activeNodes: ['coder', 'deploy', 'core'],
    activeRoutes: [
      ['coder', 'deploy'],
      ['deploy', 'core'],
      ['analyst', 'deploy'],
    ],
    yawBias: -0.14,
    accentColor: 'violet',
  },
];

interface IsoNode {
  id: string;
  label: string;
  shortLabel: string;
  sub: string;
  gx: number;
  gz: number;
  size: number;
  height: number;
  kind: 'core' | 'cube' | 'prism' | 'diamond' | 'octa';
  accent: 'violet' | 'mint' | 'silver';
}

const ISO_NODES: IsoNode[] = [
  {
    id: 'core',
    label: 'SDLC Studio',
    shortLabel: 'SDLC Studio',
    sub: '15-Agent Swarm',
    gx: 0,
    gz: 0,
    size: 1.12,
    height: 0.72,
    kind: 'core',
    accent: 'violet',
  },
  { id: 'brd', label: 'BRD Upload', shortLabel: 'BRD', sub: 'Score ≥ 60', gx: -3.2, gz: -0.95, size: 0.48, height: 0.58, kind: 'diamond', accent: 'mint' },
  { id: 'analyst', label: 'Analyst', shortLabel: 'Analyst', sub: 'Jira Stories', gx: -2.5, gz: 1.5, size: 0.52, height: 0.62, kind: 'cube', accent: 'silver' },
  { id: 'frd', label: 'FRD + Judge', shortLabel: 'FRD', sub: 'Verified Spec', gx: -1.15, gz: -2.45, size: 0.54, height: 0.68, kind: 'cube', accent: 'silver' },
  { id: 'tdd', label: 'TDD + Critic', shortLabel: 'TDD', sub: '4,294+ Tests', gx: 1.25, gz: -2.4, size: 0.54, height: 0.66, kind: 'cube', accent: 'mint' },
  { id: 'swagger', label: 'Swagger 3.0', shortLabel: 'Swagger', sub: '192 Routes', gx: 3.45, gz: -0.22, size: 0.55, height: 0.72, kind: 'prism', accent: 'violet' },
  { id: 'coder', label: 'Phase Coder', shortLabel: 'Coder', sub: 'Sandbox + QA', gx: 2.2, gz: 1.72, size: 0.52, height: 0.62, kind: 'octa', accent: 'mint' },
  { id: 'deploy', label: 'Deploy PROD', shortLabel: 'Deploy', sub: 'AKS · EKS · GKE', gx: 0.05, gz: 2.75, size: 0.54, height: 0.62, kind: 'cube', accent: 'violet' },
];

const ALL_CONNECTIONS: [string, string][] = [
  ['brd', 'core'],
  ['analyst', 'core'],
  ['frd', 'core'],
  ['tdd', 'core'],
  ['swagger', 'core'],
  ['coder', 'core'],
  ['deploy', 'core'],
  ['brd', 'analyst'],
  ['analyst', 'frd'],
  ['frd', 'tdd'],
  ['tdd', 'swagger'],
  ['swagger', 'coder'],
  ['coder', 'deploy'],
  ['analyst', 'deploy'],
];

interface IsometricSwarmCanvasProps {
  activeChapterId?: string;
  compact?: boolean;
  onSelectNode?: (nodeId: string) => void;
}

/**
 * Rasa Mantle-inspired reactive Canvas2D isometric 3D wireframe architecture.
 * Supports chapter-driven focus, dynamic glowing circuit routes, pulsing radial rings,
 * smooth camera yaw bias, and offscreen IntersectionObserver throttling.
 */
export function IsometricSwarmCanvas({
  activeChapterId = 'overview',
  compact = false,
  onSelectNode,
}: IsometricSwarmCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const pointerRef = useRef({ x: 0, y: 0, tx: 0, ty: 0 });
  const hoverNodeRef = useRef<string | null>(null);
  const chapterRef = useRef<IsoChapterTarget>(
    ISO_CHAPTER_TARGETS.find((c) => c.id === activeChapterId) ?? ISO_CHAPTER_TARGETS[0],
  );
  const currentYawRef = useRef(0);

  useEffect(() => {
    chapterRef.current =
      ISO_CHAPTER_TARGETS.find((c) => c.id === activeChapterId) ?? ISO_CHAPTER_TARGETS[0];
  }, [activeChapterId]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) {
      return;
    }
    const ctx = canvas.getContext('2d');
    if (!ctx) {
      return;
    }

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let rafId = 0;
    const startTime = performance.now();
    let width = 0;
    let height = 0;

    let drawReady = false;
    let drawFn: ((now: number) => void) | null = null;

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = Math.max(260, rect.width);
      height = Math.max(220, rect.height);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      if (reducedMotion && drawReady && drawFn) {
        drawFn(performance.now());
      }
    };

    resize();
    window.addEventListener('resize', resize);

    const project = (gx: number, gy: number, gz: number, yawOffset: number, scale: number) => {
      const cosY = Math.cos(yawOffset);
      const sinY = Math.sin(yawOffset);
      const rx = gx * cosY - gz * sinY;
      const rz = gx * sinY + gz * cosY;
      const px = width * 0.5 + (rx - rz) * 0.866 * scale;
      const py = height * 0.49 + (rx + rz) * 0.35 * scale - gy * scale;
      return { x: px, y: py, depth: rx + rz };
    };

    const drawBox = (
      cx: number,
      cz: number,
      s: number,
      h: number,
      stroke: string,
      fillTop: string,
      yaw: number,
      scale: number,
      yBase = 0,
      lineWidth = 1.15,
      glowColor?: string,
    ) => {
      const b = [
        project(cx - s, yBase, cz - s, yaw, scale),
        project(cx + s, yBase, cz - s, yaw, scale),
        project(cx + s, yBase, cz + s, yaw, scale),
        project(cx - s, yBase, cz + s, yaw, scale),
      ];
      const t = [
        project(cx - s, yBase + h, cz - s, yaw, scale),
        project(cx + s, yBase + h, cz - s, yaw, scale),
        project(cx + s, yBase + h, cz + s, yaw, scale),
        project(cx - s, yBase + h, cz + s, yaw, scale),
      ];

      ctx.save();
      ctx.fillStyle = fillTop;
      ctx.beginPath();
      ctx.moveTo(t[0].x, t[0].y);
      t.slice(1).forEach((p) => ctx.lineTo(p.x, p.y));
      ctx.closePath();
      ctx.fill();

      ctx.fillStyle = 'rgba(10, 9, 18, 0.38)';
      ctx.beginPath();
      ctx.moveTo(b[1].x, b[1].y);
      ctx.lineTo(b[2].x, b[2].y);
      ctx.lineTo(t[2].x, t[2].y);
      ctx.lineTo(t[1].x, t[1].y);
      ctx.closePath();
      ctx.fill();

      const strokeEdges = () => {
        ctx.beginPath();
        for (let i = 0; i < 4; i++) {
          const next = (i + 1) % 4;
          ctx.moveTo(b[i].x, b[i].y);
          ctx.lineTo(b[next].x, b[next].y);
          ctx.moveTo(t[i].x, t[i].y);
          ctx.lineTo(t[next].x, t[next].y);
          ctx.moveTo(b[i].x, b[i].y);
          ctx.lineTo(t[i].x, t[i].y);
        }
        ctx.stroke();
      };
      if (glowColor) {
        ctx.globalAlpha = 0.25;
        ctx.strokeStyle = glowColor;
        ctx.lineWidth = lineWidth + 4;
        strokeEdges();
        ctx.globalAlpha = 1;
      }
      ctx.strokeStyle = stroke;
      ctx.lineWidth = lineWidth;
      strokeEdges();

      if (s > 0.9) {
        ctx.setLineDash([3, 4]);
        ctx.strokeStyle = 'rgba(158, 134, 255, 0.48)';
        ctx.beginPath();
        ctx.moveTo(t[0].x, t[0].y);
        ctx.lineTo(t[2].x, t[2].y);
        ctx.moveTo(t[1].x, t[1].y);
        ctx.lineTo(t[3].x, t[3].y);
        ctx.stroke();
        ctx.setLineDash([]);
      }
      ctx.restore();
    };

    const drawPyramid = (
      cx: number,
      cz: number,
      s: number,
      h: number,
      stroke: string,
      fill: string,
      yaw: number,
      scale: number,
      yBase = 0,
      lineWidth = 1.15,
      glowColor?: string,
    ) => {
      const b = [
        project(cx - s, yBase, cz - s, yaw, scale),
        project(cx + s, yBase, cz - s, yaw, scale),
        project(cx + s, yBase, cz + s, yaw, scale),
        project(cx - s, yBase, cz + s, yaw, scale),
      ];
      const apex = project(cx, yBase + h * 1.48, cz, yaw, scale);

      ctx.save();
      ctx.fillStyle = fill;
      ctx.beginPath();
      ctx.moveTo(b[2].x, b[2].y);
      ctx.lineTo(b[3].x, b[3].y);
      ctx.lineTo(apex.x, apex.y);
      ctx.closePath();
      ctx.fill();

      const strokeEdges = () => {
        ctx.beginPath();
        for (let i = 0; i < 4; i++) {
          const next = (i + 1) % 4;
          ctx.moveTo(b[i].x, b[i].y);
          ctx.lineTo(b[next].x, b[next].y);
          ctx.moveTo(b[i].x, b[i].y);
          ctx.lineTo(apex.x, apex.y);
        }
        ctx.stroke();
      };
      if (glowColor) {
        ctx.globalAlpha = 0.25;
        ctx.strokeStyle = glowColor;
        ctx.lineWidth = lineWidth + 4;
        strokeEdges();
        ctx.globalAlpha = 1;
      }
      ctx.strokeStyle = stroke;
      ctx.lineWidth = lineWidth;
      strokeEdges();
      ctx.restore();
    };

    const drawDiamond = (
      cx: number,
      cz: number,
      s: number,
      h: number,
      stroke: string,
      fill: string,
      yaw: number,
      scale: number,
      yBase = 0,
      lineWidth = 1.15,
      glowColor?: string,
    ) => {
      const mid = yBase + h * 0.65;
      const top = project(cx, yBase + h * 1.32, cz, yaw, scale);
      const bot = project(cx, yBase + 0.08, cz, yaw, scale);
      const ring = [
        project(cx, mid, cz - s, yaw, scale),
        project(cx + s, mid, cz, yaw, scale),
        project(cx, mid, cz + s, yaw, scale),
        project(cx - s, mid, cz, yaw, scale),
      ];
      ctx.save();
      ctx.fillStyle = fill;
      ctx.beginPath();
      ctx.moveTo(top.x, top.y);
      ctx.lineTo(ring[1].x, ring[1].y);
      ctx.lineTo(ring[2].x, ring[2].y);
      ctx.closePath();
      ctx.fill();

      const strokeEdges = () => {
        ctx.beginPath();
        for (let i = 0; i < 4; i++) {
          const next = (i + 1) % 4;
          ctx.moveTo(ring[i].x, ring[i].y);
          ctx.lineTo(ring[next].x, ring[next].y);
          ctx.moveTo(ring[i].x, ring[i].y);
          ctx.lineTo(top.x, top.y);
          ctx.moveTo(ring[i].x, ring[i].y);
          ctx.lineTo(bot.x, bot.y);
        }
        ctx.stroke();
      };
      if (glowColor) {
        ctx.globalAlpha = 0.25;
        ctx.strokeStyle = glowColor;
        ctx.lineWidth = lineWidth + 4;
        strokeEdges();
        ctx.globalAlpha = 1;
      }
      ctx.strokeStyle = stroke;
      ctx.lineWidth = lineWidth;
      strokeEdges();
      ctx.restore();
    };

    const getScale = () => {
      if (width < 460) {
        return Math.min(width / 10.6, height / 5.2, 36);
      }
      return Math.min(width / (compact ? 9.8 : 10.6), height / 4.9, compact ? 66 : 74);
    };

    const onPointerMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      const mx = e.clientX - rect.left;
      const my = e.clientY - rect.top;
      pointerRef.current.tx = ((mx / rect.width) - 0.5) * 0.14;
      pointerRef.current.ty = ((my / rect.height) - 0.5) * 0.06;

      const scale = getScale();
      const yaw = currentYawRef.current;
      let nearest: string | null = null;
      let bestDist = 48;
      for (const n of ISO_NODES) {
        const p = project(n.gx, n.height * 0.5, n.gz, yaw, scale);
        const d = Math.hypot(p.x - mx, p.y - my);
        if (d < bestDist) {
          bestDist = d;
          nearest = n.id;
        }
      }
      hoverNodeRef.current = nearest;
    };

    const onClick = () => {
      if (hoverNodeRef.current && onSelectNode) {
        onSelectNode(hoverNodeRef.current);
      }
    };

    const onPointerLeave = () => {
      pointerRef.current.tx = 0;
      pointerRef.current.ty = 0;
      hoverNodeRef.current = null;
    };

    canvas.addEventListener('pointermove', onPointerMove);
    canvas.addEventListener('pointerleave', onPointerLeave);
    canvas.addEventListener('click', onClick);

    const routeMatches = (list: [string, string][], a: string, b: string) =>
      list.some(([x, y]) => (x === a && y === b) || (x === b && y === a));

    let isVisible = true;
    const draw = (now: number) => {
      const elapsed = reducedMotion ? 2.4 : (now - startTime) * 0.001;
      const chapter = chapterRef.current;
      pointerRef.current.x += (pointerRef.current.tx - pointerRef.current.x) * 0.06;
      const targetYaw = chapter.yawBias + Math.sin(elapsed * 0.18) * 0.04 + pointerRef.current.x;
      currentYawRef.current += (targetYaw - currentYawRef.current) * 0.06;

      const yaw = currentYawRef.current;
      const scale = getScale();

      ctx.clearRect(0, 0, width, height);

      // Ambient floor glow tuned to chapter accent
      const center = project(0, 0, 0, yaw, scale);
      const grad = ctx.createRadialGradient(center.x, center.y, 10, center.x, center.y, scale * 5.4);
      if (chapter.accentColor === 'mint') {
        grad.addColorStop(0, 'rgba(45, 212, 191, 0.22)');
        grad.addColorStop(0.45, 'rgba(124, 92, 255, 0.10)');
      } else {
        grad.addColorStop(0, 'rgba(124, 92, 255, 0.26)');
        grad.addColorStop(0.45, 'rgba(45, 212, 191, 0.06)');
      }
      grad.addColorStop(1, 'rgba(11, 10, 18, 0)');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, width, height);

      // Isometric ground grid
      const gridRange = 5;
      ctx.lineWidth = 1;
      for (let i = -gridRange; i <= gridRange; i++) {
        const a1 = project(i, 0, -gridRange, yaw, scale);
        const a2 = project(i, 0, gridRange, yaw, scale);
        const b1 = project(-gridRange, 0, i, yaw, scale);
        const b2 = project(gridRange, 0, i, yaw, scale);
        const fade = 1 - Math.abs(i) / (gridRange + 1.5);
        ctx.strokeStyle = `rgba(255, 255, 255, ${0.025 + fade * 0.045})`;
        ctx.beginPath();
        ctx.moveTo(a1.x, a1.y);
        ctx.lineTo(a2.x, a2.y);
        ctx.moveTo(b1.x, b1.y);
        ctx.lineTo(b2.x, b2.y);
        ctx.stroke();
      }

      // 3 expanding Rasa-style glowing radial pulse rings
      for (let rIdx = 0; rIdx < 3; rIdx++) {
        const phase = (elapsed * 0.22 + rIdx * 0.333) % 1;
        const radius = 0.75 + phase * 4.5;
        const ringAlpha = Math.sin(phase * Math.PI) * (rIdx === 1 ? 0.56 : 0.42);
        ctx.beginPath();
        const segs = 72;
        for (let s = 0; s <= segs; s++) {
          const ang = (s / segs) * Math.PI * 2;
          const pt = project(Math.cos(ang) * radius, 0.02, Math.sin(ang) * radius, yaw, scale);
          if (s === 0) ctx.moveTo(pt.x, pt.y);
          else ctx.lineTo(pt.x, pt.y);
        }
        ctx.strokeStyle =
          rIdx === 1
            ? `rgba(45, 212, 191, ${ringAlpha})`
            : `rgba(124, 92, 255, ${ringAlpha})`;
        ctx.lineWidth = rIdx === 0 ? 1.8 : 1.1;
        ctx.stroke();
      }

      // Connections + glowing chapter routes + animated packets
      const nodeMap = new Map(ISO_NODES.map((n) => [n.id, n]));
      ALL_CONNECTIONS.forEach(([fromId, toId], idx) => {
        const from = nodeMap.get(fromId);
        const to = nodeMap.get(toId);
        if (!from || !to) return;
        const p1 = project(from.gx, 0.05, from.gz, yaw, scale);
        const p2 = project(to.gx, 0.05, to.gz, yaw, scale);
        const isActiveRoute =
          chapter.id === 'overview'
            ? toId === 'core'
            : routeMatches(chapter.activeRoutes, fromId, toId);
        const isHovered = hoverNodeRef.current === fromId || hoverNodeRef.current === toId;

        ctx.save();
        ctx.setLineDash([4, 5]);
        if (isActiveRoute || isHovered) {
          ctx.strokeStyle =
            chapter.accentColor === 'mint' && isActiveRoute
              ? 'rgba(45, 212, 191, 0.24)'
              : 'rgba(158, 134, 255, 0.24)';
          ctx.lineWidth = 5;
          ctx.beginPath();
          ctx.moveTo(p1.x, p1.y);
          ctx.lineTo(p2.x, p2.y);
          ctx.stroke();

          ctx.strokeStyle =
            chapter.accentColor === 'mint' && isActiveRoute
              ? 'rgba(45, 212, 191, 0.9)'
              : 'rgba(158, 134, 255, 0.88)';
          ctx.lineWidth = isActiveRoute ? 1.8 : 1.4;
        } else {
          ctx.strokeStyle = 'rgba(255, 255, 255, 0.09)';
          ctx.lineWidth = 0.9;
        }
        ctx.beginPath();
        ctx.moveTo(p1.x, p1.y);
        ctx.lineTo(p2.x, p2.y);
        ctx.stroke();
        ctx.restore();

        if (!reducedMotion && (isActiveRoute || isHovered)) {
          const t = (elapsed * 0.52 + idx * 0.19) % 1;
          const px = p1.x + (p2.x - p1.x) * t;
          const py = p1.y + (p2.y - p1.y) * t;
          ctx.beginPath();
          ctx.arc(px, py, 3, 0, Math.PI * 2);
          ctx.fillStyle = chapter.accentColor === 'mint' ? '#2DD4BF' : '#C4B5FD';
          ctx.fill();
        }
      });

      // Depth-sorted wireframe polyhedra
      const sorted = [...ISO_NODES].sort((a, b) => {
        const pa = project(a.gx, 0, a.gz, yaw, scale);
        const pb = project(b.gx, 0, b.gz, yaw, scale);
        return pa.depth - pb.depth;
      });

      const labelQueue: {
        node: IsoNode;
        x: number;
        y: number;
        isActive: boolean;
        isHovered: boolean;
        priority: number;
      }[] = [];

      sorted.forEach((node, idx) => {
        const isActive = chapter.activeNodes.includes(node.id);
        const isHovered = hoverNodeRef.current === node.id;
        const bob = reducedMotion
          ? 0
          : Math.sin(elapsed * 1.45 + idx * 0.85) * (isActive ? 0.08 : 0.03);

        const accentHex =
          node.id === 'core'
            ? '#9E86FF'
            : chapter.accentColor === 'mint'
              ? '#2DD4BF'
              : node.accent === 'mint'
                ? '#2DD4BF'
                : '#9E86FF';

        const stroke =
          isHovered || (isActive && chapter.id !== 'overview')
            ? accentHex
            : node.id === 'core'
              ? 'rgba(158, 134, 255, 0.95)'
              : isActive
                ? node.accent === 'mint'
                  ? 'rgba(45, 212, 191, 0.65)'
                  : node.accent === 'violet'
                    ? 'rgba(158, 134, 255, 0.72)'
                    : 'rgba(226, 232, 240, 0.45)'
                : 'rgba(148, 163, 184, 0.18)';

        const fill =
          node.id === 'core'
            ? 'rgba(124, 92, 255, 0.24)'
            : isActive && chapter.id !== 'overview'
              ? chapter.accentColor === 'mint'
                ? 'rgba(45, 212, 191, 0.16)'
                : 'rgba(124, 92, 255, 0.18)'
              : 'rgba(255, 255, 255, 0.03)';

        const glow = isHovered || (isActive && chapter.id !== 'overview') ? accentHex : undefined;
        const lw = isActive || isHovered ? 1.4 : 0.9;

        if (node.kind === 'prism') {
          drawPyramid(node.gx, node.gz, node.size, node.height, stroke, fill, yaw, scale, bob, lw, glow);
        } else if (node.kind === 'diamond' || node.kind === 'octa') {
          drawDiamond(node.gx, node.gz, node.size, node.height, stroke, fill, yaw, scale, bob, lw, glow);
        } else {
          drawBox(node.gx, node.gz, node.size, node.height, stroke, fill, yaw, scale, bob, lw, glow);
        }

        // Queue labels for collision-free typographic callouts (concise labels on narrow screens)
        const labelPos = project(
          node.gx,
          node.height * (node.kind === 'prism' ? 1.92 : 1.62) + bob,
          node.gz,
          yaw,
          scale,
        );
        labelQueue.push({
          node,
          x: labelPos.x,
          y: labelPos.y,
          isActive,
          isHovered,
          priority: node.id === 'core' ? 0 : isHovered ? 1 : isActive ? 2 : 3,
        });
      });

      const isSmallCanvas = width < 460;
      const placedBoxes: { x1: number; y1: number; x2: number; y2: number }[] = [];
      labelQueue
        .sort((a, b) => a.priority - b.priority)
        .forEach(({ node, x, y, isActive, isHovered }) => {
          const text = isSmallCanvas ? node.shortLabel : node.label;
          const fontSize = isSmallCanvas
            ? node.id === 'core' || (isActive && chapter.id !== 'overview')
              ? '600 9.5px'
              : '500 8.5px'
            : node.id === 'core' || (isActive && chapter.id !== 'overview')
              ? '600 11.5px'
              : '500 10.5px';
          ctx.font = `${fontSize} "JetBrains Mono", monospace`;
          ctx.textAlign = 'center';
          const textW = ctx.measureText(text).width;
          const halfW = textW * 0.5 + 4;
          const clampedX = Math.max(halfW + 6, Math.min(width - halfW - 6, x));
          let candidateY = Math.max(16, Math.min(height - 10, y));
          const boxH = isSmallCanvas ? 12 : 15;

          // Nudge vertically if overlapping an already-placed higher-priority label
          const overlaps = (cy: number) =>
            placedBoxes.some(
              (b) =>
                clampedX + halfW > b.x1 &&
                clampedX - halfW < b.x2 &&
                cy + 3 > b.y1 &&
                cy - boxH < b.y2,
            );

          if (overlaps(candidateY)) {
            const offsets = [-14, 14, -26, 26, -38, 38];
            for (const off of offsets) {
              const testY = Math.max(16, Math.min(height - 10, candidateY + off));
              if (!overlaps(testY)) {
                candidateY = testY;
                break;
              }
            }
          }

          placedBoxes.push({
            x1: clampedX - halfW,
            y1: candidateY - boxH,
            x2: clampedX + halfW,
            y2: candidateY + 3,
          });

          ctx.lineWidth = isSmallCanvas ? 3.2 : 4;
          ctx.strokeStyle = 'rgba(11, 10, 18, 0.94)';
          ctx.strokeText(text, clampedX, candidateY);
          ctx.fillStyle = isActive || isHovered ? '#FFFFFF' : 'rgba(148, 163, 184, 0.52)';
          ctx.fillText(text, clampedX, candidateY);
        });

      if (!reducedMotion && isVisible) {
        rafId = requestAnimationFrame(draw);
      }
    };

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) return;
        const wasVisible = isVisible;
        isVisible = entry.isIntersecting;
        if (isVisible && !wasVisible && !reducedMotion) {
          cancelAnimationFrame(rafId);
          rafId = requestAnimationFrame(draw);
        }
      },
      { threshold: 0.05 },
    );
    observer.observe(canvas);

    drawFn = draw;
    drawReady = true;
    rafId = requestAnimationFrame(draw);

    return () => {
      observer.disconnect();
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      canvas.removeEventListener('pointermove', onPointerMove);
      canvas.removeEventListener('pointerleave', onPointerLeave);
      canvas.removeEventListener('click', onClick);
    };
  }, [compact, onSelectNode]);

  return (
    <div
      className={`relative w-full ${compact ? 'h-[280px] sm:h-[380px] lg:h-[480px]' : 'h-[280px] sm:h-[360px] lg:h-[430px]'}`}
      data-testid="isometric-swarm-canvas"
    >
      <canvas
        ref={canvasRef}
        className="block h-full w-full cursor-crosshair"
        aria-label="Interactive isometric 3D wireframe architecture illustrating the Neluvi SDLC Studio 15-agent swarm"
      />
    </div>
  );
}
