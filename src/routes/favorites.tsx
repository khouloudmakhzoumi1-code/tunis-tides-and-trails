import { createFileRoute, Link } from "@tanstack/react-router";
import { MapPin, Trash2 } from "lucide-react";
import { ACTIVITIES } from "@/lib/activities";
import { useFavorites } from "@/hooks/use-favorites";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/favorites")({
  head: () => pageHead("Favorites", "Your saved activities and camping locations in Tunis."),
  component: Favorites,
});

function Favorites() {
  const { ids, ready, toggle } = useFavorites();
  const items = ACTIVITIES.filter((a) => ids.includes(a.id));
  return (
    <div className="mx-auto max-w-7xl px-5 pt-10">
      <h1 className="font-display text-4xl text-primary md:text-5xl">Your favorites</h1>
      <p className="mt-2 text-muted-foreground">Saved on this device. Tap the heart on any experience to add it here.</p>
      {ready && items.length === 0 && (
        <div className="mt-10 rounded-2xl border border-dashed border-border p-14 text-center">
          <p className="text-muted-foreground">You haven't saved anything yet.</p>
          <Link to="/explore" className="mt-5 inline-block rounded-full bg-primary px-6 py-3 font-semibold text-primary-foreground">Start exploring</Link>
        </div>
      )}
      <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((a) => (
          <article key={a.id} className="overflow-hidden rounded-2xl border border-border bg-card shadow-card">
            <img src={a.image} alt={a.name} loading="lazy" className="aspect-[4/3] w-full object-cover" />
            <div className="p-5">
              <h2 className="font-display text-xl text-primary">{a.name}</h2>
              <p className="mt-1 flex items-center gap-1 text-sm text-muted-foreground"><MapPin className="h-3.5 w-3.5" />{a.location} · from {a.price} TND</p>
              <div className="mt-5 flex gap-2">
                <Link to="/activity/$id" params={{ id: a.id }} className="flex-1 rounded-full bg-primary py-2 text-center text-sm font-semibold text-primary-foreground">View Details</Link>
                <button onClick={() => toggle(a.id)} className="inline-flex items-center gap-1.5 rounded-full border border-border px-4 text-sm hover:bg-muted"><Trash2 className="h-4 w-4" />Remove</button>
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
