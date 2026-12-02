import type { ReactNode } from "react";

export function FilterSelect({ label, value, onChange, options, allLabel = "All" }: {
  label: string; value: string; onChange: (v: string) => void;
  options: readonly (string | { value: string; label: string })[]; allLabel?: string;
}) {
  return (
    <label className="flex min-w-0 flex-col gap-1 text-xs font-semibold uppercase tracking-wide text-muted-foreground">
      {label}
      <select value={value} onChange={(e) => onChange(e.target.value)} className="h-11 rounded-xl border border-input bg-card px-3 text-sm font-normal normal-case tracking-normal text-foreground outline-hidden focus:ring-2 focus:ring-ring">
        <option value="">{allLabel}</option>
        {options.map((o) => typeof o === "string" ? <option key={o} value={o}>{o}</option> : <option key={o.value} value={o.value}>{o.label}</option>)}
      </select>
    </label>
  );
}

export function FilterBar({ children }: { children: ReactNode }) {
  return <div className="grid gap-4 rounded-2xl border border-border bg-card p-5 shadow-card sm:grid-cols-2 lg:grid-cols-4">{children}</div>;
}

export function PageBanner({ image, eyebrow, title, text }: { image: string; eyebrow: string; title: string; text: string }) {
  return (
    <section className="relative isolate overflow-hidden">
      <img src={image} alt="" className="absolute inset-0 -z-10 h-full w-full object-cover" fetchPriority="high" />
      <div className="absolute inset-0 -z-10 bg-hero-overlay" />
      <div className="mx-auto max-w-7xl px-5 pb-20 pt-20 text-primary-foreground md:pt-28">
        <p className="text-xs font-semibold uppercase tracking-[0.25em] text-secondary">{eyebrow}</p>
        <h1 className="mt-3 max-w-2xl font-display text-4xl md:text-6xl">{title}</h1>
        <p className="mt-4 max-w-xl text-primary-foreground/85">{text}</p>
      </div>
    </section>
  );
}
