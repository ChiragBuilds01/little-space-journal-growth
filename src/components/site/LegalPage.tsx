import type { ReactNode } from "react";
export function LegalPage({ title, children }: { title: string; children: ReactNode }) {
  return (
    <article className="mx-auto max-w-3xl px-5 py-20 sm:px-8 md:py-28">
      <p className="eyebrow">Little Pages</p>
      <h1 className="mt-4 font-serif text-5xl sm:text-6xl">{title}</h1>
      <div className="mt-10 space-y-5 text-lg leading-relaxed text-muted-foreground [&_h2]:mt-10 [&_h2]:font-serif [&_h2]:text-3xl [&_h2]:text-foreground">{children}</div>
    </article>
  );
}
