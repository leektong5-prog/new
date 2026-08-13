import { useReveal } from "../hooks/useReveal";
import { config, hasTestimonials } from "../config";

export function Testimonials() {
  const ref = useReveal<HTMLElement>();

  // Until real, permission-granted customer reviews are added to
  // config.testimonials, we show factual commitments instead.
  // Inventing testimonials breaches s18 of the Australian Consumer Law.
  if (!hasTestimonials) {
    return <Commitments innerRef={ref} />;
  }

  return (
    <section id="reviews" ref={ref} className="relative py-24 sm:py-32 bg-ink-900/40 border-t border-white/5">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-14">
          <div className="max-w-2xl">
            <div className="reveal text-xs font-semibold tracking-[0.22em] text-solar-500 uppercase mb-4">
              NSW homeowners
            </div>
            <h2 className="reveal reveal-delay-1 text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight text-white leading-[1.02]">
              Real systems. <span className="text-solar-500">Real bills.</span>
            </h2>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {config.testimonials.map((r, i) => (
            <figure
              key={r.name}
              className={`reveal reveal-delay-${i + 1} flex flex-col rounded-2xl border border-white/10 bg-ink-950 p-7 sm:p-8`}
            >
              <div className="flex gap-1 mb-5">
                {Array.from({ length: 5 }).map((_, j) => (
                  <Star key={j} className="h-4 w-4 text-solar-500" />
                ))}
              </div>
              <blockquote className="text-white text-lg leading-relaxed flex-1">
                "{r.quote}"
              </blockquote>
              <figcaption className="mt-6 pt-6 border-t border-white/5">
                <div className="flex items-center gap-3">
                  <Avatar name={r.name} />
                  <div>
                    <div className="text-sm font-semibold text-white">{r.name}</div>
                    <div className="text-xs text-ink-300">{r.loc}</div>
                  </div>
                </div>
                <div className="mt-4 flex flex-wrap items-center gap-2 text-xs">
                  <span className="rounded-full border border-white/10 bg-white/[0.03] px-2.5 py-1 text-ink-200 font-mono tabular">
                    {r.system}
                  </span>
                  <span className="rounded-full border border-solar-500/30 bg-solar-500/10 px-2.5 py-1 text-solar-300 font-semibold tabular">
                    {r.savings}
                  </span>
                </div>
              </figcaption>
            </figure>
          ))}
        </div>

        <p className="reveal mt-8 text-xs text-ink-400 max-w-2xl">
          Reviews published with written customer permission. System sizes and
          savings figures are taken from actual post-installation bills and
          monitoring data.
        </p>
      </div>
    </section>
  );
}

/* ─────────────────────────────────────────────────────────────
   Shown until real reviews exist. Every claim here is factual
   and verifiable — no invented social proof.
   ───────────────────────────────────────────────────────────── */
function Commitments({ innerRef }: { innerRef: React.RefObject<HTMLElement | null> }) {
  const items = [
    {
      k: "01",
      title: "We show you the full maths",
      body: "Your quote itemises gross price, the exact STC rebate applied at point of sale, and your net cost — all inclusive of GST. No bundled 'discounts', no vague savings promises.",
    },
    {
      k: "02",
      title: "Licences verified before we book",
      body: "We check every contractor's CEC accreditation, NSW electrical contractor licence and public-liability cover before they're allowed on your roof. You can ask to see them.",
    },
    {
      k: "03",
      title: "We'll tell you when solar isn't worth it",
      body: "Heavy shading, a roof near end-of-life, or usage too low to justify a system — we'll say so and walk away. We'd rather lose the sale than sell you something that won't pay back.",
    },
    {
      k: "04",
      title: "Your rights are never excluded",
      body: "Consumer guarantees under the Australian Consumer Law apply to everything we sell, in full, always. Our warranties sit on top of those rights — never in place of them.",
    },
  ];

  return (
    <section id="reviews" ref={innerRef} className="relative py-24 sm:py-32 bg-ink-900/40 border-t border-white/5">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="max-w-2xl mb-14">
          <div className="reveal text-xs font-semibold tracking-[0.22em] text-solar-500 uppercase mb-4">
            How we operate
          </div>
          <h2 className="reveal reveal-delay-1 text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight text-white leading-[1.02]">
            No pressure. <span className="text-solar-500">No fine print.</span>
          </h2>
          <p className="reveal reveal-delay-2 mt-5 text-ink-200/80 text-lg leading-relaxed">
            We're a new NSW retailer, so we're not going to pretend we've done
            ten thousand installs. What we will do is put everything in writing
            and let the numbers speak.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {items.map((c, i) => (
            <div
              key={c.k}
              className={`reveal reveal-delay-${i + 1} rounded-2xl border border-white/10 bg-ink-950 p-7 sm:p-8 hover:border-solar-500/30 transition-colors`}
            >
              <div className="font-mono text-sm text-solar-500 tabular mb-4">{c.k}</div>
              <h3 className="text-xl font-bold text-white mb-3 leading-snug">{c.title}</h3>
              <p className="text-ink-200/80 leading-relaxed">{c.body}</p>
            </div>
          ))}
        </div>

        <div className="reveal mt-10 rounded-2xl border border-solar-500/30 bg-solar-500/5 p-6 sm:p-7 flex flex-col sm:flex-row sm:items-center gap-5 justify-between">
          <div>
            <div className="text-white font-bold text-lg">
              Early customer? We'll look after you.
            </div>
            <p className="text-ink-200/80 text-sm mt-1 max-w-xl leading-relaxed">
              We're building our reputation one install at a time. Happy to put
              you in touch with recent customers before you commit.
            </p>
          </div>
          <a
            href={`mailto:${config.email}?subject=Reference%20request`}
            className="btn-press shrink-0 inline-flex items-center justify-center gap-2 rounded-full bg-solar-500 hover:bg-solar-400 text-ink-950 font-semibold px-6 py-3 text-sm"
          >
            Ask for references
          </a>
        </div>
      </div>
    </section>
  );
}

function Star({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden>
      <path d="M12 2l2.9 6.9L22 10l-5.5 4.8L18 22l-6-3.6L6 22l1.5-7.2L2 10l7.1-1.1z" />
    </svg>
  );
}

function Avatar({ name }: { name: string }) {
  const initials = name
    .split(/[ &]+/)
    .slice(0, 2)
    .map((p) => p[0]?.toUpperCase())
    .join("");
  const hues = [24, 28, 18, 32, 12, 36];
  const hue = hues[name.charCodeAt(0) % hues.length];
  return (
    <div
      className="h-10 w-10 rounded-full flex items-center justify-center font-bold text-ink-950 text-sm"
      style={{
        background: `linear-gradient(135deg, hsl(${hue} 95% 62%), hsl(${hue} 90% 50%))`,
      }}
    >
      {initials}
    </div>
  );
}
