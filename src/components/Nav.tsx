import { useEffect, useState } from "react";
import { cn } from "../utils/cn";
import { config, hasPhone, hasStripe } from "../config";

const links = [
  { href: "#how", label: "How it works" },
  { href: "#calculator", label: "Savings" },
  { href: "#why", label: "Why us" },
  { href: "#reviews", label: "Reviews" },
  { href: "#faq", label: "FAQ" },
];

export function Nav({ onQuote }: { onQuote: () => void }) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-40 transition-all duration-300",
        scrolled
          ? "bg-ink-950/80 backdrop-blur-md border-b border-white/5"
          : "bg-transparent",
      )}
    >
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-5 sm:px-8 h-16">
        <a href="#top" className="flex items-center gap-2.5 group">
          <SunMark className="h-7 w-7" />
          <span className="text-[17px] font-bold tracking-tight text-white">
            Open<span className="text-solar-500">Solar</span>
            <span className="ml-1 text-[11px] font-semibold tracking-[0.18em] text-ink-200 uppercase align-middle">Energy</span>
          </span>
        </a>

        <ul className="hidden md:flex items-center gap-7">
          {links.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                className="text-sm text-ink-200/80 hover:text-white transition-colors"
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          {hasPhone && (
            <a
              href={config.phone.href}
              className="hidden sm:inline-flex items-center gap-2 text-sm text-ink-200/80 hover:text-white"
            >
              <span className="inline-block h-1.5 w-1.5 rounded-full bg-ok animate-pulse" />
              {config.phone.display}
            </a>
          )}
          {hasStripe && (
            <a
              href={config.stripePaymentLink}
              target="_blank"
              rel="noopener"
              className="btn-press hidden md:inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.04] hover:bg-white/[0.08] text-white text-sm font-semibold px-4 py-2"
            >
              Reserve
            </a>
          )}
          <button
            onClick={onQuote}
            className="btn-press inline-flex items-center gap-1.5 rounded-full bg-solar-500 hover:bg-solar-400 text-ink-950 text-sm font-semibold px-4 py-2"
          >
            Get my quote
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
          <button
            onClick={() => setOpen((o) => !o)}
            className="md:hidden inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 text-white"
            aria-label="Menu"
          >
            <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth={2}>
              {open ? <path d="M6 6l12 12M18 6L6 18" /> : <><path d="M4 7h16" /><path d="M4 12h16" /><path d="M4 17h16" /></>}
            </svg>
          </button>
        </div>
      </nav>

      {open && (
        <div className="md:hidden border-t border-white/5 bg-ink-950/95 backdrop-blur-md">
          <ul className="px-5 py-4 space-y-1">
            {links.map((l) => (
              <li key={l.href}>
                <a
                  onClick={() => setOpen(false)}
                  href={l.href}
                  className="block py-2.5 text-ink-100 text-base"
                >
                  {l.label}
                </a>
              </li>
            ))}
            {hasPhone && (
              <li>
                <a href={config.phone.href} className="block py-2.5 text-ink-200 text-base">
                  Call {config.phone.display}
                </a>
              </li>
            )}
            <li className="pt-2">
              <button
                onClick={() => { setOpen(false); onQuote(); }}
                className="w-full rounded-full bg-solar-500 text-ink-950 font-semibold py-2.5"
              >
                Get my free quote
              </button>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
}

export function SunMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden>
      <defs>
        <linearGradient id="sg" x1="0" x2="1" y1="0" y2="1">
          <stop offset="0" stopColor="#FFB566" />
          <stop offset="1" stopColor="#FF7A1A" />
        </linearGradient>
      </defs>
      <g stroke="url(#sg)" strokeWidth="2" strokeLinecap="round">
        <line x1="16" y1="2" x2="16" y2="6" />
        <line x1="16" y1="26" x2="16" y2="30" />
        <line x1="2" y1="16" x2="6" y2="16" />
        <line x1="26" y1="16" x2="30" y2="16" />
        <line x1="5.9" y1="5.9" x2="8.7" y2="8.7" />
        <line x1="23.3" y1="23.3" x2="26.1" y2="26.1" />
        <line x1="26.1" y1="5.9" x2="23.3" y2="8.7" />
        <line x1="8.7" y1="23.3" x2="5.9" y2="26.1" />
      </g>
      <circle cx="16" cy="16" r="7.5" fill="url(#sg)" />
    </svg>
  );
}

function ArrowRight({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M5 12h14" /><path d="M13 5l7 7-7 7" />
    </svg>
  );
}
