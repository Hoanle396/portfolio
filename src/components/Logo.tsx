/** Brand mark: an "H" whose right leg ends in a cursor. Mirrored in src/app/icon.svg. */
export function Logo({ size = 28, className = "" }: { size?: number; className?: string }) {
  return (
    <svg viewBox="0 0 32 32" width={size} height={size} className={className} aria-hidden>
      <rect x="0.5" y="0.5" width="31" height="31" rx="9" fill="#141418" stroke="rgb(255 255 255 / 0.14)" />
      <path d="M10 8.5v15M10 16h9M19 8.5v8.5" stroke="#fff" strokeWidth="2.6" strokeLinecap="round" fill="none" />
      <path d="M19.2 19.2 27 23.4l-3.7.9-1.8 3.5Z" fill="#9b8cff" stroke="#fff" strokeWidth="1.1" strokeLinejoin="round" />
    </svg>
  );
}
