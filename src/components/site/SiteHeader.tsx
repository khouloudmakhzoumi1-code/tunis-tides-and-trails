import { Link } from "@tanstack/react-router";
import { Heart, Menu, X, UserRound, LogOut } from "lucide-react";
import { useState } from "react";
import { BrandLogo } from "./Logo";
import { LanguageSelector } from "./LanguageSelector";
import { useAccount } from "@/hooks/use-account";
import { supabase } from "@/integrations/supabase/client";
import { useQueryClient } from "@tanstack/react-query";
import { useNavigate } from "@tanstack/react-router";

const NAV = [
  { to: "/", label: "Home" },
  { to: "/nautical", label: "Nautical" },
  { to: "/camping", label: "Camping & Outdoor" },
  { to: "/explore", label: "Explore" },
  { to: "/map", label: "Map" },
  { to: "/about", label: "About" },
  { to: "/contact", label: "Contact" },
] as const;

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const { user } = useAccount(); const queryClient = useQueryClient(); const navigate = useNavigate();
  async function signOut() { await queryClient.cancelQueries(); queryClient.clear(); await supabase.auth.signOut(); await navigate({ to: "/auth", replace: true }); }
  return (
    <header className="sticky top-0 z-[1000] border-b border-border bg-card/95 backdrop-blur">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between gap-4 px-5">
        <Link to="/" className="flex shrink-0 items-center gap-2.5">
          <BrandLogo className="w-24 md:w-28" />
        </Link>
        <nav className="hidden items-center gap-1 lg:flex">
          {NAV.map((n) => (
            <Link key={n.to} to={n.to} className="rounded-full px-2.5 py-2 text-sm font-medium text-foreground/80 transition-colors hover:bg-muted hover:text-foreground" activeProps={{ className: "bg-muted text-foreground" }}>
              {n.label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <Link to="/favorites" aria-label="Favorites" className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border hover:bg-muted">
            <Heart className="h-4 w-4" />
          </Link>
          <div className="hidden xl:block"><LanguageSelector /></div>
          {user ? <button aria-label="Sign out" title={user.email} onClick={signOut} className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border"><LogOut className="h-4 w-4" /></button> : <Link to="/auth" aria-label="Sign in" className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-primary text-primary-foreground"><UserRound className="h-4 w-4" /></Link>}
          <button onClick={() => setOpen(!open)} aria-label="Menu" aria-expanded={open} className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border lg:hidden">
            {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>
      {open && (
        <nav className="border-t border-border px-5 py-3 lg:hidden">
          <LanguageSelector />
          <Link to="/welcome" className="block px-3 py-2.5">Welcome experience</Link>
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
