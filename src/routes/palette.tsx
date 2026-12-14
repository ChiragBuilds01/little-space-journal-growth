import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Check, Copy, RefreshCw, RotateCcw } from "lucide-react";
import { toast } from "sonner";
import { contrast, DEFAULT_PALETTE, generatePalette, rating, type Palette } from "@/lib/palette";
import { ctaClass } from "@/components/site/Cta";

const T = "Brand Palette Generator — Little Pages";
const D = "Generate harmonious, readable color palettes for a calm journaling brand, with HEX codes, live preview and contrast checks.";

export const Route = createFileRoute("/palette")({
  component: PalettePage,
  head: () => ({
    meta: [{ title: T }, { name: "description", content: D }, { property: "og:title", content: T }, { property: "og:description", content: D }, { property: "og:type", content: "website" }, { property: "og:url", content: "/palette" }, { name: "twitter:card", content: "summary" }],
    links: [{ rel: "canonical", href: "/palette" }],
  }),
});

const LABELS: Record<keyof Palette, string> = { background: "Background", surface: "Secondary background", text: "Text", mutedText: "Secondary text", primary: "Primary accent", accent: "Secondary accent" };

function PalettePage() {
  const [p, setP] = useState<Palette>(DEFAULT_PALETTE);
  const [copied, setCopied] = useState<string | null>(null);

  async function copy(hex: string) {
    try { await navigator.clipboard.writeText(hex); setCopied(hex); toast.success(`${hex} copied`); setTimeout(() => setCopied(null), 1500); }
    catch { toast.error("Couldn't copy — please copy it manually."); }
  }

  const checks = [
    ["Text on background", p.text, p.background],
    ["Secondary text on background", p.mutedText, p.background],
    ["Text on secondary background", p.text, p.surface],
    ["Background on primary (buttons)", p.background, p.primary],
  ] as const;

  return (
    <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 md:py-24">
      <p className="eyebrow">Brand tools</p>
      <h1 className="mt-4 font-serif text-5xl sm:text-6xl">Color palette generator</h1>
      <p className="mt-5 max-w-2xl text-lg text-muted-foreground">Explore soft, harmonious palettes for your brand. The Little Pages palette is the recommended starting point.</p>
      <div className="mt-8 flex flex-wrap gap-3">
        <button type="button" className={ctaClass("primary")} onClick={() => setP(generatePalette())}><RefreshCw className="h-4 w-4" /> Generate palette</button>
        <button type="button" className={ctaClass("outline")} onClick={() => setP(DEFAULT_PALETTE)}><RotateCcw className="h-4 w-4" /> Reset to brand palette</button>
      </div>

      <ul className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
        {(Object.keys(LABELS) as (keyof Palette)[]).map((k) => (
          <li key={k} className="overflow-hidden rounded-2xl border border-border bg-card shadow-card">
            <div className="h-28" style={{ background: p[k] }} />
            <div className="p-4">
              <p className="text-xs text-muted-foreground">{LABELS[k]}</p>
              <button type="button" onClick={() => copy(p[k])} className="mt-1 flex items-center gap-2 font-mono text-sm font-medium" aria-label={`Copy ${LABELS[k]} ${p[k]}`}>
                {p[k]} {copied === p[k] ? <Check className="h-3.5 w-3.5 text-primary" /> : <Copy className="h-3.5 w-3.5 text-muted-foreground" />}
              </button>
            </div>
          </li>
        ))}
      </ul>

      <div className="mt-12 grid gap-8 lg:grid-cols-[1.3fr_1fr]">
        <div className="rounded-3xl p-8 sm:p-12" style={{ background: p.background, color: p.text }} aria-label="Live preview">
          <p className="text-xs font-semibold uppercase tracking-[0.22em]" style={{ color: p.primary }}>Live preview</p>
          <p className="mt-4 font-serif text-4xl leading-tight">Make time for yourself, one page at a time.</p>
          <p className="mt-4" style={{ color: p.mutedText }}>A space to pause, write, reflect and grow — one day at a time.</p>
          <div className="mt-6 rounded-2xl p-5" style={{ background: p.surface }}>
            <p className="font-serif text-xl">Gratitude corner</p>
            <p className="mt-1 text-sm" style={{ color: p.mutedText }}>Three little things that made today better…</p>
          </div>
          <div className="mt-6 flex flex-wrap gap-3">
            <span className="rounded-full px-5 py-3 text-sm font-semibold" style={{ background: p.primary, color: p.background }}>Get your free journal</span>
            <span className="rounded-full px-5 py-3 text-sm font-semibold" style={{ background: p.accent, color: p.text }}>Book a consultation</span>
          </div>
        </div>
        <div className="rounded-3xl border border-border bg-card p-6 sm:p-8">
          <h2 className="font-serif text-3xl">Readability check</h2>
          <ul className="mt-6 divide-y divide-border">
            {checks.map(([label, fg, bg]) => {
              const r = contrast(fg, bg); const g = rating(r);
              return (
                <li key={label} className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3 py-3">
                  <span className="min-w-0 text-sm">{label}</span>
                  <span className={`rounded-full px-3 py-1 text-xs font-semibold ${g === "Fail" || g === "AA Large" ? "bg-destructive/10 text-destructive" : "bg-secondary text-primary"}`}>{r.toFixed(1)}:1 · {g}</span>
                </li>
              );
            })}
          </ul>
          <p className="mt-4 text-xs text-muted-foreground">AA needs 4.5:1 for body text; 3:1 is only enough for large headings.</p>
        </div>
      </div>
    </div>
  );
}
