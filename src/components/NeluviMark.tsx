interface NeluviMarkProps {
  className?: string;
}

/**
 * Pure SVG recreation of the Neluvi geometric 'N' mark:
 * crisp white outer pillars joined by mint-teal diagonal matrix nodes.
 */
export function NeluviMark({ className = 'w-6 h-6' }: NeluviMarkProps) {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <rect x="4" y="4" width="4.5" height="24" rx="1" fill="#F4F5F9" />
      <rect x="23.5" y="4" width="4.5" height="24" rx="1" fill="#F4F5F9" />
      <g fill="#2DD4BF">
        <rect x="10.2" y="6.8" width="3.2" height="3.2" rx="0.6" />
        <rect x="12.9" y="10.4" width="3.2" height="3.2" rx="0.6" opacity="0.92" />
        <rect x="15.6" y="14" width="3.2" height="3.2" rx="0.6" opacity="0.88" />
        <rect x="18.3" y="17.6" width="3.2" height="3.2" rx="0.6" opacity="0.94" />
        <rect x="19.6" y="21.4" width="3.2" height="3.2" rx="0.6" />
        <rect x="13.8" y="6.8" width="2.4" height="2.4" rx="0.5" fill="#7C5CFF" opacity="0.9" />
        <rect x="15.4" y="21.8" width="2.4" height="2.4" rx="0.5" fill="#7C5CFF" opacity="0.8" />
      </g>
    </svg>
  );
}
