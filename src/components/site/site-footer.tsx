import { Link } from "@tanstack/react-router";
import { CATEGORIES } from "@/lib/categories";

export function SiteFooter() {
  return (
    <footer className="mt-16 bg-ink text-ink-foreground">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-12 sm:grid-cols-2 md:grid-cols-4">
        <div className="sm:col-span-2 md:col-span-1">
          <span className="font-display text-2xl font-black">
            The <span className="text-primary">Insider</span>
          </span>
          <p className="mt-3 max-w-xs text-sm text-ink-foreground/70">
            Breaking news, trusted reporting and bold storytelling from Africa and the world.
          </p>
        </div>
        <div>
          <h4 className="text-xs font-bold uppercase tracking-widest text-ink-foreground/60">
            Sections
          </h4>
          <ul className="mt-3 space-y-2 text-sm">
            <li>
              <Link to="/" className="text-ink-foreground/80 hover:text-primary">
                Home
              </Link>
            </li>
            {CATEGORIES.map((c) => (
              <li key={c.slug}>
                <Link to={c.to} className="text-ink-foreground/80 hover:text-primary">
                  {c.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h4 className="text-xs font-bold uppercase tracking-widest text-ink-foreground/60">
            Coverage
          </h4>
          <ul className="mt-3 space-y-2 text-sm text-ink-foreground/80">
            <li>Breaking News</li>
            <li>Top Headlines</li>
            <li>Trending Stories</li>
          </ul>
        </div>
        <div>
          <h4 className="text-xs font-bold uppercase tracking-widest text-ink-foreground/60">
            About
          </h4>
          <p className="mt-3 text-sm text-ink-foreground/70">
            News beyond the headlines — politics, business, technology and sports.
          </p>
          <Link
            to="/trust"
            className="mt-3 inline-block text-sm text-ink-foreground/80 hover:text-primary"
          >
            Trust &amp; Privacy
          </Link>
        </div>

      </div>
      <div className="border-t border-white/10 py-5">
        <p className="mx-auto max-w-6xl px-4 text-xs text-ink-foreground/50">
          © {new Date().getFullYear()} The Insider. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
