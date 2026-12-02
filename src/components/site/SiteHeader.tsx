import { Link } from "@tanstack/react-router";
import { Heart, Menu, X } from "lucide-react";
import { useState } from "react";
import { LogoMark } from "./Logo";

const NAV = [
  { to: "/nautical", label: "Nautical" },
  { to: "/camping", label: "Camping & Outdoor" },
  { to: "/explore", label: "Explore" },
  { to: "/map", label: "Map" },
  { to: "/about", label: "About" },
  { to: "/contact", label: "Contact" },
] as const;

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-[1000] border-b border-border bg-background/90 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-5">
        <Link to="/" className="flex shrink-0 items-center gap-2.5">
          <LogoMark />
          <span className="leading-tight">
            <span className="block font-display text-lg text-primary">Tunis Outdoor</span>
            <span className="block text-[10px] uppercase tracking-[0.2em] text-muted-foreground">Experiences</span>
          </span>
        </Link>
        <nav className="hidden items-center gap-1 lg:flex">
          {NAV.map((n) => (
            <Link key={n.to} to={n.to} className="rounded-full px-3.5 py-2 text-sm font-medium text-foreground/80 transition-colors hover:bg-muted hover:text-foreground" activeProps={{ className: "bg-muted text-foreground" }}>
              {n.label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <Link to="/favorites" aria-label="Favorites" className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border hover:bg-muted">
            <Heart className="h-4 w-4" />
          </Link>
          <Link to="/explore" className="hidden rounded-full bg-accent px-5 py-2.5 text-sm font-semibold text-accent-foreground hover:opacity-90 sm:inline-flex">
            Find an activity
          </Link>
          <button onClick={() => setOpen(!open)} aria-label="Menu" className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border lg:hidden">
            {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>
      {open && (
        <nav className="border-t border-border px-5 py-3 lg:hidden">
          {NAV.map((n) => (
            <Link key={n.to} to={n.to} onClick={() => setOpen(false)} className="block rounded-lg px-3 py-2.5 font-medium hover:bg-muted">
              {n.label}
            </Link>
          ))}
        </nav>
      )}
    </header>
  );
}
