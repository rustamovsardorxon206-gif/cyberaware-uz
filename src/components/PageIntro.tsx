import type { ReactNode } from "react";

export function PageIntro({ eyebrow, title, description, children }: { eyebrow: string; title: ReactNode; description: string; children?: ReactNode }) {
  return <section className="relative overflow-hidden border-b border-cyan-300/10 bg-[radial-gradient(ellipse_at_70%_0%,rgba(8,145,178,.18),transparent_45%),linear-gradient(180deg,#071326,#050B18)]">
    <div className="pointer-events-none absolute -right-20 top-0 h-72 w-72 rounded-full border border-cyan-300/10"/><div className="pointer-events-none absolute -right-10 top-10 h-52 w-52 rounded-full border border-cyan-300/10"/>
    <div className="relative mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8"><p className="text-[11px] font-bold uppercase tracking-[.25em] text-cyan-300">{eyebrow}</p><h1 className="mt-4 max-w-4xl text-4xl font-black leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-6xl">{title}</h1><p className="mt-5 max-w-2xl text-base leading-7 text-slate-400">{description}</p>{children}</div>
  </section>;
}
