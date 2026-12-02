export function LogoMark({ className = "h-8 w-8" }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
      <rect width="32" height="32" rx="9" className="fill-primary" />
      <path d="M7 19c3-2 6-2 9 0s6 2 9 0" className="stroke-accent" strokeWidth="2.4" fill="none" strokeLinecap="round" />
      <path d="M10 15l6-8 6 8z" className="fill-secondary" />
    </svg>
  );
}
