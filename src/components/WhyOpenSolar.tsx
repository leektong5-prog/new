import { useReveal } from "../hooks/useReveal";

const cards = [
  {
    title: "Warranties that actually protect you",
    body: "25-year panel performance guarantee (min. 87% output at year 25), 12-year microinverter warranty, and a 10-year workmanship warranty provided by our installation contractor and backed by us as the retailer. All in addition to — and not in place of — your non-excludable rights under the Australian Consumer Law.",
    badge: "Protection",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 2l8 4v6c0 5-3.5 9-8 10-4.5-1-8-5-8-10V6l8-4z" />
        <path d="M9 12l2 2 4-4" />
      </svg>
    ),
  },
  {
    title: "$0-upfront plans, or pay cash",
    body: "Own it outright, or spread payments from $119/mo (comparison rate applies) through our Australian lender partners. In most cases your loan repayment is lower than your old power bill — so you save from day one. All pricing shown includes GST.",
    badge: "Financing",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <rect x="2" y="6" width="20" height="12" rx="2" />
        <circle cx="12" cy="12" r="2.5" />
        <path d="M6 10v4M18 10v4" />
      </svg>
    ),
  },
  {
    title: "Vetted CEC-accredited installers",
    body: "We're a solar retailer — we design your system and manage your project end-to-end. Installation is performed by CEC-accredited electrical contractors we engage per job. Before we send anyone to your roof, we verify their state electrical licence, public-liability insurance, and CEC status. No subcontractor roulette.",
    badge: "Installation",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M16 21v-2a4 4 0 00-4-4H7a4 4 0 00-4 4v2" />
        <circle cx="9.5" cy="7" r="4" />
        <path d="M17 11l2 2 4-4" />
      </svg>
    ),
  },
  {
    title: "Custom 3D system design",
    body: "Every system is custom-designed for your specific roof. We use real satellite imagery, LiDAR shading data, and your actual interval meter data to predict production to within ~3% of reality. You see the exact design we send to the installer before you sign anything.",
    badge: "Technology",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M3 3l18 18" /><path d="M10.5 20.5L3 13V3h10l7.5 7.5" /><path d="M13 3v7h7" />
      </svg>
    ),
  },
];

export function WhyOpenSolar() {
  const ref = useReveal<HTMLElement>();
  return (
    <section id="why" ref={ref} className="relative py-24 sm:py-32 border-t border-white/5">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="max-w-3xl mb-14">
            <div className="reveal text-xs font-semibold tracking-[0.22em] text-solar-500 uppercase mb-4">
              Why OpenSolar Energy
            </div>
            <h2 className="reveal reveal-delay-1 text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight text-white leading-[1.02]">
              The OpenSolar Energy difference.
              <br />
              <span className="text-ink-300">Built like an energy company, not a sales company.</span>
            </h2>
            <p className="reveal reveal-delay-2 mt-5 text-ink-200/80 text-lg leading-relaxed">
              The solar industry is full of operators who'll promise you the moon,
              sub the install to the cheapest crew on Craigslist, and ghost you
              when the inverter faults. We do it differently.
            </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {cards.map((c, i) => (
            <div
              key={c.title}
              className={`reveal reveal-delay-${i + 1} group relative rounded-2xl border border-white/10 bg-ink-900 p-7 sm:p-8 hover:border-solar-500/40 hover:bg-ink-850 transition-all`}
            >
              <div className="flex items-start justify-between gap-4 mb-6">
                <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-solar-500/15 text-solar-500">
                  <div className="h-5 w-5">{c.icon}</div>
                </div>
                <span className="text-[11px] uppercase tracking-widest text-ink-300 border border-white/10 rounded-full px-2.5 py-1">
                  {c.badge}
                </span>
              </div>
              <h3 className="text-xl sm:text-2xl font-bold text-white mb-3 leading-snug">
                {c.title}
              </h3>
              <p className="text-ink-200/80 leading-relaxed">{c.body}</p>
            </div>
          ))}
        </div>

        {/* Product & warranty facts — verifiable, not invented social proof */}
        <div className="reveal reveal-delay-3 mt-12 grid grid-cols-2 md:grid-cols-4 gap-px bg-white/5 rounded-2xl overflow-hidden border border-white/10">
          {[
            { k: "25yr", v: "panel performance warranty" },
            { k: "10yr", v: "workmanship warranty" },
            { k: "22.8%", v: "panel efficiency" },
            { k: "24h", v: "quote turnaround" },
          ].map((s) => (
            <div key={s.v} className="bg-ink-900 p-6 sm:p-8">
              <div className="text-3xl sm:text-4xl font-black text-white tabular">{s.k}</div>
              <div className="text-sm text-ink-300 mt-1">{s.v}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
