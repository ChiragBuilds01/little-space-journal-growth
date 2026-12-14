import { Link } from "@tanstack/react-router";
import { BRAND } from "@/lib/site-config";
import { LogoMark } from "./Logo";

export function Footer() {
  const linkCls = "text-muted-foreground transition-colors hover:text-primary";
  return (
    <footer id="contact" className="border-t border-border bg-secondary">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-14 sm:px-8 md:grid-cols-[1.5fr_1fr_1fr_1fr]">
        <div className="max-w-sm">
          <Link to="/" hash="top" className="flex items-center gap-2.5"><LogoMark /><span className="font-serif text-2xl font-semibold">{BRAND.name}</span></Link>
          <p className="mt-4 leading-relaxed text-muted-foreground">{BRAND.description}</p>
        </div>
        <div>
          <h2 className="eyebrow mb-4">Explore</h2>
          <ul className="space-y-2.5 text-sm">
            <li><Link to="/" hash="top" className={linkCls}>Home</Link></li>
            <li><Link to="/" hash="story" className={linkCls}>About</Link></li>
            <li><Link to="/" hash="journal" className={linkCls}>Journaling</Link></li>
            <li><Link to="/" hash="consultation" className={linkCls}>Contact</Link></li>
          </ul>
        </div>
        <div>
          <h2 className="eyebrow mb-4">Legal</h2>
          <ul className="space-y-2.5 text-sm">
            <li><Link to="/privacy" className={linkCls}>Privacy Policy</Link></li>
            <li><Link to="/terms" className={linkCls}>Terms &amp; Conditions</Link></li>
            <li><Link to="/palette" className={linkCls}>Brand palette</Link></li>
          </ul>
        </div>
        <div>
          <h2 className="eyebrow mb-4">Follow</h2>
          <ul className="space-y-2.5 text-sm">
            <li><a href={BRAND.instagram} target="_blank" rel="noopener noreferrer" className={linkCls}>Instagram</a></li>
            <li><a href={BRAND.pinterest} target="_blank" rel="noopener noreferrer" className={linkCls}>Pinterest</a></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-border">
        <p className="mx-auto max-w-7xl px-5 py-6 text-xs text-muted-foreground sm:px-8">© {new Date().getFullYear()} {BRAND.name}. All rights reserved. Journaling resources only — not therapy, medical or mental-health advice.</p>
      </div>
    </footer>
  );
}
