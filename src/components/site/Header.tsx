import { useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";
import { Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { BRAND } from "@/lib/site-config";
import { LogoMark } from "./Logo";
import { Cta } from "./Cta";

export const NAV = [
  { label: "Home", hash: "top" },
  { label: "Our Story", hash: "story" },
  { label: "Journaling", hash: "journal" },
  { label: "Benefits", hash: "benefits" },
  { label: "FAQ", hash: "faq" },
  { label: "Contact", hash: "contact" },
] as const;

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 12);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => { document.body.style.overflow = ""; window.removeEventListener("keydown", onKey); };
  }, [open]);

  return (
    <header className={cn("sticky top-0 z-40 transition-all duration-300", scrolled || open ? "bg-background/85 shadow-card backdrop-blur-md" : "bg-transparent")}>
      <div className="mx-auto flex h-18 max-w-7xl items-center justify-between gap-4 px-5 py-3 sm:px-8">
        <Link to="/" hash="top" className="flex shrink-0 items-center gap-2.5" aria-label={`${BRAND.name} home`} onClick={() => setOpen(false)}>
          <LogoMark />
          <span className="font-serif text-2xl font-semibold">{BRAND.name}</span>
        </Link>
        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex items-center gap-7 text-sm">
            {NAV.map((n) => (
              <li key={n.hash}><Link to="/" hash={n.hash} className="text-foreground/80 transition-colors hover:text-primary">{n.label}</Link></li>
            ))}
          </ul>
        </nav>
        <div className="hidden items-center gap-2 lg:flex">
          <Cta action="journal" variant="outline" className="min-h-10 px-4 text-xs">Get your free journal</Cta>
          <Cta action="consult" className="min-h-10 px-4 text-xs">Book a free consultation</Cta>
        </div>
        <button type="button" className="grid h-11 w-11 place-items-center rounded-full border border-border bg-card lg:hidden" aria-expanded={open} aria-controls="mobile-menu" aria-label={open ? "Close menu" : "Open menu"} onClick={() => setOpen((o) => !o)}>
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>
      {open && (
        <div id="mobile-menu" className="fixed inset-x-0 bottom-0 top-18 overflow-y-auto bg-background px-6 pb-10 pt-4 animate-in fade-in slide-in-from-top-2 lg:hidden">
          <nav aria-label="Mobile">
            <ul className="divide-y divide-border">
              {NAV.map((n) => (
                <li key={n.hash}><Link to="/" hash={n.hash} onClick={() => setOpen(false)} className="block py-4 font-serif text-2xl">{n.label}</Link></li>
              ))}
            </ul>
          </nav>
          <div className="mt-8 grid gap-3">
            <Cta action="consult" onClick={() => setOpen(false)}>Book a free consultation</Cta>
            <Cta action="journal" variant="outline" onClick={() => setOpen(false)}>Get your free journal</Cta>
          </div>
          <p className="mt-8 text-center font-serif text-lg italic text-muted-foreground">{BRAND.tagline}</p>
        </div>
      )}
    </header>
  );
}
