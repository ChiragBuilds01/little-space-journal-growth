import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

export const inputClass =
  "w-full min-h-12 rounded-xl border border-input bg-card px-4 py-3 text-base text-foreground placeholder:text-muted-foreground/80 transition-colors focus:border-primary focus:outline-hidden focus:ring-3 focus:ring-ring/25 aria-invalid:border-destructive";

export function Field({ id, label, required, error, children, hint }: { id: string; label: string; required?: boolean; error?: string | undefined; children: ReactNode; hint?: string }) {
  return (
    <div className="space-y-1.5">
      <label htmlFor={id} className="block text-sm font-medium text-foreground">
        {label} {required ? <span className="text-destructive" aria-hidden>*</span> : <span className="text-muted-foreground font-normal">(optional)</span>}
      </label>
      {children}
      {hint && !error && <p className="text-xs text-muted-foreground">{hint}</p>}
      {error && <p id={`${id}-error`} role="alert" className="text-sm text-destructive">{error}</p>}
    </div>
  );
}

export function Honeypot({ value, onChange }: { value: string; onChange: (v: string) => void }) {
  return (
    <div aria-hidden className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
      <label>Website<input tabIndex={-1} autoComplete="off" value={value} onChange={(e) => onChange(e.target.value)} /></label>
    </div>
  );
}

export function SelectChevron({ className }: { className?: string }) {
  return <span className={cn("pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-muted-foreground", className)} aria-hidden>▾</span>;
}

export const dialogClass =
  "max-h-[calc(100dvh-2rem)] w-[calc(100%-1.5rem)] max-w-xl overflow-y-auto rounded-3xl border-border bg-popover p-6 shadow-soft sm:p-9";
