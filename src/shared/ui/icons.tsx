/** Line icons, 1.5px stroke, currentColor. Decorative: always aria-hidden. */

type P = { className?: string };

export function IconArrowNE({ className = "ico-ne" }: P) {
  return (
    <svg className={className} viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden>
      <path d="M4 12 12 4M5.5 4H12v6.5" />
    </svg>
  );
}

export function IconArrowDown({ className = "ico-down" }: P) {
  return (
    <svg className={className} viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden>
      <path d="M8 2.5v10M3.5 8.5 8 13l4.5-4.5" />
    </svg>
  );
}

export function IconArrowLeft({ className = "ico-left" }: P) {
  return (
    <svg className={className} viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden>
      <path d="M13.5 8h-11M7 3.5 2.5 8 7 12.5" />
    </svg>
  );
}

export function IconClose({ className }: P) {
  return (
    <svg className={className} viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden>
      <path d="m3 3 10 10M13 3 3 13" />
    </svg>
  );
}
