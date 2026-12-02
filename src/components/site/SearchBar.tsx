import { useNavigate } from "@tanstack/react-router";
import { Search } from "lucide-react";
import { useState } from "react";
import { BUDGETS, LOCATIONS } from "@/lib/activities";

export function SearchBar({ initial }: { initial?: { q?: string; location?: string; budget?: string } }) {
  const navigate = useNavigate();
  const [q, setQ] = useState(initial?.q ?? "");
  const [location, setLocation] = useState(initial?.location ?? "");
  const [budget, setBudget] = useState(initial?.budget ?? "");
  const field = "h-12 w-full rounded-xl border border-input bg-card px-3 text-sm text-foreground outline-hidden focus:ring-2 focus:ring-ring";
  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        const search: { q?: string; location?: string; budget?: string } = {};
        if (q) search.q = q;
        if (location) search.location = location;
        if (budget) search.budget = budget;
        navigate({ to: "/explore", search });
      }}
      className="grid gap-3 rounded-2xl bg-card p-3 shadow-card md:grid-cols-[1.4fr_1fr_1fr_auto]"
    >
      <input aria-label="Activity" placeholder="Activity — kayak, camping, diving…" value={q} onChange={(e) => setQ(e.target.value)} className={field} />
      <select aria-label="Location" value={location} onChange={(e) => setLocation(e.target.value)} className={field}>
        <option value="">Any location</option>
        {LOCATIONS.map((l) => <option key={l}>{l}</option>)}
      </select>
      <select aria-label="Budget" value={budget} onChange={(e) => setBudget(e.target.value)} className={field}>
        <option value="">Any budget</option>
        {BUDGETS.map((b) => <option key={b.value} value={b.value}>{b.label}</option>)}
      </select>
      <button type="submit" className="inline-flex h-12 items-center justify-center gap-2 rounded-xl bg-accent px-6 font-semibold text-accent-foreground hover:opacity-90">
        <Search className="h-4 w-4" /> Search
      </button>
    </form>
  );
}
