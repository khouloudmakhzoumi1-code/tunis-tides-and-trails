import { Link } from "@tanstack/react-router";
import { LogoMark } from "./Logo";

export function SiteFooter() {
  return (
    <footer className="mt-24 bg-primary text-primary-foreground">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-14 md:grid-cols-4">
        <div className="md:col-span-2">
          <div className="flex items-center gap-2.5">
            <LogoMark />
            <span className="font-display text-xl">Tunis Outdoor Experiences</span>
          </div>
          <p className="mt-4 max-w-sm text-sm text-primary-foreground/70">
            Nautical activities and camping experiences in the capital — part of Tunis, Arab Tourism Capital 2027.
          </p>
        </div>
        <div className="space-y-2 text-sm">
          <p className="font-semibold">Discover</p>
          <Link to="/nautical" className="block text-primary-foreground/70 hover:text-primary-foreground">Nautical activities</Link>
          <Link to="/camping" className="block text-primary-foreground/70 hover:text-primary-foreground">Camping & outdoor</Link>
          <Link to="/map" className="block text-primary-foreground/70 hover:text-primary-foreground">Interactive map</Link>
        </div>
        <div className="space-y-2 text-sm">
          <p className="font-semibold">Platform</p>
          <Link to="/about" className="block text-primary-foreground/70 hover:text-primary-foreground">About</Link>
          <Link to="/contact" className="block text-primary-foreground/70 hover:text-primary-foreground">Contact</Link>
          <Link to="/favorites" className="block text-primary-foreground/70 hover:text-primary-foreground">Favorites</Link>
        </div>
      </div>
      <div className="border-t border-primary-foreground/10 px-5 py-5 text-center text-xs text-primary-foreground/60">
        Prices and details shown are indicative sample information and must be confirmed with providers.
      </div>
    </footer>
  );
}
