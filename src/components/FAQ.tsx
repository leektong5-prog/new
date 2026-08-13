import { useState } from "react";
import { useReveal } from "../hooks/useReveal";
import { cn } from "../utils/cn";

const faqs = [
  {
    q: "How much does a solar system actually cost in Australia?",
    a: "An average 6.6 kW home system runs $5,500–$8,000 after the STC rebate (roughly $1,100–$1,600/W installed inc. GST), depending on roof type, panel choice, and installer. Larger 10 kW systems are typically $8,500–$12,000 after STC. We itemise every dollar in your quote — all prices include GST, and we show the STC rebate as a separate line so you can see exactly what you're paying for.",
  },
  {
    q: "What's the STC rebate and do I qualify?",
    a: "The Small-scale Technology Certificate (STC) rebate is a federal incentive available to every Australian homeowner who installs an eligible system with a CEC-accredited installer using CEC-approved products. It's applied as a point-of-sale discount — you don't claim it on your tax return. Value depends on system size and your postcode zone: a 6.6 kW system typically gets $2,600–$3,200, a 10 kW system $4,000–$4,800. Some states add their own rebates on top (e.g. VIC Solar Homes, QLD battery rebates). We handle the paperwork — the rebate comes off your invoice before you pay.",
  },
  {
    q: "How long does installation take?",
    a: "The physical install is almost always one day, 7am–5pm. The longer part is permitting and utility interconnection — usually 2–6 weeks depending on your town. We handle all of it. You show up for a 20-minute walkthrough at the end.",
  },
  {
    q: "Will it work if my roof is shaded or doesn't face north?",
    a: "Usually yes. In Australia, a north-facing roof is ideal, but east and west still generate ~85% of a north-facing system. We accurately model your exact roof using 3D satellite imagery and LiDAR shading data, and specify microinverters (Enphase IQ8) or optimizers where needed so a shaded panel doesn't drag down the whole array. If your roof genuinely won't work, we'll tell you — we don't design systems that don't pay back.",
  },
  {
    q: "Who actually installs my system?",
    a: "OpenSolar Energy is a solar retailer — we custom design your system, manage your project end-to-end, and hold the contract with you. The actual installation is performed by an independent CEC-accredited electrical contractor we engage specifically for your job. Before we send anyone to your roof, we verify their CEC accreditation, state electrical contractor licence, and public-liability insurance. You get a Certificate of Compliance (Electrical Work) at the end of every job, and under the Australian Consumer Law we remain the party responsible to you for the goods and services supplied.",
  },
  {
    q: "What maintenance do the panels need?",
    a: "Almost none. Rain keeps them clean in most climates; a hose-off once a year in dusty areas is plenty. Microinverters have no moving parts. Our app monitors every panel individually and alerts us (not just you) if something drops below expected production.",
  },
  {
    q: "What happens if I sell my house?",
    a: "Owned systems transfer with the home and typically add $10,000–$20,000 in resale value per CoreLogic and Origin Energy research. If you financed with a loan, it's paid off at settlement like any other encumbrance. We've handled 400+ of these transfers — your conveyancer or real-estate agent just contacts us and we update the monitoring account, warranty registration, and STC paperwork.",
  },
  {
    q: "What are my rights if something goes wrong?",
    a: "Under the Australian Consumer Law, our goods and services come with guarantees that cannot be excluded. You're entitled to a repair, replacement, or refund for a major failure, and compensation for any reasonably foreseeable loss. On top of your ACL rights, we provide a 10-year workmanship warranty and full manufacturer warranties (15–25 years on panels, 10–25 years on inverters). If we can't resolve a complaint, you can escalate to the Clean Energy Council, your state fair-trading body, or the ACCC — see our Complaints page.",
  },
  {
    q: "What about feed-in tariffs — do I get paid for extra power?",
    a: "Yes. When your system generates more than you use, the excess flows back to the grid and your retailer pays you a feed-in tariff (FiT). Rates vary: roughly 3–10c/kWh depending on your retailer and state. We'll model your expected FiT income in your quote so you see the full picture — self-consumption savings plus export credits.",
  },
  {
    q: "What if my roof needs replacing soon?",
    a: "We'll tell you upfront. If your roof has less than ~10 years of life left, we recommend doing it first — we can coordinate with our roofing partner and often bundle pricing. Putting new panels on a dying roof is the #1 mistake homeowners make.",
  },
];

export function FAQ() {
  const ref = useReveal<HTMLElement>();
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="faq" ref={ref} className="relative py-24 sm:py-32 border-t border-white/5">
      <div className="mx-auto max-w-4xl px-5 sm:px-8">
        <div className="text-center mb-14">
          <div className="reveal text-xs font-semibold tracking-[0.22em] text-solar-500 uppercase mb-4">
            FAQ
          </div>
          <h2 className="reveal reveal-delay-1 text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight text-white leading-[1.02]">
            Real questions, straight answers.
          </h2>
          <p className="reveal reveal-delay-2 mt-5 text-ink-200/80 max-w-xl mx-auto">
            Nothing is buried in fine print. If we can't answer it here, Sunny (our
            chatbot) or a real human can — whichever you prefer.
          </p>
        </div>

        <div className="reveal reveal-delay-2 rounded-2xl border border-white/10 bg-ink-900 overflow-hidden divide-y divide-white/5">
          {faqs.map((f, i) => {
            const isOpen = open === i;
            return (
              <div key={f.q}>
                <button
                  onClick={() => setOpen(isOpen ? null : i)}
                  className="w-full flex items-start gap-5 justify-between text-left p-6 sm:p-7 hover:bg-ink-850 transition-colors"
                >
                  <span className="text-base sm:text-lg font-semibold text-white pr-2">{f.q}</span>
                  <span
                    className={cn(
                      "mt-1 shrink-0 inline-flex h-7 w-7 items-center justify-center rounded-full border transition-all",
                      isOpen ? "border-solar-500 bg-solar-500 text-ink-950 rotate-45" : "border-white/15 text-white",
                    )}
                    aria-label={isOpen ? "Close" : "Open"}
                  >
                    <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
                      <path d="M12 5v14M5 12h14" />
                    </svg>
                  </span>
                </button>
                <div
                  className={cn(
                    "grid transition-all duration-300 ease-out",
                    isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0",
                  )}
                >
                  <div className="overflow-hidden">
                    <p className="px-6 sm:px-7 pb-7 text-ink-200/90 leading-relaxed">
                      {f.a}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
