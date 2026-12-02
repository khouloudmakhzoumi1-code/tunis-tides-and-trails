import { createFileRoute, Link } from "@tanstack/react-router";
import { Compass, Globe2, Tent, Waves } from "lucide-react";
import { IMAGES } from "@/lib/activities";
import { PageBanner } from "@/components/site/Filters";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/about")({
  head: () => pageHead("About", "Our mission: make Tunis's nautical and outdoor experiences easy to discover."),
  component: About,
});

function About() {
  return (
    <>
      <PageBanner image={IMAGES.heroKayak} eyebrow="Our mission" title="Making the outdoors of Tunis easy to discover" text="A platform created for Tunis, Arab Tourism Capital 2027." />
      <div className="mx-auto max-w-5xl px-5 pt-16">
        <div className="grid gap-10 md:grid-cols-2">
          <div>
            <h2 className="font-display text-3xl text-primary">The project</h2>
            <p className="mt-4 leading-relaxed text-foreground/85">
              Tunis has a remarkable coastline and green spaces, yet information about water sports and outdoor stays is scattered. Tunis Outdoor Experiences brings it together in one place so local and international visitors can discover, compare and plan their leisure time in the capital.
            </p>
          </div>
          <div className="space-y-5">
            {[
              { icon: Compass, t: "Centralize", d: "One place for activities, locations and practical information." },
              { icon: Globe2, t: "Welcome everyone", d: "Clear for Tunisian and international visitors alike." },
              { icon: Waves, t: "Promote the capital", d: "Showcase Tunis as a destination for active tourism in 2027 and beyond." },
            ].map((x) => (
              <div key={x.t} className="flex gap-4">
                <x.icon className="h-6 w-6 shrink-0 text-accent" />
                <div><h3 className="font-semibold text-primary">{x.t}</h3><p className="text-sm text-muted-foreground">{x.d}</p></div>
              </div>
            ))}
          </div>
        </div>
        <div className="mt-16 grid gap-6 md:grid-cols-2">
          <Link to="/nautical" className="rounded-3xl bg-primary p-8 text-primary-foreground hover:bg-primary/90">
            <Waves className="h-8 w-8 text-accent" /><h3 className="mt-4 font-display text-2xl">Nautical Activities</h3>
            <p className="mt-2 text-primary-foreground/80">Kayaking, paddleboarding, jet skiing, diving, snorkeling, sailing and more.</p>
          </Link>
          <Link to="/camping" className="rounded-3xl bg-secondary p-8 text-secondary-foreground hover:opacity-90">
            <Tent className="h-8 w-8 text-camping" /><h3 className="mt-4 font-display text-2xl text-primary">Camping & Outdoor</h3>
            <p className="mt-2 text-secondary-foreground/80">Camping spots, glamping, bivouacs and nature experiences.</p>
          </Link>
        </div>
      </div>
    </>
  );
}
