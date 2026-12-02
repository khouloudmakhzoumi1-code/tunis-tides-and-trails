import { createFileRoute, Link } from "@tanstack/react-router";
import { MapPin, X } from "lucide-react";
import { useMemo, useState } from "react";
import { ACTIVITIES, type Activity } from "@/lib/activities";
import { ClientMap } from "@/components/site/ClientMap";
import { pageHead } from "@/lib/seo";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/map")({
  head: () => pageHead("Interactive Map", "Every nautical activity and camping area in Tunis on one map."),
  component: MapPage,
});

function MapPage() {
  const [cat, setCat] = useState<"" | "nautical" | "camping">("");
  const [sel, setSel] = useState<Activity | null>(null);
  const items = useMemo(() => ACTIVITIES.filter((a) => !cat || a.category === cat), [cat]);
  return (
    <div className="mx-auto max-w-7xl px-5 pt-10">
      <h1 className="font-display text-4xl text-primary md:text-5xl">Interactive map</h1>
      <p className="mt-2 text-muted-foreground">Explore activities and camping areas across Tunis. Click a marker for details.</p>
      <div className="mt-6 flex flex-wrap gap-2">
        {[{ v: "" as const, l: "All" }, { v: "nautical" as const, l: "Nautical" }, { v: "camping" as const, l: "Camping & Outdoor" }].map((o) => (
          <button key={o.l} onClick={() => setCat(o.v)} className={cn("inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-medium", cat === o.v ? "border-primary bg-primary text-primary-foreground" : "border-border bg-card hover:bg-muted")}>
            {o.v && <span className={cn("h-2.5 w-2.5 rounded-full", o.v === "nautical" ? "bg-accent" : "bg-camping")} />}{o.l}
          </button>
        ))}
      </div>
      <div className="relative mt-6 h-[620px]">
        <ClientMap items={items} onSelect={setSel} />
        {sel && (
          <div className="absolute bottom-4 left-4 z-[500] w-[min(320px,calc(100%-2rem))] overflow-hidden rounded-2xl bg-card shadow-card">
            <img src={sel.image} alt={sel.name} className="aspect-[16/9] w-full object-cover" />
            <button onClick={() => setSel(null)} aria-label="Close" className="absolute right-2 top-2 inline-flex h-8 w-8 items-center justify-center rounded-full bg-card/90"><X className="h-4 w-4" /></button>
            <div className="p-4">
              <h2 className="font-display text-lg text-primary">{sel.name}</h2>
              <p className="flex items-center gap-1 text-sm text-muted-foreground"><MapPin className="h-3.5 w-3.5" />{sel.location} · from {sel.price} TND</p>
              <Link to="/activity/$id" params={{ id: sel.id }} className="mt-3 inline-block rounded-full bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground">View Details</Link>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
