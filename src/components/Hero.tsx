import { useReveal } from "../hooks/useReveal";

export function Hero({ onQuote }: { onQuote: () => void }) {
  const ref = useReveal<HTMLElement>();

  return (
    <section id="top" ref={ref} className="relative overflow-hidden pt-32 pb-24 sm:pt-40 sm:pb-32">
      {/* Background: grid + sun */}
      <div className="absolute inset-0 bg-grid bg-grid-fade opacity-70 pointer-events-none" />
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-ink-950 pointer-events-none" />

      <div className="absolute -top-20 right-[-10%] sm:right-[-6%] w-[520px] h-[520px] sm:w-[680px] sm:h-[680px] pointer-events-none">
        <SunHero />
      </div>

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <div className="max-w-3xl">
          <div className="reveal inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-3 py-1.5 text-xs font-medium text-ink-200">
            <span className="inline-block h-1.5 w-1.5 rounded-full bg-solar-500 animate-pulse" />
            NSW-based · Installed by CEC-accredited contractors
          </div>

          <h1 className="reveal reveal-delay-1 mt-6 text-5xl sm:text-7xl lg:text-[88px] font-black tracking-[-0.03em] leading-[0.95] text-white">
            Own your power.
            <br />
            <span className="text-solar-500">Cut your bill</span>
            <br />
            by up to 90%.
          </h1>

          <p className="reveal reveal-delay-2 mt-6 max-w-xl text-lg sm:text-xl text-ink-200/90 leading-relaxed">
            Premium Tier-1 solar, custom designed for your roof and installed by
            CEC-accredited contractors.
            Most NSW homeowners break even in <span className="text-white font-semibold">3–5 years</span> —
            then it's basically free electricity for the next two decades.
          </p>

          <div className="reveal reveal-delay-3 mt-9 flex flex-col sm:flex-row gap-3">
            <button
              onClick={onQuote}
              className="btn-press group inline-flex items-center justify-center gap-2 rounded-full bg-solar-500 hover:bg-solar-400 text-ink-950 font-semibold px-7 py-4 text-base shadow-[0_12px_40px_-8px_rgba(255,122,26,0.55)]"
            >
              Get My Free Quote
              <svg viewBox="0 0 24 24" className="h-4 w-4 transition-transform group-hover:translate-x-0.5" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M5 12h14" /><path d="M13 5l7 7-7 7" />
              </svg>
            </button>
            <a
              href="#calculator"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-white/15 bg-white/[0.03] hover:bg-white/[0.06] text-white font-medium px-7 py-4 text-base"
            >
              Estimate my savings
            </a>
          </div>

          {/* Trust row — AU-specific */}
          <div className="reveal mt-12 grid grid-cols-3 gap-6 max-w-lg">
            {[
              { k: "25yr", v: "panel warranty" },
              { k: "~$4.5k", v: "STC rebate at POS" },
              { k: "$0", v: "down financing" },
            ].map((s) => (
              <div key={s.k} className="border-l border-white/10 pl-3">
                <div className="text-2xl sm:text-3xl font-black text-white tabular">{s.k}</div>
                <div className="text-xs sm:text-sm text-ink-300">{s.v}</div>
              </div>
            ))}
          </div>
          <p className="reveal mt-4 text-[11px] text-ink-400 leading-relaxed max-w-md">
            STC (Small-scale Technology Certificate) rebate applied as a point-of-sale
            discount. Actual value varies by system size, postcode zone, and spot price at install.
            All prices shown include GST.
          </p>
        </div>
      </div>

      {/* marquee */}
      <div className="relative mt-20 sm:mt-28 border-y border-white/5 bg-white/[0.02] py-5 overflow-hidden">
        <div className="marquee-track flex gap-12 whitespace-nowrap text-ink-300 text-sm font-medium uppercase tracking-widest">
          {Array.from({ length: 2 }).flatMap((_, i) =>
            [
              "Tier-1 REC Panels",
              "Microinverter Ready",
              "Clean Energy Council Accredited",
              "25-Year Performance Warranty",
              "Battery Compatible",
              "Smart Monitoring App",
              "Fully Insured Install",
              "No-Subcontractor Promise",
            ].map((t, j) => (
              <span key={`${i}-${j}`} className="flex items-center gap-12">
                <span className="text-ink-400">◆</span>
                <span>{t}</span>
              </span>
            )),
          )}
        </div>
      </div>
    </section>
  );
}

function SunHero() {
  return (
    <svg viewBox="0 0 600 600" className="h-full w-full" aria-hidden>
      <defs>
        <radialGradient id="heroGlow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#FF7A1A" stopOpacity="0.55" />
          <stop offset="40%" stopColor="#FF7A1A" stopOpacity="0.18" />
          <stop offset="100%" stopColor="#FF7A1A" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="heroCore" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#FFE0A8" />
          <stop offset="45%" stopColor="#FF9A3C" />
          <stop offset="100%" stopColor="#E55C00" />
        </radialGradient>
      </defs>
      {/* outer glow */}
      <circle cx="300" cy="300" r="300" fill="url(#heroGlow)" className="sun-glow" />

      {/* rotating ray ring */}
      <g className="sun-rays" style={{ transformOrigin: "300px 300px" }}>
        {Array.from({ length: 24 }).map((_, i) => {
          const angle = (i * 360) / 24;
          const long = i % 2 === 0;
          return (
            <line
              key={i}
              x1="300"
              y1={long ? "70" : "100"}
              x2="300"
              y2="150"
              stroke="#FF7A1A"
              strokeWidth={long ? "2" : "1.2"}
              strokeOpacity={long ? "0.55" : "0.3"}
              strokeLinecap="round"
              transform={`rotate(${angle} 300 300)`}
            />
          );
        })}
      </g>

      {/* inner ring */}
      <circle cx="300" cy="300" r="150" fill="none" stroke="#FF7A1A" strokeOpacity="0.35" strokeWidth="1" strokeDasharray="2 6" />

      {/* core */}
      <g className="sun-core" style={{ transformOrigin: "300px 300px" }}>
        <circle cx="300" cy="300" r="110" fill="url(#heroCore)" />
        <circle cx="300" cy="300" r="110" fill="none" stroke="#FFE0A8" strokeOpacity="0.5" strokeWidth="1" />
      </g>
    </svg>
  );
}
