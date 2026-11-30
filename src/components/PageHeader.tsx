import type { ReactNode } from "react";

/** Navy title band for inner pages. */
export function PageHeader({ title, children }: { title: string; children?: ReactNode }) {
  return (
    <section className="bg-navy-950 text-paper">
      <div className="mx-auto max-w-7xl px-5 pt-16 pb-14 sm:px-8 sm:pt-20">
        <h1 className="rise max-w-3xl text-4xl leading-[1.08] sm:text-6xl">{title}</h1>
        {children && <div className="rise mt-6 max-w-2xl text-lg text-paper/75 [animation-delay:120ms]">{children}</div>}
        <div className="mt-12 h-px bg-gradient-to-r from-gold-500/70 via-gold-500/20 to-transparent" />
      </div>
    </section>
  );
}
