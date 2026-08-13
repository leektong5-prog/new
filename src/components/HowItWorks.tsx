import { useReveal } from "../hooks/useReveal";

const steps = [
  {
    n: "01",
    title: "Free site assessment",
    body: "A certified designer reviews your roof, panel orientation options, shading, and last 12 months of usage. Takes 30 minutes — in person or over video.",
    detail: "Day 1",
  },
  {
    n: "02",
    title: "Your custom design",
    body: "We model exactly how much you'll generate, what you'll save, and your true payback. No inflated numbers — you see the same spreadsheet we do.",
    detail: "Days 2–5",
  },
  {
    n: "03",
    title: "One-day install",
    body: "Our in-house crew handles permits, utility paperwork, and the install itself. Most homes are up and running in a single day with zero surprise fees.",
    detail: "Weeks 2–6",
  },
  {
    n: "04",
    title: "Start saving",
    body: "The meter spins backwards. You watch production in our app, and your next bill drops by 70–90%. We monitor it with you for 25 years.",
    detail: "Day one, forever",
  },
];

export function HowItWorks() {
  const ref = useReveal<HTMLElement>();
  return (
    <section id="how" ref={ref} className="relative py-24 sm:py-32 border-t border-white/5">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-14">
          <div className="max-w-2xl">
            <div className="reveal text-xs font-semibold tracking-[0.22em] text-solar-500 uppercase mb-4">
              The Process
            </div>
            <h2 className="reveal reveal-delay-1 text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight text-white leading-[1.02]">
              From curious to generating power — in about <span className="text-solar-500">six weeks</span>.
            </h2>
          </div>
          <p className="reveal reveal-delay-2 md:max-w-sm text-ink-200/80 text-base leading-relaxed">
            No door-to-door sales pitch. No pushy call center. Just a clear plan and
            an honest price.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-px bg-white/5 rounded-2xl overflow-hidden border border-white/10">
          {steps.map((s, i) => (
            <div
              key={s.n}
              className={`reveal reveal-delay-${i + 1} relative bg-ink-900 p-7 hover:bg-ink-850 transition-colors min-h-[260px] flex flex-col`}
            >
              <div className="flex items-center justify-between mb-8">
                <span className="font-mono text-sm text-solar-500 tabular">{s.n}</span>
                <span className="text-[11px] uppercase tracking-widest text-ink-300 border border-white/10 rounded-full px-2.5 py-1">
                  {s.detail}
                </span>
              </div>
              <h3 className="text-xl font-bold text-white mb-3">{s.title}</h3>
              <p className="text-sm text-ink-200/80 leading-relaxed">{s.body}</p>
              {i < steps.length - 1 && (
                <svg
                  className="hidden lg:block absolute -right-3 top-1/2 -translate-y-1/2 h-6 w-6 text-solar-500/70"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M5 12h14" /><path d="M13 5l7 7-7 7" />
                </svg>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
