import { Link } from "@tanstack/react-router";
import { Search, Menu, X, ShieldCheck } from "lucide-react";
import { useState } from "react";
import { CATEGORIES, type CategoryPath } from "@/lib/categories";
import { cn } from "@/lib/utils";

type NavPath = "/" | CategoryPath;

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");

  return (
    <header className="sticky top-0 z-50 bg-ink text-ink-foreground shadow-md">
      <div className="border-b border-white/10">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3">
          <Link to="/" className="group flex items-baseline gap-2" onClick={() => setOpen(false)}>
            <span className="font-display text-2xl font-black tracking-tight sm:text-3xl">
              The <span className="text-primary">Insider</span>
            </span>
            <span className="hidden text-[0.65rem] uppercase tracking-[0.25em] text-ink-foreground/60 sm:inline">
              Breaking · Trusted · Bold
            </span>
          </Link>

          <form
            action="/search"
            method="get"
            className="hidden flex-1 items-center md:flex md:max-w-sm"
          >
            <div className="relative w-full">
              <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-ink-foreground/50" />
              <input
                name="q"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search news…"
                className="w-full rounded-full border border-white/15 bg-white/5 py-2 pl-9 pr-4 text-sm text-ink-foreground placeholder:text-ink-foreground/50 focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
              />
            </div>
          </form>

          <button
            className="rounded-md p-2 hover:bg-white/10 md:hidden"
            onClick={() => setOpen((o) => !o)}
            aria-label="Toggle menu"
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </div>

      {/* Desktop nav */}
      <nav className="hidden md:block">
        <div className="mx-auto flex max-w-6xl items-center gap-1 px-4">
          <NavItem to="/" exact>
            Home
          </NavItem>
          {CATEGORIES.map((c) => (
            <NavItem key={c.slug} to={`/${c.slug}`}>
              {c.label}
            </NavItem>
          ))}
        </div>
      </nav>

      {/* Mobile nav */}
      {open && (
        <nav className="md:hidden">
          <form action="/search" method="get" className="px-4 py-3">
            <div className="relative">
              <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-ink-foreground/50" />
              <input
                name="q"
                placeholder="Search news…"
                className="w-full rounded-full border border-white/15 bg-white/5 py-2 pl-9 pr-4 text-sm placeholder:text-ink-foreground/50 focus:outline-none"
              />
            </div>
          </form>
          <div className="flex flex-col px-2 pb-3">
            <MobileItem to="/" onClick={() => setOpen(false)}>
              Home
            </MobileItem>
            {CATEGORIES.map((c) => (
              <MobileItem key={c.slug} to={`/${c.slug}`} onClick={() => setOpen(false)}>
                {c.label}
              </MobileItem>
            ))}
            <Link
              to="/auth"
              onClick={() => setOpen(false)}
              className="mt-1 flex items-center gap-2 rounded-md px-3 py-2 text-sm text-ink-foreground/70"
            >
              <ShieldCheck className="size-4" /> Admin
            </Link>
          </div>
        </nav>
      )}
    </header>
  );
}

function NavItem({
  to,
  children,
  exact,
}: {
  to: string;
  children: React.ReactNode;
  exact?: boolean;
}) {
  return (
    <Link
      to={to}
      activeOptions={{ exact }}
      className="relative px-4 py-3 text-sm font-semibold uppercase tracking-wide text-ink-foreground/80 transition-colors hover:text-ink-foreground"
      activeProps={{
        className: cn(
          "text-ink-foreground after:absolute after:inset-x-3 after:bottom-0 after:h-0.5 after:bg-primary",
        ),
      }}
    >
      {children}
    </Link>
  );
}

function MobileItem({
  to,
  children,
  onClick,
}: {
  to: string;
  children: React.ReactNode;
  onClick: () => void;
}) {
  return (
    <Link
      to={to}
      onClick={onClick}
      className="rounded-md px-3 py-2 text-base font-semibold text-ink-foreground/90 hover:bg-white/10"
      activeProps={{ className: "text-primary" }}
    >
      {children}
    </Link>
  );
}
