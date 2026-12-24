import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { Check, Clock, Heart, Mail, MapPin, Phone, Wallet } from "lucide-react";
import { useState } from "react";
import { ACTIVITIES, getActivity } from "@/lib/activities";
import { CardGrid } from "@/components/site/ActivityCard";
import { ClientMap } from "@/components/site/ClientMap";
import { useFavorites } from "@/hooks/use-favorites";
import { cn } from "@/lib/utils";
import { ReservationPreview } from "@/components/site/ReservationPreview";

export const Route = createFileRoute("/activity/$id")({
  loader: ({ params }) => {
    const activity = getActivity(params.id);
    if (!activity) throw notFound();
    return { activity };
  },
  head: ({ loaderData }) => {
    const a = loaderData?.activity;
    if (!a) return { meta: [{ title: "Activity not found | Bar w Bhar" }, { name: "robots", content: "noindex" }] };
    const t = `${a.name} | Bar w Bhar`;
    return { meta: [{ title: t }, { name: "description", content: a.summary }, { property: "og:title", content: t }, { property: "og:description", content: a.summary }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" }] };
  },
  notFoundComponent: () => (
    <div className="mx-auto max-w-xl px-5 py-24 text-center">
      <h1 className="font-display text-4xl text-primary">Activity not found</h1>
      <Link to="/explore" className="mt-6 inline-block rounded-full bg-primary px-6 py-3 font-semibold text-primary-foreground">Browse experiences</Link>
    </div>
  ),
  errorComponent: () => <p className="p-24 text-center">This activity couldn't load.</p>,
  component: Detail,
});

function Detail() {
  const { activity: a } = Route.useLoaderData();
  const [img, setImg] = useState(0);

  const { has, toggle } = useFavorites();
  const saved = has(a.id);
  const similar = ACTIVITIES.filter((x) => x.id !== a.id && x.category === a.category).slice(0, 3);

  return (
    <div className="mx-auto max-w-7xl px-5 pt-8">
      <nav className="text-sm text-muted-foreground">
        <Link to="/" className="hover:text-foreground">Home</Link> /{" "}
        <Link to={a.category === "nautical" ? "/nautical" : "/camping"} className="hover:text-foreground">{a.category === "nautical" ? "Nautical" : "Camping & Outdoor"}</Link> / <span className="text-foreground">{a.name}</span>
      </nav>
      <div className="mt-4 grid grid-cols-[minmax(0,1fr)_auto] items-start gap-4">
        <div className="min-w-0">
          <h1 className="font-display text-4xl text-primary md:text-5xl">{a.name}</h1>
          <p className="mt-2 inline-flex items-center gap-1.5 text-muted-foreground"><MapPin className="h-4 w-4" />{a.location}, Tunis</p>
        </div>
        <button onClick={() => toggle(a.id)} className="inline-flex shrink-0 items-center gap-2 rounded-full border border-border px-4 py-2 text-sm font-medium hover:bg-muted">
          <Heart className={cn("h-4 w-4", saved && "fill-destructive text-destructive")} />{saved ? "Saved" : "Save"}
        </button>
      </div>

      <div className="mt-6 grid gap-3 md:grid-cols-[3fr_1fr]">
        <img src={a.gallery[img] ?? a.image} alt={a.name} fetchPriority="high" className="aspect-[16/9] w-full rounded-2xl object-cover" />
        <div className="grid grid-cols-3 gap-3 md:grid-cols-1">
          {a.gallery.map((g, i) => (
            <button key={i} aria-label={`View image ${i + 1}`} onClick={() => setImg(i)} className={cn("overflow-hidden rounded-xl ring-offset-2 ring-offset-background", i === img && "ring-3 ring-accent")}>
              <img src={g} alt="" className="aspect-[4/3] h-full w-full object-cover" />
            </button>
          ))}
        </div>
      </div>

      <div className="mt-10 grid gap-10 lg:grid-cols-[1fr_380px]">
        <div className="space-y-10">
          <section>
            <h2 className="font-display text-2xl text-primary">About this experience</h2>
            <p className="mt-3 leading-relaxed text-foreground/85">{a.description}</p>
          </section>
          <section className="grid gap-6 sm:grid-cols-2">
            <InfoList title="Requirements" items={a.requirements} />
            <InfoList title="Equipment" items={a.equipment} />
            {a.facilities && <InfoList title="Facilities" items={a.facilities} />}
          </section>
          <section>
            <h2 className="font-display text-2xl text-primary">Location</h2>
            <div className="mt-4 h-80"><ClientMap items={[a]} /></div>
          </section>
        </div>
        <aside className="h-fit space-y-5 rounded-2xl border border-border bg-card p-6 shadow-card lg:sticky lg:top-24">
          <p className="text-sm text-muted-foreground">Indicative price from</p>
          <p className="-mt-4 text-3xl font-semibold text-primary">{a.price} TND <span className="text-base font-normal text-muted-foreground">/ person</span></p>
          <ul className="space-y-3 text-sm">
            <li className="flex gap-3"><Clock className="h-4 w-4 shrink-0 text-accent" />Duration: {a.durationLabel}</li>
            <li className="flex gap-3"><Clock className="h-4 w-4 shrink-0 text-accent" />Sample schedule: {a.hours}</li>
            <li className="flex gap-3"><Wallet className="h-4 w-4 shrink-0 text-accent" />Payment terms set by the provider</li>
          </ul>
          <div className="rounded-xl bg-muted p-4 text-sm">
            <p className="font-semibold">Provider</p>
            <p className="text-muted-foreground">Local partner — details to be confirmed</p>
            <p className="mt-2 flex items-center gap-2 text-muted-foreground"><Phone className="h-3.5 w-3.5" />+216 XX XXX XXX</p>
            <p className="flex items-center gap-2 text-muted-foreground"><Mail className="h-3.5 w-3.5" />provider@example.com</p>
          </div>
          <ReservationPreview key={a.id} activity={a} />
          <Link to="/contact" className="block w-full rounded-full border border-primary py-3 text-center font-semibold text-primary hover:bg-muted">Ask about this experience</Link>
          <p className="text-xs text-muted-foreground">Sample information — prices and availability are not confirmed.</p>
        </aside>
      </div>

      <section className="mt-12 rounded-2xl bg-muted p-6"><h2 className="font-display text-2xl text-primary">Traveller reviews</h2><p className="mt-2 text-sm text-muted-foreground">No verified reviews, ratings or traveller photos yet. These are sample experiences.</p></section>

      <section className="mt-20">
        <h2 className="mb-6 font-display text-3xl text-primary">Similar experiences</h2>
        <CardGrid items={similar} />
      </section>
    </div>
  );
}

function InfoList({ title, items }: { title: string; items: string[] }) {
  return (
    <div className="rounded-2xl bg-muted p-5">
      <h3 className="font-semibold text-primary">{title}</h3>
      <ul className="mt-3 space-y-2 text-sm">
        {items.map((i) => <li key={i} className="flex gap-2"><Check className="mt-0.5 h-4 w-4 shrink-0 text-accent" />{i}</li>)}
      </ul>
    </div>
  );
}
