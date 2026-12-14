import { cn } from "@/lib/utils";
import { useModals } from "./modal-context";
import type { ReactNode } from "react";

type Props = { action: "journal" | "consult"; variant?: "primary" | "outline" | "light"; className?: string; children: ReactNode; onClick?: () => void };

export const ctaClass = (variant: Props["variant"] = "primary") =>
  cn(
    "inline-flex min-h-12 items-center justify-center gap-2 rounded-full px-6 py-3 text-center text-sm font-semibold tracking-[0.08em] uppercase transition-all duration-300 cursor-pointer",
    variant === "primary" && "bg-primary text-primary-foreground shadow-card hover:-translate-y-0.5 hover:shadow-soft",
    variant === "outline" && "border border-foreground/25 text-foreground hover:border-primary hover:bg-card",
    variant === "light" && "bg-deep-foreground text-deep hover:-translate-y-0.5",
  );

export function Cta({ action, variant, className, children, onClick }: Props) {
  const { open } = useModals();
  return (
    <button type="button" onClick={() => { onClick?.(); open(action); }} className={cn(ctaClass(variant), className)}>
      {children}
    </button>
  );
}
