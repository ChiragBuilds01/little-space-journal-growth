export function LogoMark({ className = "h-8 w-8" }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden fill="none">
      <rect width="32" height="32" rx="9" className="fill-primary" />
      <path d="M8 10.5c3-.9 5.6-.5 8 1.3v11c-2.4-1.8-5-2.2-8-1.3v-11Z" className="fill-primary-foreground" opacity=".95" />
      <path d="M24 10.5c-3-.9-5.6-.5-8 1.3v11c2.4-1.8 5-2.2 8-1.3v-11Z" className="fill-sand" />
    </svg>
  );
}
