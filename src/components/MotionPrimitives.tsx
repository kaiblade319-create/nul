import { type CSSProperties, type ReactNode, useEffect, useRef, useState } from 'react';

/**
 * Thin fixed scroll-progress indicator directly beneath the sticky header.
 */
export function ScrollProgressRail() {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let rafId = 0;
    const update = () => {
      const doc = document.documentElement;
      const scrollable = Math.max(1, doc.scrollHeight - window.innerHeight);
      const next = Math.min(1, Math.max(0, window.scrollY / scrollable));
      setProgress(next);
    };
    const onScroll = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-x-0 top-16 z-40 h-[2px] bg-white/[0.04]"
    >
      <div
        className="h-full origin-left bg-gradient-to-r from-[#7C5CFF] via-[#9E86FF] to-[#2DD4BF] transition-transform duration-75"
        style={{ transform: `scaleX(${progress})` }}
      />
    </div>
  );
}

type RevealDirection = 'up' | 'left' | 'right' | 'scale';

interface ScrollRevealProps {
  children: ReactNode;
  direction?: RevealDirection;
  delay?: number;
  className?: string;
}

/**
 * IntersectionObserver scroll reveal with varied directional choreography.
 * Honors prefers-reduced-motion automatically via CSS.
 */
export function ScrollReveal({
  children,
  direction = 'up',
  delay = 0,
  className = '',
}: ScrollRevealProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [visible, setVisible] = useState(
    () => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches,
  );

  useEffect(() => {
    const el = ref.current;
    if (!el || visible) return;

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) {
      setVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.04, rootMargin: '0px 0px -24px 0px' },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const hiddenTransform =
    direction === 'left'
      ? 'translate-y-5 sm:translate-y-0 sm:-translate-x-6'
      : direction === 'right'
        ? 'translate-y-5 sm:translate-y-0 sm:translate-x-6'
        : direction === 'scale'
          ? 'scale-[0.96]'
          : 'translate-y-6';

  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${delay}ms` }}
      className={`transition-[transform,opacity] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform ${
        visible ? 'translate-x-0 translate-y-0 scale-100 opacity-100' : `${hiddenTransform} opacity-0`
      } ${className}`}
    >
      {children}
    </div>
  );
}

interface ScrollParallaxProps {
  children: ReactNode;
  speed?: number;
  className?: string;
}

/**
 * Continuous scroll-linked vertical offset for subtle depth across sections.
 */
export function ScrollParallax({ children, speed = 0.08, className = '' }: ScrollParallaxProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [offsetY, setOffsetY] = useState(0);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return;

    let rafId = 0;
    const update = () => {
      const el = ref.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const viewportCenter = window.innerHeight * 0.5;
      const elCenter = rect.top + rect.height * 0.5;
      const delta = (elCenter - viewportCenter) * speed;
      const clamped = Math.max(-42, Math.min(42, delta));
      setOffsetY(clamped);
    };

    const onScroll = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
    };
  }, [speed]);

  return (
    <div
      ref={ref}
      className={className}
      style={{ transform: `translate3d(0, ${offsetY.toFixed(1)}px, 0)` }}
    >
      {children}
    </div>
  );
}

interface CountUpValueProps {
  value: string;
  className?: string;
}

/**
 * Smoothly animates leading/primary numeric tokens (e.g. "4,294+", "192", "70%", "$2.8M")
 * once visible in viewport, preserving exact formatting.
 */
export function CountUpValue({ value, className = '' }: CountUpValueProps) {
  const ref = useRef<HTMLSpanElement | null>(null);
  const [display, setDisplay] = useState(value);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const match = value.match(/^([^0-9]*)([0-9][0-9,]*(?:\.[0-9]+)?)(.*)$/);
    if (!match) {
      setDisplay(value);
      return;
    }

    const [, prefix, numRaw, suffix] = match;
    const hasComma = numRaw.includes(',');
    const decimalPart = numRaw.split('.')[1];
    const decimals = decimalPart ? decimalPart.length : 0;
    const target = Number.parseFloat(numRaw.replace(/,/g, ''));

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced || Number.isNaN(target)) {
      setDisplay(value);
      return;
    }

    let started = false;
    let rafId = 0;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting && !started) {
          started = true;
          const start = performance.now();
          const duration = 950;
          const tick = (now: number) => {
            const t = Math.min(1, (now - start) / duration);
            const eased = 1 - (1 - t) ** 3;
            const current = target * eased;
            const formatted =
              decimals > 0
                ? current.toFixed(decimals)
                : hasComma
                  ? Math.round(current).toLocaleString('en-US')
                  : String(Math.round(current));
            setDisplay(`${prefix}${formatted}${suffix}`);
            if (t < 1) {
              rafId = requestAnimationFrame(tick);
            } else {
              setDisplay(value);
            }
          };
          rafId = requestAnimationFrame(tick);
          observer.disconnect();
        }
      },
      { threshold: 0.2 },
    );

    observer.observe(el);
    return () => {
      cancelAnimationFrame(rafId);
      observer.disconnect();
    };
  }, [value]);

  return (
    <span ref={ref} className={className}>
      {display}
    </span>
  );
}

interface SpotlightCardProps {
  children: ReactNode;
  className?: string;
  tone?: 'dark' | 'light';
  onClick?: () => void;
}

/**
 * Interactive pointer-tracking spotlight card with crisp hairline illumination.
 */
export function SpotlightCard({
  children,
  className = '',
  tone = 'dark',
  onClick,
}: SpotlightCardProps) {
  const [coords, setCoords] = useState<{ x: number; y: number; active: boolean }>({
    x: 0,
    y: 0,
    active: false,
  });

  const handleMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setCoords({ x: e.clientX - rect.left, y: e.clientY - rect.top, active: true });
  };

  const spotlightColor =
    tone === 'dark' ? 'rgba(158, 134, 255, 0.16)' : 'rgba(124, 92, 255, 0.10)';

  const style: CSSProperties = {
    backgroundImage: coords.active
      ? `radial-gradient(280px circle at ${coords.x}px ${coords.y}px, ${spotlightColor}, transparent 72%)`
      : undefined,
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (!onClick) return;
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      onClick();
    }
  };

  const focusClass = onClick
    ? tone === 'dark'
      ? 'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2DD4BF] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F6F7FB]'
      : 'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5B41D9] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F6F7FB]'
    : '';

  return (
    <div
      onPointerMove={handleMove}
      onPointerLeave={() => setCoords((prev) => ({ ...prev, active: false }))}
      onClick={onClick}
      onKeyDown={onClick ? handleKeyDown : undefined}
      role={onClick ? 'button' : undefined}
      tabIndex={onClick ? 0 : undefined}
      style={style}
      className={`transition-[transform,border-color,box-shadow,background-color] duration-300 ${focusClass} ${className}`}
    >
      {children}
    </div>
  );
}

interface KineticMarqueeProps {
  items: string[];
}

/**
 * Pure-CSS infinite horizontal capabilities ribbon that pauses smoothly on hover.
 */
export function KineticMarquee({ items }: KineticMarqueeProps) {
  return (
    <div
      className="marquee-group relative overflow-hidden border-y border-white/10 bg-[#0E0D18]/70 py-3.5"
      aria-label="Key platform capabilities ticker"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 z-10 w-10 bg-gradient-to-r from-[#0B0A12] to-transparent sm:w-20"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 z-10 w-10 bg-gradient-to-l from-[#0B0A12] to-transparent sm:w-20"
      />
      <div className="marquee-track flex w-max items-center">
        {[0, 1].map((loopIdx) => (
          <div
            key={loopIdx}
            aria-hidden={loopIdx === 1}
            className="flex shrink-0 items-center gap-7 pr-7 sm:gap-10 sm:pr-10"
          >
            {items.map((item) => (
              <div
                key={`${loopIdx}-${item}`}
                className="flex shrink-0 items-center gap-7 whitespace-nowrap font-mono text-[10.5px] uppercase tracking-[0.14em] text-[#CBD5E1] sm:gap-10 sm:text-[11px]"
              >
                <span>{item}</span>
                <span className="text-[#2DD4BF]/60" aria-hidden="true">
                  /
                </span>
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

interface PageIntroBannerProps {
  kicker: string;
  title: string;
  accentWord: string;
  subtitle: string;
  plainNote?: string;
}

/**
 * Focused dark editorial header used across dedicated inner pages so every page
 * opens with Rasa/Cerebrium visual authority and instant plain-English clarity.
 */
export function PageIntroBanner({
  kicker,
  title,
  accentWord,
  subtitle,
  plainNote,
}: PageIntroBannerProps) {
  return (
    <section className="relative overflow-hidden bg-[#0B0A12] pb-14 pt-9 text-[#F4F5F9] sm:pb-16 sm:pt-14 lg:pt-16">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[380px] bg-[radial-gradient(ellipse_at_top,rgba(124,92,255,0.18),rgba(45,212,191,0.04)_48%,transparent_75%)]"
      />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-[#2DD4BF] sm:text-[11px]">
          • {kicker}
        </div>
        <h1 className="mt-2.5 max-w-4xl text-balance font-display text-[34px] font-medium leading-[1.06] tracking-[-0.03em] text-white sm:mt-3 sm:text-5xl lg:text-6xl">
          {title}{' '}
          <span className="font-editorial-italic font-normal text-[#9E86FF]">{accentWord}</span>
        </h1>
        <p className="mt-3.5 max-w-2xl text-[15px] leading-relaxed text-[#94A3B8] sm:mt-4 sm:text-lg">
          {subtitle}
        </p>
        {plainNote && (
          <div className="mt-6 max-w-2xl border-t border-white/10 pt-4 font-mono text-xs leading-relaxed text-[#2DD4BF]">
            {plainNote}
          </div>
        )}
      </div>
    </section>
  );
}
