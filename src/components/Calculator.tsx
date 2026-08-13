import { useMemo, useState } from "react";
import { useReveal } from "../hooks/useReveal";
import { cn } from "../utils/cn";
import { config, formatAUD } from "../config";

const ROOFS = [
  { id: "metal", label: "Colorbond / metal", note: "Fastest install", mult: 0.97 },
  { id: "tile",  label: "Tile / terracotta", note: "Standard AU",   mult: 1.00 },
  { id: "slate", label: "Slate / heritage",  note: "Requires care", mult: 1.18 },
  { id: "flat",  label: "Flat / low slope",  note: "Tilt racking",  mult: 1.08 },
];

export function Calculator() {
  const ref = useReveal<HTMLElement>();
  const [bill, setBill] = useState(280);   // typical AU monthly bill
  const [roof, setRoof] = useState("tile");

  const result = useMemo(() => {
    // AU assumptions
    const rate = 0.33;              // $/kWh typical AU grid rate (inc. GST)
    const productionPerKw = 1500;   // kWh/kW/yr AU avg (better sun than US)
    const installCostPerW = 1.55;   // $/W installed before STC (AU avg)
    const stcPerW = 0.40;           // $/W STC rebate indicative

    const monthlyKwh = bill / rate;
    const annualKwh = monthlyKwh * 12;
    const targetOffset = 0.85;
    const systemKw = Math.max(3, Math.min(13.5, (annualKwh * targetOffset) / productionPerKw));

    const roofMult = ROOFS.find((r) => r.id === roof)?.mult ?? 1;
    const grossCost = systemKw * 1000 * installCostPerW * roofMult; // inc. GST
    const stcRebate = systemKw * 1000 * stcPerW;
    const netCost = grossCost - stcRebate;
    const annualSavings = systemKw * productionPerKw * rate * 0.85; // self-consumption factor
    const monthlySavings = annualSavings / 12;
    const payback = netCost / annualSavings;
    const lifetime25 = annualSavings * 25 - netCost;
    return {
      systemKw: Math.round(systemKw * 10) / 10,
      monthlySavings: Math.round(monthlySavings),
      annualSavings: Math.round(annualSavings),
      payback: Math.round(payback * 10) / 10,
      lifetime25: Math.round(lifetime25),
      grossCost: Math.round(grossCost),
      stcRebate: Math.round(stcRebate),
      netCost: Math.round(netCost),
      panels: Math.ceil(systemKw / 0.44),
    };
  }, [bill, roof]);

  return (
    <section id="calculator" ref={ref} className="relative py-24 sm:py-32 bg-ink-900/40 border-t border-white/5">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-start">
          <div>
            <div className="reveal text-xs font-semibold tracking-[0.22em] text-solar-500 uppercase mb-4">
              Savings Estimator
            </div>
            <h2 className="reveal reveal-delay-1 text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight text-white leading-[1.02]">
              See what the sun can do for your bill.
            </h2>
            <p className="reveal reveal-delay-2 mt-5 text-ink-200/80 max-w-lg leading-relaxed">
              Slide in your average quarterly or monthly power bill, pick your roof type.
              We'll give you an honest ballpark — system size, STC rebate, payback, and
              25-year savings — using typical Australian production data.
            </p>

            <div className="reveal reveal-delay-3 mt-10 space-y-8 rounded-2xl border border-white/10 bg-ink-950/60 p-6 sm:p-8">
              <div>
                <div className="flex items-baseline justify-between mb-3">
                  <label className="text-sm font-semibold text-white">Average monthly power bill</label>
                  <span className="font-mono text-2xl font-bold text-solar-500 tabular">${bill}</span>
                </div>
                <input
                  type="range" min={100} max={800} step={5} value={bill}
                  onChange={(e) => setBill(parseInt(e.target.value))}
                  className="os-range w-full"
                />
                <div className="flex justify-between text-xs text-ink-400 mt-1.5 font-mono tabular">
                  <span>$100</span><span>$800+</span>
                </div>
              </div>

              <div>
                <label className="text-sm font-semibold text-white block mb-3">Roof type</label>
                <div className="grid grid-cols-2 gap-2">
                  {ROOFS.map((r) => (
                    <button
                      key={r.id}
                      onClick={() => setRoof(r.id)}
                      className={cn(
                        "text-left rounded-xl border p-3 transition-all",
                        roof === r.id
                          ? "border-solar-500 bg-solar-500/10 ring-1 ring-solar-500/40"
                          : "border-white/10 bg-white/[0.02] hover:border-white/20",
                      )}
                    >
                      <div className="text-sm font-semibold text-white">{r.label}</div>
                      <div className="text-xs text-ink-300 mt-0.5">{r.note}</div>
                    </button>
                  ))}
                </div>
              </div>

              <p className="text-[11px] text-ink-400 leading-relaxed">
                {config.compliance.savingsDisclaimer} STC rebate shown is indicative,
                calculated at the current deeming rate and STC spot price; final value is
                locked at install date. All figures include GST.
              </p>
            </div>
          </div>

          <div className="reveal reveal-delay-2 lg:sticky lg:top-24">
            <div className="relative rounded-3xl border border-solar-500/30 bg-gradient-to-b from-ink-900 to-ink-950 p-7 sm:p-9 overflow-hidden">
              <div className="absolute -top-24 -right-24 w-64 h-64 rounded-full bg-solar-500/15 blur-3xl pointer-events-none" />

              <div className="text-xs font-semibold tracking-[0.22em] text-solar-500 uppercase mb-2">
                Your estimated savings
              </div>
              <div className="text-sm text-ink-300 mb-6">
                Based on a <span className="text-white font-semibold tabular">{result.systemKw} kW</span> system · <span className="text-white font-semibold tabular">{result.panels}</span> panels · all prices inc. GST
              </div>

              <div className="grid grid-cols-2 gap-4 mb-6">
                <Stat label="Monthly savings" value={`$${result.monthlySavings}`} accent />
                <Stat label="Annual savings" value={`$${result.annualSavings.toLocaleString("en-AU")}`} accent />
                <Stat label="25-year savings" value={`$${result.lifetime25.toLocaleString("en-AU")}`} />
                <Stat label="Break-even" value={`${result.payback} yrs`} />
              </div>

              <div className="divider-solar my-6" />

              {/* STC / price breakdown */}
              <div className="space-y-2 font-mono text-sm tabular">
                <Row label="Gross price (inc. GST)" value={formatAUD(result.grossCost, { showGst: false })} />
                <Row label="Less: STC rebate (indicative)" value={`− ${formatAUD(result.stcRebate, { showGst: false })}`} negative />
                <div className="flex items-center justify-between pt-2 border-t border-white/5">
                  <span className="text-white font-semibold">Net price after STC</span>
                  <span className="text-solar-500 font-bold text-lg">{formatAUD(result.netCost)}</span>
                </div>
              </div>

              <a
                href="#faq"
                className="mt-5 inline-block text-xs text-solar-400 hover:text-solar-300 underline underline-offset-4"
              >
                How we calculate this →
              </a>

              <div className="mt-6 rounded-xl bg-solar-500/10 border border-solar-500/30 p-4 text-sm text-solar-300 leading-relaxed">
                <strong className="text-white">Want an exact number?</strong> A CEC-accredited
                designer from {config.brandShort} will confirm your savings to the dollar
                in a 20-minute site survey — including your exact feed-in tariff and every
                state rebate you qualify for.
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Row({ label, value, negative }: { label: string; value: string; negative?: boolean }) {
  return (
    <div className="flex items-center justify-between">
      <span className="text-ink-300">{label}</span>
      <span className={cn(negative ? "text-ok" : "text-white")}>{value}</span>
    </div>
  );
}

function Stat({ label, value, accent }: { label: string; value: string; accent?: boolean }) {
  return (
    <div className={cn(
      "rounded-xl border p-4",
      accent ? "border-solar-500/40 bg-solar-500/5" : "border-white/10 bg-white/[0.02]",
    )}>
      <div className="text-[11px] uppercase tracking-widest text-ink-300">{label}</div>
      <div className={cn(
        "font-mono text-3xl font-black mt-2 tabular",
        accent ? "text-solar-500" : "text-white",
      )}>
        {value}
      </div>
    </div>
  );
}
