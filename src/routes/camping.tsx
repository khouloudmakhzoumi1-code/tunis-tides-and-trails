import { createFileRoute } from "@tanstack/react-router";
import { Flame, ShowerHead, Tent, Trees } from "lucide-react";
import { useMemo, useState } from "react";
import { ACCOMMODATION_TYPES, ACTIVITIES, BUDGETS, FACILITIES, IMAGES, LOCATIONS, inBudget } from "@/lib/activities";
import { CardGrid } from "@/components/site/ActivityCard";
import { FilterBar, FilterSelect, PageBanner } from "@/components/site/Filters";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/camping")({
  head: () => pageHead("Camping & Outdoor", "Camping spots, glamping, bivouacs and nature experiences in Tunis."),
  component: Camping,
});

function Camping() {
  const [location, setLocation] = useState("");
  const [budget, setBudget] = useState("");
  const [acc, setAcc] = useState("");
  const [facility, setFacility] = useState("");
  const items = useMemo(
    () => ACTIVITIES.filter((a) => a.category === "camping" && (!location || a.location === location) && inBudget(a.price, budget) && (!acc || a.accommodation === acc) && (!facility || a.facilities?.includes(facility))),
    [location, budget, acc, facility],
  );
  return (
    <>
      <PageBanner image={IMAGES.campingPines} eyebrow="Under the stars" title="Camping & Outdoor" text="Pine forests, seaside glamping and starlit bivouacs — nature is closer to the city than you think." />
      <div className="mx-auto -mt-8 max-w-7xl px-5">
        <FilterBar>
          <FilterSelect label="Location" value={location} onChange={setLocation} options={LOCATIONS} />
          <FilterSelect label="Price" value={budget} onChange={setBudget} options={BUDGETS} />
          <FilterSelect label="Accommodation" value={acc} onChange={setAcc} options={ACCOMMODATION_TYPES} />
          <FilterSelect label="Facilities" value={facility} onChange={setFacility} options={FACILITIES} allLabel="Any" />
        </FilterBar>
        <p className="mb-5 mt-10 text-sm text-muted-foreground">{items.length} places</p>
        <CardGrid items={items} />
        <section className="mt-16 grid gap-6 rounded-3xl bg-secondary p-8 md:grid-cols-4">
          {[
            { icon: Tent, t: "Gear rental", d: "Many camps rent tents, mats and sleeping bags on site." },
            { icon: ShowerHead, t: "Facilities", d: "Check each listing for showers, toilets and electricity." },
            { icon: Flame, t: "Fires", d: "Light fires only in designated fire pits." },
            { icon: Trees, t: "Leave no trace", d: "Take your waste with you and respect wildlife." },
          ].map((x) => (
            <div key={x.t}>
              <x.icon className="h-6 w-6 text-primary" />
              <h3 className="mt-3 font-semibold text-primary">{x.t}</h3>
              <p className="mt-1 text-sm text-secondary-foreground/80">{x.d}</p>
            </div>
          ))}
        </section>
      </div>
    </>
  );
}
