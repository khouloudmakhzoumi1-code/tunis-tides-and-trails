import { Link } from "@tanstack/react-router";
import { Clock, Heart, MapPin } from "lucide-react";
import type { Activity } from "@/lib/activities";
import { useFavorites } from "@/hooks/use-favorites";
import { cn } from "@/lib/utils";

export function ActivityCard({ activity }: { activity: Activity }) {
  const { has, toggle } = useFavorites();
  const saved = has(activity.id);
  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-border bg-card shadow-card transition-transform hover:-translate-y-1">
      <div className="relative aspect-[4/3] overflow-hidden">
        <img src={activity.image} alt={activity.name} loading="lazy" className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" />
        <span className={cn("absolute left-3 top-3 rounded-full px-3 py-1 text-xs font-semibold text-accent-foreground", activity.category === "nautical" ? "bg-accent" : "bg-camping")}>
          {activity.type}
        </span>
        <button
          onClick={() => toggle(activity.id)}
          aria-label={saved ? "Remove from favorites" : "Save to favorites"}
          className="absolute right-3 top-3 inline-flex h-9 w-9 items-center justify-center rounded-full bg-card/90 text-primary hover:bg-card"
        >
          <Heart className={cn("h-4 w-4", saved && "fill-destructive text-destructive")} />
        </button>
      </div>
      <div className="flex flex-1 flex-col p-5">
        <h3 className="font-display text-xl leading-snug text-primary">{activity.name}</h3>
        <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-sm text-muted-foreground">
          <span className="inline-flex items-center gap-1"><MapPin className="h-3.5 w-3.5" />{activity.location}</span>
          <span className="inline-flex items-center gap-1"><Clock className="h-3.5 w-3.5" />{activity.durationLabel}</span>
        </div>
        <div className="mt-auto flex items-end justify-between pt-5">
          <p className="text-sm text-muted-foreground">
            Sample from <span className="text-lg font-semibold text-foreground">{activity.price} TND</span>
          </p>
          <Link to="/activity/$id" params={{ id: activity.id }} className="rounded-full bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground hover:bg-primary/90">
            View Details
          </Link>
        </div>
      </div>
    </article>
  );
}

export function CardGrid({ items }: { items: Activity[] }) {
  if (!items.length)
    return <p className="rounded-2xl border border-dashed border-border p-12 text-center text-muted-foreground">No experiences match these filters. Try widening your search.</p>;
  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {items.map((a) => <ActivityCard key={a.id} activity={a} />)}
    </div>
  );
}
