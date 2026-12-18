import type { ReactNode } from "react";

export function PageIntro({
  eyebrow,
  title,
  description,
  children,
}: {
  eyebrow: string;
  title: ReactNode;
  description: string;
  children?: ReactNode;
}) {
  return (
    <section className="relative overflow-hidden border-b border-line/70 bg-gradient-to-b from-surface-2/65 via-surface to-canvas dark:border-storm-700/45 dark:from-storm-900 dark:via-storm-950 dark:to-storm-950">
      <div className="cyber-grid pointer-events-none absolute inset-0 opacity-60 dark:opacity-40" />
      <div className="pointer-events-none absolute -right-20 top-0 h-72 w-72 rounded-full border border-sky-500/15 dark:border-cyan-400/15" />
      <div className="pointer-events-none absolute -right-10 top-10 h-52 w-52 rounded-full border border-indigo-500/15 dark:border-storm-500/20" />
      <div className="relative mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-18 lg:px-8">
        <p className="text-[11px] font-bold uppercase tracking-[.22em] text-sky-700 dark:text-cyan-300">
          {eyebrow}
        </p>
        <h1 className="mt-3.5 max-w-4xl text-4xl font-black leading-[1.08] tracking-tight text-ink sm:text-5xl lg:text-6xl">
          {title}
        </h1>
        <p className="mt-4 max-w-2xl text-base leading-7 text-ink-muted">
          {description}
        </p>
        {children}
      </div>
    </section>
  );
}
