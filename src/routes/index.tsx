import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { ArrowRight, Tent, Waves, Compass } from "lucide-react";
import { ACTIVITIES, IMAGES, LOCATIONS } from "@/lib/activities";
import { CardGrid } from "@/components/site/ActivityCard";
import { SearchBar } from "@/components/site/SearchBar";
import { pageHead } from "@/lib/seo";
import { useEffect } from "react";
import { useAccount } from "@/hooks/use-account";

export const Route = createFileRoute("/")({
  head: () => pageHead("Discover Tunis Beyond the Ordinary", "Find kayaking, diving, sailing and camping experiences in Tunis, Arab Tourism Capital 2027."),
  component: Index,
});

const DESTS: { name: (typeof LOCATIONS)[number]; image: string; text: string }[] = [
  { name: "Sidi Bou Said", image: IMAGES.heroKayak, text: "Cliffs, coves and sea kayaking" },
  { name: "Gammarth", image: IMAGES.campingPines, text: "Pine forest camps and beaches" },
  { name: "Carthage", image: IMAGES.diving, text: "Snorkeling near ancient ports" },
  { name: "La Goulette", image: IMAGES.sailing, text: "Sailing in the Gulf of Tunis" },
];

function Index() {
  const { user, ready } = useAccount();
  const navigate = useNavigate();
  useEffect(() => { if (ready && !user && !sessionStorage.getItem("bar-w-bhar-welcome")) void navigate({ to: "/welcome", replace: true }); }, [ready, user, navigate]);
  const featured = [ACTIVITIES[0]!, ACTIVITIES[3]!, ACTIVITIES[7]!, ACTIVITIES[5]!, ACTIVITIES[1]!, ACTIVITIES[8]!];
  return (
    <>
      <section className="relative isolate overflow-hidden">
        <img width={1672} height={941} src={IMAGES.heroKayak} alt="Kayakers on turquoise water below Sidi Bou Said" fetchPriority="high" className="absolute inset-0 -z-10 h-full w-full object-cover" />
        <div className="absolute inset-0 -z-10 bg-hero-overlay" />
        <div className="mx-auto max-w-7xl px-5 pb-20 pt-24 md:pb-28 md:pt-36">
          <p className="inline-block rounded-full bg-card/15 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-primary-foreground backdrop-blur">Tunis · Arab Tourism Capital 2027</p>
          <h1 className="mt-5 max-w-3xl font-display text-5xl leading-[1.05] text-primary-foreground md:text-7xl">Explore the Beauty of Tunis.</h1>
          <p className="mt-5 max-w-xl text-lg text-primary-foreground/90">
            Sea kayaking under Sidi Bou Said, diving off Carthage, a night under the pines of Gammarth — find and compare outdoor experiences in the capital, all in one place.
          </p>
          <div className="mt-8 flex flex-wrap gap-3"><Link to="/explore" className="rounded-full bg-secondary px-6 py-3 font-semibold text-secondary-foreground">Explore Experiences</Link><a href="#destinations" className="rounded-full border border-primary-foreground/50 px-6 py-3 font-semibold text-primary-foreground">Discover Destinations</a><Link to="/welcome" className="inline-flex items-center gap-2 px-3 py-3 text-sm text-primary-foreground"><Compass className="h-4 w-4" />Begin the Bar w Bhar journey</Link></div>
          <div className="mt-10 max-w-4xl"><SearchBar /></div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-20">
        <div className="grid gap-6 md:grid-cols-2">
          {[
            { to: "/nautical" as const, icon: Waves, title: "Nautical Activities", text: "Kayaking, paddleboarding, jet skiing, diving, snorkeling and sailing along the Gulf of Tunis.", image: IMAGES.sailing },
            { to: "/camping" as const, icon: Tent, title: "Camping & Outdoor", text: "Forest camps, seaside glamping, bivouacs and nature days within the capital.", image: IMAGES.campingPines },
          ].map((c) => (
            <Link key={c.to} to={c.to} className="group relative isolate flex min-h-80 flex-col justify-end overflow-hidden rounded-3xl p-8 text-primary-foreground">
              <img src={c.image} alt="" loading="lazy" className="absolute inset-0 -z-10 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
              <div className="absolute inset-0 -z-10 bg-hero-overlay" />
              <c.icon className="h-8 w-8 text-secondary" />
              <h2 className="mt-3 font-display text-3xl">{c.title}</h2>
              <p className="mt-2 max-w-md text-primary-foreground/85">{c.text}</p>
              <span className="mt-5 inline-flex items-center gap-2 font-semibold">Explore <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" /></span>
            </Link>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5">
        <div className="mb-8 flex items-end justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">Handpicked</p>
            <h2 className="mt-2 font-display text-4xl text-primary">Featured experiences</h2>
          </div>
          <Link to="/explore" className="hidden shrink-0 items-center gap-2 font-semibold text-primary hover:text-accent sm:inline-flex">See all <ArrowRight className="h-4 w-4" /></Link>
        </div>
        <CardGrid items={featured} />
      </section>

      <section id="destinations" className="mx-auto max-w-7xl px-5 py-20">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">Where to go</p>
        <h2 className="mt-2 font-display text-4xl text-primary">Popular destinations</h2>
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {DESTS.map((d) => (
            <Link key={d.name} to="/explore" search={{ location: d.name }} className="group overflow-hidden rounded-2xl border border-border bg-card shadow-card">
              <img src={d.image} alt={d.name} loading="lazy" className="aspect-[4/3] w-full object-cover transition-transform duration-500 group-hover:scale-105" />
              <div className="p-4">
                <h3 className="font-display text-xl text-primary">{d.name}</h3>
                <p className="text-sm text-muted-foreground">{d.text}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 pb-16"><div className="rounded-3xl border border-border bg-card p-8"><p className="text-xs font-semibold uppercase tracking-widest text-chocolate">Our community</p><h2 className="mt-3 font-display text-3xl text-primary">Stories worth sharing</h2><p className="mt-3 max-w-xl text-muted-foreground">Real traveller reviews and shared photos will appear here when experiences are available. No ratings or reviews have been verified yet.</p><Link to="/contact" className="mt-5 inline-block font-semibold text-primary underline">Share your experience</Link></div></section>

      <section className="mx-auto max-w-7xl px-5">
        <div className="flex flex-col items-start justify-between gap-6 rounded-3xl bg-secondary p-10 md:flex-row md:items-center">
          <div>
            <h2 className="font-display text-3xl text-primary">See every spot on the map</h2>
            <p className="mt-2 text-secondary-foreground/80">Beaches, camps and dive sites across the capital, side by side.</p>
          </div>
          <Link to="/map" className="rounded-full bg-primary px-6 py-3 font-semibold text-primary-foreground hover:bg-primary/90">Open the map</Link>
        </div>
      </section>
    </>
  );
}
