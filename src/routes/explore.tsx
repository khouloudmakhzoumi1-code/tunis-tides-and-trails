import { createFileRoute } from "@tanstack/react-router";
import { LayoutGrid, Map as MapIcon } from "lucide-react";
import { useMemo, useState } from "react";
import { ACTIVITIES, inBudget, type Activity } from "@/lib/activities";
import { ActivityCard, CardGrid } from "@/components/site/ActivityCard";
import { FilterSelect } from "@/components/site/Filters";
import { SearchBar } from "@/components/site/SearchBar";
import { ClientMap } from "@/components/site/ClientMap";
import { pageHead } from "@/lib/seo";
import { cn } from "@/lib/utils";

type Search = { q?: string; location?: string; budget?: string; category?: string; sort?: string; view?: string };
const str = (v: unknown) => (typeof v === "string" && v ? v : undefined);

export const Route = createFileRoute("/explore")({
  validateSearch: (s: Record<string, unknown>): Search => {
    const out: Search = {};
    for (const k of ["q", "location", "budget", "category", "sort", "view"] as const) {
      const v = str(s[k]);
      if (v) out[k] = v;
    }
    return out;
  },
  head: () => pageHead("Explore", "Search and compare nautical and camping experiences in Tunis."),
  component: Explore,
});

function Explore() {
  const search = Route.useSearch();
  const navigate = Route.useNavigate();
  const set = (patch: Partial<Search>) =>
    navigate({ to: ".", search: (prev) => {
      const next = { ...prev, ...patch };
      (Object.keys(next) as (keyof Search)[]).forEach((k) => { if (!next[k]) delete next[k]; });
      return next;
    } });
  const [selected, setSelected] = useState<Activity | null>(null);

  const results = useMemo(() => {
    const q = (search.q ?? "").toLowerCase();
    const r = ACTIVITIES.filter(
      (a) =>
        (!q || [a.name, a.type, a.location, a.summary].some((t) => t.toLowerCase().includes(q))) &&
        (!search.location || a.location === search.location) &&
        (!search.category || a.category === search.category) &&
        inBudget(a.price, search.budget),
    );
    if (search.sort === "price-asc") r.sort((a, b) => a.price - b.price);
    if (search.sort === "price-desc") r.sort((a, b) => b.price - a.price);
    if (search.sort === "duration") r.sort((a, b) => a.durationHours - b.durationHours);
    return r;
  }, [search]);
  const isMap = search.view === "map";

  return (
    <div className="mx-auto max-w-7xl px-5 pt-10">
      <h1 className="font-display text-4xl text-primary md:text-5xl">Explore experiences</h1>
      <p className="mt-2 text-muted-foreground">Search across every nautical activity and camping spot in Tunis.</p>
      <div className="mt-6"><SearchBar key={`${search.q}-${search.location}-${search.budget}`} initial={search} /></div>
      <div className="mt-6 grid gap-4 sm:grid-cols-[1fr_1fr_auto] sm:items-end">
        <FilterSelect label="Category" value={search.category ?? ""} onChange={(v) => set({ category: v })} options={[{ value: "nautical", label: "Nautical activities" }, { value: "camping", label: "Camping & outdoor" }]} />
        <FilterSelect label="Sort by" value={search.sort ?? ""} onChange={(v) => set({ sort: v })} allLabel="Recommended" options={[{ value: "price-asc", label: "Price: low to high" }, { value: "price-desc", label: "Price: high to low" }, { value: "duration", label: "Shortest first" }]} />
        <div className="inline-flex h-11 rounded-xl border border-input bg-card p-1">
          {[{ v: "", icon: LayoutGrid, l: "Grid" }, { v: "map", icon: MapIcon, l: "Map" }].map((o) => (
            <button key={o.l} onClick={() => set({ view: o.v })} className={cn("inline-flex items-center gap-2 rounded-lg px-4 text-sm font-medium", (search.view ?? "") === o.v ? "bg-primary text-primary-foreground" : "text-foreground/70")}>
              <o.icon className="h-4 w-4" />{o.l}
            </button>
          ))}
        </div>
      </div>
      <p className="mb-5 mt-8 text-sm text-muted-foreground">
        {results.length} results{search.location ? ` in ${search.location}` : ""}
        {(search.q || search.location || search.budget || search.category) && (
          <button onClick={() => navigate({ to: ".", search: {} })} className="ml-3 font-semibold text-accent hover:underline">Clear all</button>
        )}
      </p>
      {isMap ? (
        <div className="grid gap-6 lg:grid-cols-[1fr_360px]">
          <div className="h-[560px]"><ClientMap items={results} onSelect={setSelected} /></div>
          <div>{selected ? <ActivityCard activity={selected} /> : <p className="rounded-2xl border border-dashed border-border p-8 text-center text-muted-foreground">Click a marker to see details.</p>}</div>
        </div>
      ) : (
        <CardGrid items={results} />
      )}
    </div>
  );
}
