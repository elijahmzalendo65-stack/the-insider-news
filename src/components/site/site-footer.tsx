import { Link } from "@tanstack/react-router";
import { CATEGORIES } from "@/lib/categories";

function TikTokIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M16.5 3c.3 2.2 1.6 3.6 3.7 3.8v2.4c-1.2.1-2.3-.2-3.6-.9v5.9c0 4-2.9 6.8-6.8 6.1-2.6-.5-4.3-2.6-4.3-5.1 0-3 2.6-5.2 5.7-4.8v2.6c-.5-.1-1-.2-1.5-.1-1.2.2-2 1.1-2 2.3 0 1.3 1 2.3 2.3 2.3 1.4 0 2.3-1 2.3-2.6V3h3.5z" />
    </svg>
  );
}

function WhatsAppIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M12 2a10 10 0 0 0-8.6 15l-1.3 4.8 4.9-1.3A10 10 0 1 0 12 2zm0 1.8a8.2 8.2 0 0 1 6.9 12.6l-.2.3.8 2.8-2.9-.8-.3.2A8.2 8.2 0 1 1 12 3.8zm-3 3.6c-.2 0-.4.1-.6.3-.2.2-.8.8-.8 1.9s.8 2.2.9 2.4c.1.2 1.6 2.6 4 3.5 2 .8 2.4.6 2.8.6.5 0 1.4-.6 1.6-1.1.2-.6.2-1 .1-1.1l-.5-.2c-.3-.1-1.4-.7-1.6-.8-.2-.1-.4-.1-.5.1l-.7.9c-.1.2-.3.2-.5.1-.3-.1-1.1-.4-2-1.2-.7-.6-1.2-1.4-1.3-1.6-.1-.2 0-.4.1-.5l.4-.4.2-.4v-.4c0-.1-.5-1.3-.7-1.8-.2-.4-.4-.4-.5-.4z" />
    </svg>
  );
}

function TelegramIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M21.9 4.3 18.6 20c-.2 1-.9 1.3-1.8.8l-4.9-3.6-2.4 2.3c-.3.3-.5.5-1 .5l.3-4.9 9-8.1c.4-.3-.1-.5-.6-.2L6.3 13.2l-4.8-1.5c-1-.3-1-1 .2-1.5l18.7-7.2c.9-.3 1.6.2 1.3 1.3z" />
    </svg>
  );
}

function XIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24h-6.66l-5.214-6.817-5.967 6.817H1.683l7.73-8.835L1.254 2.25h6.83l4.713 6.231 5.447-6.231zm-1.161 17.52h1.833L7.084 4.126H5.117l11.966 15.644z" />
    </svg>
  );
}

const SOCIALS = [
  { name: "X", href: "https://x.com/the_insidercom", Icon: XIcon },
  { name: "TikTok", href: "https://www.tiktok.com/@theinsider.com", Icon: TikTokIcon },
  { name: "WhatsApp", href: "https://whatsapp.com/channel/0029VbDdVPB5a24AZ00WO542", Icon: WhatsAppIcon },
  { name: "Telegram", href: "https://t.me/Gossipclubkenya", Icon: TelegramIcon },
];

export function SiteFooter() {
  return (
    <footer className="mt-16 bg-ink text-ink-foreground">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-12 sm:grid-cols-2 md:grid-cols-4">
        <div className="sm:col-span-2 md:col-span-1">
          <span className="font-display text-2xl font-black">
            The <span className="text-primary">Insider</span>
          </span>
          <p className="mt-3 max-w-xs text-sm text-ink-foreground/70">
            NEWS BEYOUND THE HAEDLINES
          </p>
          <div className="mt-4 flex items-center gap-3">
            {SOCIALS.map(({ name, href, Icon }) => (
              <a
                key={name}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`The Insider on ${name}`}
                className="flex size-9 items-center justify-center rounded-full bg-white/10 text-ink-foreground/80 transition-colors hover:bg-primary hover:text-primary-foreground"
              >
                <Icon className="size-5" />
              </a>
            ))}
          </div>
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
            Privacy
          </h4>
          <p className="mt-3 text-sm text-ink-foreground/70">
            
              Your privacy matters to us. The Insider safeguards your personal information and uses it only to enhance your experience on our platform.

          </p>
          
        </div>
        <div>
          <h4 className="text-xs font-bold uppercase tracking-widest text-ink-foreground/60">
            About
          </h4>
          <p className="mt-3 text-sm text-ink-foreground/70">
            The Insider is dedicated to delivering accurate, timely and insightful journalism that goes beyond the headlines, helping readers understand the stories that shape our world.
          </p>
            <div>
          <h4 className="text-xs font-bold uppercase tracking-widest text-ink-foreground/60">
            Contact Us
          </h4>
          <Link
            to="https://t.me/Mrurbanke"
            className="mt-3 inline-block text-sm text-ink-foreground/80 hover:text-primary"
          >
             https://t.me/Mrurbanke
          </Link>
          
          
        </div> 
          

          
          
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
