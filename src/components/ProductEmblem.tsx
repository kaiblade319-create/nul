import type { ProductDetail } from '../data/plainContent';

interface ProductEmblemProps {
  motif: ProductDetail['motif'];
  accent: 'violet' | 'mint';
  surface?: 'dark' | 'light';
  className?: string;
}

export function ProductEmblem({
  motif,
  accent,
  surface = 'dark',
  className = 'h-9 w-14 shrink-0',
}: ProductEmblemProps) {
  const main =
    surface === 'light'
      ? accent === 'mint'
        ? '#0F766E'
        : '#5B41D9'
      : accent === 'mint'
        ? '#2DD4BF'
        : '#9E86FF';
  const secondary =
    surface === 'light'
      ? accent === 'mint'
        ? '#5B41D9'
        : '#0F766E'
      : accent === 'mint'
        ? '#9E86FF'
        : '#2DD4BF';

  switch (motif) {
    case 'grid':
      return (
        <svg viewBox="0 0 64 40" className={className} fill="none" aria-hidden="true">
          <rect x="4" y="6" width="16" height="12" rx="2" stroke={main} strokeWidth="1.5" />
          <rect x="24" y="6" width="16" height="12" rx="2" stroke={secondary} strokeWidth="1.5" />
          <rect x="44" y="6" width="16" height="12" rx="2" stroke={main} strokeWidth="1.5" strokeOpacity="0.6" />
          <path d="M12 18v8h40v-8" stroke={secondary} strokeWidth="1.4" strokeDasharray="3 3" className="animate-flow-dash" />
          <circle cx="32" cy="26" r="3" fill={main} />
        </svg>
      );
    case 'shield':
      return (
        <svg viewBox="0 0 64 40" className={className} fill="none" aria-hidden="true">
          <path d="M32 4l18 7v11c0 8-7.5 12.5-18 15-10.5-2.5-18-7-18-15V11l18-7z" stroke={main} strokeWidth="1.5" />
          <path d="M25 20l5 5 9-10" stroke={secondary} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 'pulse':
      return (
        <svg viewBox="0 0 64 40" className={className} fill="none" aria-hidden="true">
          <path
            d="M4 22h12l5-12 7 22 6-15 5 5h21"
            stroke={main}
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="35" cy="17" r="3" fill={secondary} />
        </svg>
      );
    case 'orbit':
      return (
        <svg viewBox="0 0 64 40" className={className} fill="none" aria-hidden="true">
          <ellipse cx="32" cy="20" rx="24" ry="10" stroke={main} strokeWidth="1.3" strokeDasharray="4 3" className="animate-flow-dash" />
          <ellipse cx="32" cy="20" rx="14" ry="16" stroke={secondary} strokeWidth="1.2" strokeOpacity="0.65" />
          <circle cx="32" cy="20" r="4" fill={main} />
        </svg>
      );
    case 'compass':
      return (
        <svg viewBox="0 0 64 40" className={className} fill="none" aria-hidden="true">
          <circle cx="32" cy="20" r="15" stroke={main} strokeWidth="1.4" />
          <polygon points="32,8 37,20 32,32 27,20" stroke={secondary} strokeWidth="1.4" fill={secondary} fillOpacity="0.18" />
        </svg>
      );
    case 'layers':
      return (
        <svg viewBox="0 0 64 40" className={className} fill="none" aria-hidden="true">
          <polygon points="32,5 54,14 32,23 10,14" stroke={main} strokeWidth="1.4" />
          <polyline points="10,20 32,29 54,20" stroke={secondary} strokeWidth="1.4" />
          <polyline points="10,26 32,35 54,26" stroke={main} strokeWidth="1.2" strokeOpacity="0.55" />
        </svg>
      );
    case 'prism':
      return (
        <svg viewBox="0 0 64 40" className={className} fill="none" aria-hidden="true">
          <polygon points="32,4 54,34 10,34" stroke={main} strokeWidth="1.5" />
          <line x1="32" y1="4" x2="32" y2="34" stroke={secondary} strokeWidth="1.2" strokeDasharray="3 3" />
          <circle cx="32" cy="23" r="3.2" fill={secondary} />
        </svg>
      );
  }
}
