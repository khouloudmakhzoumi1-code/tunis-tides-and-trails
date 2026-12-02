import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { ACTIVITIES, BUDGETS, IMAGES, LOCATIONS, NAUTICAL_TYPES, inBudget } from "@/lib/activities";
import { CardGrid } from "@/components/site/ActivityCard";
import { FilterBar, FilterSelect, PageBanner } from "@/components/site/Filters";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/nautical")({
  head: () => pageHead("Nautical Activities", "Kayaking, paddleboarding, jet skiing, diving, snorkeling and sailing in Tunis."),
  component: Nautical,
});

const DURATIONS = [
  { value: "short", label: "Up to 1.5 hours" },
  { value: "half", label: "2 – 3 hours" },
  { value: "long", label: "4 hours +" },
];

function matchDuration(h: number, d: string) {
  if (d === "short") return h <= 1.5;
  if (d === "half") return h >= 2 && h <= 3;
  if (d === "long") return h >= 4;
  return true;
}

function Nautical() {
  const [type, setType] = useState("");
  const [location, setLocation] = useState("");
  const [budget, setBudget] = useState("");
  const [duration, setDuration] = useState("");
  const items = useMemo(
    () => ACTIVITIES.filter((a) => a.category === "nautical" && (!type || a.type === type) && (!location || a.location === location) && inBudget(a.price, budget) && matchDuration(a.durationHours, duration)),
    [type, location, budget, duration],
  );
  return (
    <>
      <PageBanner image={IMAGES.sailing} eyebrow="On the water" title="Nautical Activities" text="From calm sunrise paddles to your first dive, explore the Gulf of Tunis from the sea." />
      <div className="mx-auto -mt-8 max-w-7xl px-5">
        <FilterBar>
          <FilterSelect label="Activity type" value={type} onChange={setType} options={NAUTICAL_TYPES} />
          <FilterSelect label="Location" value={location} onChange={setLocation} options={LOCATIONS} />
          <FilterSelect label="Price" value={budget} onChange={setBudget} options={BUDGETS} />
          <FilterSelect label="Duration" value={duration} onChange={setDuration} options={DURATIONS} />
        </FilterBar>
        <p className="mb-5 mt-10 text-sm text-muted-foreground">{items.length} activities</p>
        <CardGrid items={items} />
      </div>
    </>
  );
}
