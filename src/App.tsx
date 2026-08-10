import { FormEvent, ReactNode, useEffect, useMemo, useRef, useState } from "react";

type LegalPage = "privacy" | "terms" | "retailer" | "marketing";
type RoofType = "Tile" | "Metal" | "Colorbond" | "Flat";
type FastSunnyPhase = "location" | "details" | "quote" | "capture" | "complete";

type ChatMessage = {
  from: "sunny" | "user";
  text: string;
};

const BRAND = "openSolarEnergy";
const DOMAIN = "opensolars.net";
const SERVICE_AREA = "New South Wales";
const roofFactors: Record<RoofType, number> = {
  Tile: 1,
  Metal: 1.04,
  Colorbond: 1.05,
  Flat: 0.9,
};

function Icon({ name, className = "" }: { name: "bolt" | "up" | "right" | "check" | "close" | "menu" | "chat"; className?: string }) {
  const paths = {
    bolt: <path d="M13.4 2 5.2 13h5.9L10.6 22l8.2-11h-5.9L13.4 2Z" />,
    up: <><path d="M7 17 17 7" /><path d="M8 7h9v9" /></>,
    right: <><path d="M5 12h14" /><path d="m13 6 6 6-6 6" /></>,
    check: <path d="m5 12 4.5 4.5L19 7" />,
    close: <path d="m6 6 12 12M18 6 6 18" />,
    menu: <path d="M4 7h16M4 12h16M4 17h16" />,
    chat: <><path d="M20 11.5a7.5 7.5 0 0 1-7.5 7.5 8.2 8.2 0 0 1-3.3-.7L4 20l1.7-4.4A7.5 7.5 0 1 1 20 11.5Z" /><path d="M9 11.5h.01M12.5 11.5h.01M16 11.5h.01" strokeWidth="2.5" /></>,
  };
  return <svg className={className} viewBox="0 0 24 24" fill={name === "bolt" ? "currentColor" : "none"} stroke="currentColor" strokeWidth={name === "check" ? "2.5" : "2"} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{paths[name]}</svg>;
}

function Logo({ light = false }: { light?: boolean }) {
  return <a href="#top" className={`flex items-center gap-2.5 ${light ? "text-white" : "text-[#10202b]"}`} aria-label={`${BRAND} home`}><span className="relative grid h-8 w-8 place-items-center overflow-hidden rounded-full bg-[#ffae22] text-[#10202b]"><span className="absolute h-px w-full bg-[#10202b]/25" /><span className="absolute h-full w-px bg-[#10202b]/25" /><Icon name="bolt" className="relative h-4 w-4" /></span><span className="text-[1.08rem] font-black tracking-[-0.065em]">{BRAND}</span></a>;
}

function Reveal({ children, className = "", delay = "" }: { children: ReactNode; className?: string; delay?: string }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        element.classList.add("is-visible");
        observer.unobserve(element);
      }
    }, { threshold: 0.12 });
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return <div ref={ref} className={`reveal ${delay} ${className}`}>{children}</div>;
}

function Sun() {
  return <div className="relative h-[min(64vw,31rem)] w-[min(64vw,31rem)]" aria-hidden="true"><div className="sun-rays absolute inset-[-22%] rounded-full border border-[#ffb631]/30" /><div className="sun-rays-reverse absolute inset-[-10%] rounded-full border border-dashed border-[#ffb631]/20" /><div className="sun-core absolute inset-[21%] rounded-full bg-[#ffb321] shadow-[0_0_80px_18px_rgba(255,177,33,0.24)]" /><div className="absolute inset-[38%] rounded-full bg-[#ffe5a3]" /></div>;
}

function LegalLink({ page, openLegal, children, className = "" }: { page: LegalPage; openLegal: (page: LegalPage) => void; children: ReactNode; className?: string }) {
  return <a href={`#${page}`} onClick={(event) => { event.preventDefault(); openLegal(page); }} className={className}>{children}</a>;
}

function LegalHeading({ children }: { children: ReactNode }) {
  return <h3 className="mt-8 text-lg font-black tracking-[-0.035em] text-[#10202b]">{children}</h3>;
}

function PolicyIntro() {
  return <p className="legal-lead">Last reviewed 2026. These terms apply to {BRAND}'s website, {DOMAIN}, and our pre-contract solar proposals in {SERVICE_AREA}.</p>;
}

function PolicyContent({ page }: { page: LegalPage }) {
  if (page === "privacy") {
    return (
      <>
        <PolicyIntro />
        <LegalHeading>What we collect</LegalHeading>
        <p>We may collect your name, contact details, suburb or postcode, property and roof details, electricity-use information and the details you share in a layout or quote request. We do not ask for full payment-card details through this website.</p>
        <LegalHeading>Why we collect it</LegalHeading>
        <p>We collect information to respond to enquiries, prepare solar designs and savings estimates, arrange formal proposals, and manage our business relationships under the Australian Privacy Principles.</p>
        <LegalHeading>Disclosure and choice</LegalHeading>
        <p>As your solar retailer, we manage the complete customer journey. We only disclose necessary information to licensed electrical subcontractors, equipment manufacturers for warranty support, energy networks for grid connection, and government scheme administrators for rebates and STCs. We do not sell your personal information to third parties.</p>
      </>
    );
  }
  if (page === "terms") {
    return (
      <>
        <PolicyIntro />
        <LegalHeading>General information only</LegalHeading>
        <p>Calculator results, system-size indications, savings examples and timelines are illustrative only. They do not constitute a formal quotation, financial product advice, grid approval or a guarantee of electricity output, bill reduction or payback period.</p>
        <LegalHeading>Quotes and site conditions</LegalHeading>
        <p>A final system design, equipment selection, price, output estimate, installation timing and incentive eligibility can only be confirmed in a written contract after a comprehensive review of relevant site, electrical, network and safety information. Roof structure, shading, switchboard condition, tariffs and utility rules can affect the outcome.</p>
      </>
    );
  }
  if (page === "retailer") {
    return (
      <>
        <PolicyIntro />
        <LegalHeading>Our role as your Solar Retailer</LegalHeading>
        <p>We sell, design and manage your complete home solar system. We act as the principal contractor. This means we are directly responsible for the solar contract, the final design, securing grid-connection approval, coordinating rebates, and providing your system and workmanship warranties.</p>
        <LegalHeading>Installation and subcontracting</LegalHeading>
        <p>We work with fully qualified and licensed electrical subcontractors to perform the physical roof installation and electrical wiring work. We ensure that our subcontracted installers hold the appropriate NSW contractor licences, qualified supervisor certificates and applicable solar accreditations (like Solar Accreditation Australia) required for your project.</p>
        <LegalHeading>Important NSW customer protections</LegalHeading>
        <p>Under NSW home building law, we provide a complete written contract for all residential building work over $5,000. For jobs over $5,000, we also provide the free Building Commission NSW Consumer Building Guide. For work exceeding $20,000, we will arrange and provide the required Home Building Compensation cover certificate before requesting any payment (including a deposit) or starting installation work. NSW deposit payments are capped at a maximum of 10%.</p>
        <LegalHeading>Consumer guarantees</LegalHeading>
        <div className="legal-callout">
          <p>Our goods and services come with guarantees that cannot be excluded under the Australian Consumer Law. For major failures with the service, you are entitled:</p>
          <ul>
            <li>to cancel your service contract with us; and</li>
            <li>to a refund for the unused portion, or to compensation for its reduced value.</li>
          </ul>
          <p>You are also entitled to choose a refund or replacement for major failures with goods. If a failure with the goods or a service does not amount to a major failure, you are entitled to have the failure rectified in a reasonable time. If this is not done you are entitled to a refund for the goods and to cancel the contract for the service and obtain a refund of any unused portion.</p>
        </div>
      </>
    );
  }
  return (
    <>
      <PolicyIntro />
      <LegalHeading>No online payments are active</LegalHeading>
      <p>{DOMAIN} does not currently process card payments, deposits or Stripe Checkout. When online payments are introduced, the payment page will identify the contracting entity, amount, purpose, refund treatment and payment provider. A payment link will never replace a written NSW contract, licence details or statutory consumer rights.</p>
      <LegalHeading>Marketing choice</LegalHeading>
      <p>Marketing by email or SMS is optional. We seek consent before using contact details for promotional messages, identify ourselves in commercial messages and provide a simple, working unsubscribe option. You can withdraw consent at any time.</p>
    </>
  );
}

function LegalCentre({ active, openLegal, closeLegal }: { active: LegalPage | null; openLegal: (page: LegalPage) => void; closeLegal: () => void }) {
  if (!active) return null;
  const pages: { id: LegalPage; label: string; title: string }[] = [
    { id: "privacy", label: "Privacy", title: "Privacy collection notice" },
    { id: "terms", label: "Website terms", title: "Website terms of use" },
    { id: "retailer", label: "Retailer role", title: "Solar retailer and consumer terms" },
    { id: "marketing", label: "Marketing", title: "Marketing and cookies" },
  ];
  const page = pages.find((item) => item.id === active) ?? pages[0];

  return (
    <div className="legal-backdrop" role="presentation" onMouseDown={closeLegal}>
      <section className="legal-panel" role="dialog" aria-modal="true" aria-labelledby="legal-title" onMouseDown={(event) => event.stopPropagation()}>
        <header className="flex items-start justify-between gap-6 border-b border-[#10202b]/15 px-5 py-5 sm:px-8">
          <div>
            <p className="eyebrow text-[#c86400]">{BRAND} legal centre</p>
            <h2 id="legal-title" className="mt-2 text-2xl font-black tracking-[-0.06em]">{page.title}</h2>
          </div>
          <button type="button" onClick={closeLegal} className="grid h-9 w-9 place-items-center border border-[#10202b]/20 transition hover:bg-[#10202b] hover:text-white" aria-label="Close legal centre">
            <Icon name="close" className="h-5 w-5" />
          </button>
        </header>
        <nav className="legal-tabs border-b border-[#10202b]/15 px-5 sm:px-8" aria-label="Legal policies">
          {pages.map((item) => (
            <button type="button" key={item.id} onClick={() => openLegal(item.id)} className={item.id === active ? "legal-tab-active" : ""}>
              {item.label}
            </button>
          ))}
        </nav>
        <article className="legal-copy px-5 py-7 sm:px-8 sm:py-9">
          <PolicyContent page={active} />
          <div className="mt-10 border-t border-[#10202b]/15 pt-6">
            <h3 className="text-lg font-black text-[#10202b]">Required business details before public launch</h3>
            <p>This policy needs real business details before it is published. Do not use invented credentials, badges, ABN numbers or licences.</p>
            <div className="legal-details">
              <p><strong>Trading name:</strong> {BRAND}</p>
              <p><strong>Website:</strong> {DOMAIN}</p>
              <p><strong>Service area:</strong> {SERVICE_AREA}</p>
              <p><strong>Role:</strong> Solar Retailer (contracting directly, utilizing licensed subcontractors)</p>
              <p><strong>Installation payments:</strong> Not accepted through {DOMAIN}</p>
            </div>
          </div>
          <p className="mt-7 text-xs leading-5 text-[#10202b]/55">This policy set is an Australian compliance template, not legal advice. Have an Australian solicitor review your final contract, fee model, privacy details and electrical contractor licence arrangements before taking a deposit or processing customer data.</p>
        </article>
      </section>
    </div>
  );
}

function Calculator({ openChat }: { openChat: () => void }) {
  const [bill, setBill] = useState(260);
  const [billInput, setBillInput] = useState("260");
  const [roof, setRoof] = useState<RoofType>("Tile");

  const annualRange = useMemo(() => {
    const factor = roofFactors[roof];
    return Math.round(bill * 12 * 0.57 * factor);
  }, [bill, roof]);

  const systemSize = useMemo(() => {
    return (Math.max(4.5, Math.min(13.2, bill / 34))).toFixed(1);
  }, [bill]);

  const handleBillChange = (val: string) => {
    setBillInput(val);
    const parsed = Number(val);
    if (!isNaN(parsed) && parsed > 0) {
      setBill(parsed);
    }
  };

  const handleBillBlur = () => {
    const clamped = Math.max(50, Math.min(1200, Number(billInput) || 260));
    setBill(clamped);
    setBillInput(clamped.toString());
  };

  const syncRangeInput = (val: number) => {
    setBill(val);
    setBillInput(val.toString());
  };

  return (
    <section id="layout" className="relative overflow-hidden bg-[#10202b] px-5 py-20 text-white sm:px-8 lg:px-12 lg:py-24">
      <div className="solar-grid absolute inset-0 opacity-30" />
      <div className="relative mx-auto grid max-w-7xl gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-end lg:gap-24">
        <Reveal>
          <p className="eyebrow text-[#ffbc38]">NSW Solar Retailer starting point</p>
          <h2 className="mt-5 max-w-lg text-5xl font-black leading-[0.95] tracking-[-0.075em] sm:text-6xl">Get your preliminary solar design in 30 seconds.</h2>
          <p className="mt-7 max-w-md text-lg leading-7 text-white/65">Use your average bill and roof type for an indicative range. We will prepare your detailed solar design and direct written quote once we verify your site details.</p>
          <div className="mt-8 flex items-start gap-3 text-sm leading-6 text-white/55">
            <span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-[#ffb321] text-[#10202b]"><Icon name="check" className="h-4 w-4" /></span>
            Calculator results are estimates only. A final design requires a property assessment and direct written quote.
          </div>
        </Reveal>
        <Reveal delay="reveal-delay-1" className="border-t border-white/20 pt-7">
          <div className="grid gap-9 sm:grid-cols-2 sm:gap-12">
            <div>
              <label htmlFor="monthly-bill" className="text-sm font-bold text-white/75">Average monthly electricity bill</label>
              <div className="mt-4 flex items-end border-b border-white/30 pb-3 focus-within:border-[#ffb321]">
                <span className="pb-0.5 text-2xl font-bold text-[#ffb321]">$</span>
                <input
                  id="monthly-bill"
                  type="text"
                  inputMode="numeric"
                  pattern="[0-9]*"
                  value={billInput}
                  onChange={(event) => handleBillChange(event.target.value)}
                  onBlur={handleBillBlur}
                  className="w-full bg-transparent pl-1 text-5xl font-black tracking-[-0.07em] outline-none"
                  aria-label="Average monthly electricity bill in Australian dollars"
                />
                <span className="pb-1 text-sm text-white/55 shrink-0">AUD / mo</span>
              </div>
              <input
                type="range"
                min="50"
                max="800"
                step="10"
                value={Math.min(bill, 800)}
                onChange={(event) => syncRangeInput(Number(event.target.value))}
                className="solar-range mt-5 w-full"
                aria-label="Monthly electricity bill slider"
              />
              <div className="mt-2 flex justify-between text-xs text-white/40"><span>$50</span><span>$800+</span></div>
            </div>
            <fieldset>
              <legend className="text-sm font-bold text-white/75">Your roof type</legend>
              <div className="mt-4 grid grid-cols-2 gap-2">
                {(Object.keys(roofFactors) as RoofType[]).map((type) => (
                  <button
                    type="button"
                    onClick={() => setRoof(type)}
                    key={type}
                    className={`border px-3 py-3 text-left text-sm font-bold transition ${roof === type ? "border-[#ffb321] bg-[#ffb321] text-[#10202b]" : "border-white/20 text-white/70 hover:border-white/60"}`}
                    aria-pressed={roof === type}
                  >
                    {type}
                  </button>
                ))}
              </div>
            </fieldset>
          </div>
          <div className="mt-10 grid border-t border-white/20 pt-7 sm:grid-cols-[1fr_auto] sm:items-end sm:gap-8">
            <div>
              <p className="text-sm font-bold text-white/60">Indicative annual bill reduction</p>
              <p className="mt-1 text-5xl font-black tracking-[-0.075em] text-[#ffbc38] sm:text-6xl">${annualRange.toLocaleString()}</p>
              <p className="mt-3 text-sm text-white/55">Starting system size: <span className="font-bold text-white">about {systemSize} kW</span></p>
            </div>
            <button type="button" onClick={openChat} className="mt-7 inline-flex w-fit items-center gap-2 border-b border-[#ffb321] pb-1.5 text-sm font-bold text-[#ffbc38] hover:text-white sm:mt-0">
              Get a site-specific estimate <Icon name="up" className="h-4 w-4" />
            </button>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function ChatWidget({ openLegal }: { openLegal: (page: LegalPage) => void }) {
  const [isOpen, setIsOpen] = useState(false);
  const [phase, setPhase] = useState<FastSunnyPhase>("location");
  const [typing, setTyping] = useState(false);
  const [location, setLocation] = useState("");
  const [roof, setRoof] = useState<RoofType | null>(null);
  const [bill, setBill] = useState<number | null>(null);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [contact, setContact] = useState({ name: "", details: "", privacy: false, marketing: false });
  const [error, setError] = useState("");

  const scrollContainerRef = useRef<HTMLDivElement>(null);

  const systemSize = bill ? Math.max(4.5, Math.min(13.2, bill / 34)) : 0;
  const savingsLow = bill ? Math.round(bill * 12 * 0.46 / 100) * 100 : 0;
  const savingsHigh = bill ? Math.round(bill * 12 * 0.68 / 100) * 100 : 0;
  const budgetLow = systemSize ? Math.round((systemSize * 1050) / 500) * 500 : 0;
  const budgetHigh = systemSize ? Math.round((systemSize * 1550) / 500) * 500 : 0;

  useEffect(() => {
    setMessages([
      { from: "sunny", text: "G'day, I'm Sunny. I can give you a preliminary solar range in about 30 seconds." },
      { from: "sunny", text: "No hard sell. First up, which NSW suburb or postcode is the property in?" },
    ]);
  }, []);

  useEffect(() => {
    if (scrollContainerRef.current) {
      const container = scrollContainerRef.current;
      container.scrollTop = container.scrollHeight;
    }
  }, [isOpen, messages, typing, phase]);

  useEffect(() => {
    const openSunny = () => setIsOpen(true);
    window.addEventListener("opensolarenergy:open-chat", openSunny);
    return () => window.removeEventListener("opensolarenergy:open-chat", openSunny);
  }, []);

  const reply = (text: string, next: FastSunnyPhase, delay = 360) => {
    setTyping(true);
    window.setTimeout(() => {
      setMessages((current) => [...current, { from: "sunny", text }]);
      setTyping(false);
      setPhase(next);
    }, delay);
  };

  const submitLocation = (event: FormEvent) => {
    event.preventDefault();
    const cleanLocation = location.trim();
    if (!cleanLocation) return;
    setLocation(cleanLocation);
    setMessages((current) => [...current, { from: "user", text: cleanLocation }]);
    reply("Good on you. Pick your roof and average bill below. This is the quick bit.", "details");
  };

  const showRange = () => {
    if (!roof || !bill) return;
    setMessages((current) => [...current, { from: "user", text: `${roof} roof | about $${bill}/month` }]);
    setTyping(true);
    window.setTimeout(() => {
      setMessages((current) => [
        ...current,
        { from: "sunny", text: `Too easy. For ${location}, a ${systemSize.toFixed(1)} kW system is a sensible preliminary starting point.` },
        { from: "sunny", text: `Your quick range: roughly $${savingsLow.toLocaleString()}-$${savingsHigh.toLocaleString()} a year in bill reduction, with an indicative installed-system budget of $${budgetLow.toLocaleString()}-$${budgetHigh.toLocaleString()} AUD.` },
        { from: "sunny", text: "That is a planning range only, not an installer quote. A licensed installer needs to check the roof, switchboard, shade and network requirements." },
      ]);
      setTyping(false);
      setPhase("quote");
    }, 650);
  };

  const submitContact = (event: FormEvent) => {
    event.preventDefault();
    if (!contact.name.trim() || !contact.details.trim()) { setError("Please add your name and an email address or mobile number."); return; }
    if (!contact.privacy) { setError("Please acknowledge the Privacy Collection Notice before continuing."); return; }
    setMessages((current) => [...current, { from: "user", text: `${contact.name.trim()} | ${contact.details.trim()}` }]);
    setError("");
    reply(`Thanks, ${contact.name.trim()}. We will use these details only for your layout request${contact.marketing ? " and the optional updates you selected" : ""}.`, "complete", 500);
  };

  const restart = () => {
    setPhase("location"); setLocation(""); setRoof(null); setBill(null); setContact({ name: "", details: "", privacy: false, marketing: false }); setError("");
    setMessages([{ from: "sunny", text: "G'day, I'm Sunny. I can give you a preliminary solar range in about 30 seconds." }, { from: "sunny", text: "Which NSW suburb or postcode is the property in?" }]);
  };

  return (
    <div className="fixed bottom-4 right-4 z-50 sm:bottom-6 sm:right-6">
      {isOpen && (
        <section className="mb-3 flex h-[min(43rem,calc(100dvh-6rem))] w-[calc(100vw-2rem)] max-w-[26rem] flex-col overflow-hidden border border-[#10202b]/10 bg-[#f8f4e9] shadow-[0_24px_70px_rgba(16,32,43,0.32)]" aria-label="Sunny AI solar guide">
          <header className="bg-[#10202b] px-5 py-4 text-white">
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <span className="grid h-9 w-9 place-items-center rounded-full bg-[#ffb321] text-[#10202b]"><Icon name="bolt" className="h-4 w-4" /></span>
                <div>
                  <p className="text-sm font-black tracking-[-0.04em]">Sunny, your Aussie solar guide</p>
                  <p className="mt-0.5 text-[11px] text-white/55">Preliminary range in about 30 seconds</p>
                </div>
              </div>
              <button onClick={() => setIsOpen(false)} className="p-1 text-white/70 hover:text-white" aria-label="Close Sunny">
                <Icon name="close" className="h-5 w-5" />
              </button>
            </div>
            <div className="mt-3 flex gap-1.5" aria-label={`Sunny progress: ${phase}`}>
              <span className={`h-1 flex-1 ${phase !== "location" ? "bg-[#ffb321]" : "bg-white/30"}`} />
              <span className={`h-1 flex-1 ${["quote", "capture", "complete"].includes(phase) ? "bg-[#ffb321]" : "bg-white/30"}`} />
              <span className={`h-1 flex-1 ${["capture", "complete"].includes(phase) ? "bg-[#ffb321]" : "bg-white/30"}`} />
            </div>
          </header>
          <div ref={scrollContainerRef} className="flex-1 overflow-y-auto px-4 py-5">
            <p className="mb-4 text-center text-[10px] font-bold uppercase tracking-[0.14em] text-[#10202b]/40">Fast NSW solar layout</p>
            <div className="space-y-3">
              {messages.map((message, index) => (
                <div key={`${message.from}-${index}`} className={`flex ${message.from === "user" ? "justify-end" : "justify-start"}`}>
                  <p className={`max-w-[88%] px-3.5 py-2.5 text-sm leading-5 ${message.from === "user" ? "bg-[#10202b] text-white" : "bg-white text-[#10202b] shadow-sm"}`}>{message.text}</p>
                </div>
              ))}
              {typing && <div className="flex justify-start"><div className="typing-dots bg-white px-4 py-3 shadow-sm"><span /><span /><span /></div></div>}
            </div>
          </div>
          {phase === "location" && !typing && (
            <form onSubmit={submitLocation} className="flex gap-2 border-t border-[#10202b]/10 bg-white px-3 py-3">
              <input value={location} onChange={(event) => setLocation(event.target.value)} placeholder="NSW suburb or postcode" className="min-w-0 flex-1 bg-transparent px-2 text-sm outline-none placeholder:text-[#10202b]/35" autoFocus />
              <button type="submit" className="grid h-9 w-9 place-items-center bg-[#ffb321] text-[#10202b]" aria-label="Continue">
                <Icon name="right" className="h-4 w-4" />
              </button>
            </form>
          )}
          {phase === "details" && !typing && (
            <div className="border-t border-[#10202b]/10 bg-white p-4">
              <p className="text-xs font-black uppercase tracking-[0.1em] text-[#10202b]/45">Two quick picks</p>
              <div className="mt-3">
                <p className="text-xs font-bold text-[#10202b]/70">Roof type</p>
                <div className="mt-2 grid grid-cols-4 gap-1.5">
                  {(Object.keys(roofFactors) as RoofType[]).map((type) => (
                    <button type="button" onClick={() => setRoof(type)} key={type} className={`border px-1 py-2 text-xs font-bold ${roof === type ? "border-[#ffb321] bg-[#ffb321] text-[#10202b]" : "border-[#10202b]/15 text-[#10202b]/70"}`}>{type}</button>
                  ))}
                </div>
              </div>
              <div className="mt-4">
                <p className="text-xs font-bold text-[#10202b]/70">Average power bill</p>
                <div className="mt-2 grid grid-cols-4 gap-1.5">
                  {[180, 260, 350, 500].map((amount) => (
                    <button type="button" onClick={() => setBill(amount)} key={amount} className={`border px-1 py-2 text-xs font-bold ${bill === amount ? "border-[#ffb321] bg-[#ffb321] text-[#10202b]" : "border-[#10202b]/15 text-[#10202b]/70"}`}>{amount === 500 ? "$500+" : `$${amount}`}</button>
                  ))}
                </div>
              </div>
              <button type="button" onClick={showRange} disabled={!roof || !bill} className="mt-4 flex w-full items-center justify-center gap-2 bg-[#ffb321] px-4 py-3 text-sm font-black text-[#10202b] disabled:cursor-not-allowed disabled:opacity-40">Show my quick range <Icon name="right" className="h-4 w-4" /></button>
            </div>
          )}
          {phase === "quote" && !typing && (
            <div className="border-t border-[#10202b]/10 bg-white p-4">
              <p className="text-xs leading-4 text-[#10202b]/55">Want this range saved for later, or want a formal retailer design and quote?</p>
              <button type="button" onClick={() => setPhase("capture")} className="mt-3 flex w-full items-center justify-center gap-2 bg-[#ffb321] px-4 py-3 text-sm font-black text-[#10202b]">
                Save my range &amp; request quote <Icon name="right" className="h-4 w-4" />
              </button>
              <button type="button" onClick={restart} className="mt-3 w-full text-xs font-bold text-[#10202b]/55 underline">Start another estimate</button>
            </div>
          )}
          {phase === "capture" && !typing && (
            <form onSubmit={submitContact} className="border-t border-[#10202b]/10 bg-white p-4">
              <div className="grid gap-2">
                <input value={contact.name} onChange={(event) => setContact((current) => ({ ...current, name: event.target.value }))} placeholder="Your name" className="border border-[#10202b]/15 px-3 py-2.5 text-sm outline-none focus:border-[#ff9e13]" />
                <input value={contact.details} onChange={(event) => setContact((current) => ({ ...current, details: event.target.value }))} placeholder="Email address or mobile" className="border border-[#10202b]/15 px-3 py-2.5 text-sm outline-none focus:border-[#ff9e13]" />
              </div>
              <label className="mt-3 flex cursor-pointer items-start gap-2 text-[11px] leading-4 text-[#10202b]/70">
                <input checked={contact.privacy} onChange={(event) => setContact((current) => ({ ...current, privacy: event.target.checked }))} type="checkbox" className="mt-0.5 accent-[#10202b]" />
                <span>I have read the <button type="button" onClick={() => openLegal("privacy")} className="font-bold underline">Privacy Collection Notice</button> and agree to the use of my details.</span>
              </label>
              <label className="mt-2 flex cursor-pointer items-start gap-2 text-[11px] leading-4 text-[#10202b]/70">
                <input checked={contact.marketing} onChange={(event) => setContact((current) => ({ ...current, marketing: event.target.checked }))} type="checkbox" className="mt-0.5 accent-[#10202b]" />
                <span>Optional: send me useful solar tips and offers. I can unsubscribe any time.</span>
              </label>
              {error && <p className="mt-2 text-xs font-bold text-[#c86400]">{error}</p>}
              <button type="submit" className="mt-4 flex w-full items-center justify-center gap-2 bg-[#ffb321] px-4 py-3 text-sm font-black text-[#10202b]">
                Send my request <Icon name="right" className="h-4 w-4" />
              </button>
            </form>
          )}
          {phase === "complete" && !typing && (
            <div className="border-t border-[#10202b]/10 bg-white p-4 text-center">
               <p className="text-xs font-bold leading-5 text-[#10202b]/60">Request noted in this demo. No payment is taken here. Installation quotes, contracts and deposits come from us as your licensed solar retailer.</p>
               <button type="button" onClick={restart} className="mt-3 text-xs font-bold text-[#10202b] underline">Start another layout</button>
            </div>
          )}
        </section>
      )}
      <button onClick={() => setIsOpen((open) => !open)} className="flex items-center gap-3 bg-[#ffb321] px-4 py-3 text-left text-[#10202b] shadow-[0_12px_32px_rgba(255,169,28,0.33)] hover:bg-[#ffc24d]" aria-expanded={isOpen} aria-label={isOpen ? "Close Sunny" : "Open Sunny"}><span className="grid h-9 w-9 place-items-center rounded-full bg-[#10202b] text-[#ffb321]"><Icon name="chat" className="h-5 w-5" /></span><span className="pr-1"><span className="block text-xs font-black leading-none">Ask Sunny</span><span className="mt-1 block text-[10px] font-bold leading-none text-[#10202b]/65">Your 30-sec solar range</span></span></button>
    </div>
  );
}

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [legalPage, setLegalPage] = useState<LegalPage | null>(null);
  const openLegal = (page: LegalPage) => { setLegalPage(page); window.history.replaceState(null, "", `#${page}`); };
  const closeLegal = () => { setLegalPage(null); window.history.replaceState(null, "", `${window.location.pathname}${window.location.search}`); };
  const openChat = () => window.dispatchEvent(new Event("opensolarenergy:open-chat"));

  useEffect(() => {
    const syncHash = () => {
      const page = window.location.hash.slice(1) as LegalPage;
      setLegalPage(["privacy", "terms", "retailer", "marketing"].includes(page) ? page : null);
    };
    syncHash();
    window.addEventListener("hashchange", syncHash);
    return () => window.removeEventListener("hashchange", syncHash);
  }, []);

  const nav = [["How it works", "#how-it-works"], ["Layout tool", "#layout"], ["Our role", "#our-role"], ["FAQ", "#faq"]];
  const faqs = [
    ["Are you the solar installer?", `Yes, openSolarEnergy acts as your Solar Retailer and principal contractor. This means we design your system, manage the contract, secure network approvals, handle rebates and supply your performance warranties. The physical roof installation and wiring are completed by fully licensed and accredited electrical subcontractors we manage.`],
    ["Do I pay openSolarEnergy a deposit?", `We only request a deposit or progress payment under a written contract that explains the amount, timing and refund rules. Under NSW law, the maximum deposit is 10%. We do not take payments through ${DOMAIN}.`],
    ["How does the installation process work?", `Once site details are verified and the network approves the grid connection, our licensed subcontractor team completes the roof installation and electrical wiring, typically in 1 to 2 days.`],
    ["What warranties are included?", `We provide direct system performance and workmanship warranties. These are in addition to your automatic consumer guarantees under the Australian Consumer Law.`],
    ["How are rebates and STCs handled?", `Rebates and STCs are built upfront into our system proposals and handled entirely by our team. Eligibility depends on network approval and property rules at your address.`],
  ];

  return (
    <main id="top" className="overflow-hidden bg-[#f8f4e9] text-[#10202b]">
      <section className="relative min-h-[43rem] overflow-hidden bg-[#10202b] text-white lg:min-h-[47rem]">
        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          <div className="absolute -right-[17vw] top-[9vh] opacity-95 sm:-right-[8vw]"><Sun /></div>
          <svg className="absolute bottom-0 right-0 h-[57%] min-w-[720px] text-white/[0.09] md:h-[67%]" viewBox="0 0 950 490" fill="none">
            <path d="M313 465 443 286h214l146 179H313Z" fill="currentColor" fillOpacity=".7" />
            <path d="M407 465V326h160v139M506 326v139M443 286h214" stroke="#ffb321" strokeWidth="2" />
            <path d="M313 465h490M370 385h380M394 352h336M344 422h426" stroke="currentColor" />
          </svg>
          <div className="absolute bottom-0 left-0 h-36 w-full bg-gradient-to-t from-[#10202b] to-transparent" />
        </div>
        <header className="relative z-10 mx-auto flex max-w-7xl items-center justify-between px-5 py-5 sm:px-8 lg:px-12 lg:py-7">
          <Logo light />
          <nav className="hidden items-center gap-7 lg:flex" aria-label="Main navigation">
            {nav.map(([label, href]) => <a key={href} href={href} className="text-sm font-bold text-white/65 hover:text-[#ffbc38]">{label}</a>)}
          </nav>
          <button type="button" onClick={openChat} className="hidden bg-[#ffb321] px-4 py-3 text-sm font-black text-[#10202b] hover:bg-[#ffc34b] lg:inline-flex">
            Start my layout <Icon name="up" className="ml-2 h-4 w-4" />
          </button>
          <button type="button" onClick={() => setMenuOpen((open) => !open)} className="grid h-10 w-10 place-items-center border border-white/25 lg:hidden" aria-label="Toggle navigation" aria-expanded={menuOpen}>
            <Icon name={menuOpen ? "close" : "menu"} className="h-5 w-5" />
          </button>
        </header>
        {menuOpen && (
          <nav className="absolute left-0 right-0 top-[4.5rem] z-20 border-y border-white/15 bg-[#10202b] px-5 py-5 lg:hidden" aria-label="Mobile navigation">
            {nav.map(([label, href]) => <a onClick={() => setMenuOpen(false)} key={href} href={href} className="block border-b border-white/10 py-3 text-sm font-bold text-white/80">{label}</a>)}
            <button type="button" onClick={() => { setMenuOpen(false); openChat(); }} className="mt-4 block w-full bg-[#ffb321] px-4 py-3 text-center text-sm font-black text-[#10202b]">
              Start my layout
            </button>
          </nav>
        )}
        <div className="relative z-[1] mx-auto flex max-w-7xl px-5 pb-20 pt-20 sm:px-8 sm:pt-28 lg:px-12 lg:pt-32">
          <div className="max-w-3xl">
            <p className="hero-enter text-sm font-bold uppercase tracking-[0.18em] text-[#ffbc38]">{BRAND} <span className="mx-2 text-white/35">/</span> {SERVICE_AREA}</p>
            <h1 className="hero-enter hero-enter-delay mt-5 text-[clamp(3.8rem,8.4vw,7.8rem)] font-black leading-[0.86] tracking-[-0.09em]">Your solar<br /><span className="text-[#ffbc38]">layout first.</span></h1>
            <p className="hero-enter hero-enter-delay-2 mt-7 max-w-xl text-lg leading-7 text-white/70 sm:text-xl">Your NSW Solar Retailer. We design, sell and coordinate the complete system using fully licensed local installers, with direct performance warranties.</p>
            <div className="hero-enter hero-enter-delay-3 mt-9 flex flex-col items-start gap-4 sm:flex-row sm:items-center">
              <button type="button" onClick={openChat} className="inline-flex items-center bg-[#ffb321] px-6 py-4 text-sm font-black text-[#10202b] hover:bg-[#ffc34b]">
                Get a preliminary layout <Icon name="up" className="ml-3 h-4 w-4" />
              </button>
              <LegalLink page="retailer" openLegal={openLegal} className="inline-flex items-center border-b border-white/30 pb-1.5 text-sm font-bold text-white hover:border-[#ffb321] hover:text-[#ffbc38]">
                Read our Retailer terms <Icon name="right" className="ml-2 h-4 w-4" />
              </LegalLink>
            </div>
          </div>
        </div>
        <div className="absolute bottom-6 left-5 z-10 flex items-center gap-3 text-xs font-bold uppercase tracking-[0.13em] text-white/45 sm:left-8 lg:left-12">
          <span className="h-px w-12 bg-[#ffb321]" />
          Complete design &amp; management. No online payments.
        </div>
      </section>
      <section className="border-b border-[#10202b]/10 bg-[#f8f4e9] px-5 py-7 sm:px-8 lg:px-12">
        <Reveal className="mx-auto grid max-w-7xl gap-4 text-sm leading-6 text-[#10202b]/70 md:grid-cols-[auto_1fr]">
          <span className="grid h-7 w-7 place-items-center rounded-full bg-[#ffb321] text-[#10202b]"><Icon name="check" className="h-4 w-4" /></span>
          <p><strong className="text-[#10202b]">Our Retailer Promise:</strong> we act as the principal contractor. Your contract is directly with us, and we are responsible for managing the complete design, grid approvals, rebates, and licensing.</p>
        </Reveal>
      </section>
      <section id="how-it-works" className="bg-[#f8f4e9] px-5 py-20 sm:px-8 lg:px-12 lg:py-24">
        <div className="mx-auto max-w-7xl">
          <Reveal className="grid gap-8 lg:grid-cols-[1fr_0.65fr] lg:items-end">
            <div>
              <p className="eyebrow text-[#c86400]">How it works</p>
              <h2 className="mt-4 max-w-3xl text-5xl font-black leading-[0.94] tracking-[-0.075em] sm:text-6xl">A cleaner way to get solar.</h2>
            </div>
            <p className="max-w-md text-base leading-7 text-[#10202b]/65">We prepare your preliminary design, manage the retail contract, and coordinate licensed electrical subcontractors for the physical installation.</p>
          </Reveal>
          <div className="mt-14 grid border-t border-[#10202b]/20 md:grid-cols-2 lg:grid-cols-4">
            {[
              ["01", "Design", "We prepare your preliminary layout and savings estimate in 30 seconds."],
              ["02", "Proposal", "You receive a formal proposal with exact pricing, system layout and site details."],
              ["03", "Contract", "We execute a direct written contract. No deposit over 10%. All warranties itemised."],
              ["04", "Install", "We coordinate fully licensed local electricians to wire and connect your system safely."],
            ].map(([number, title, text], index) => (
              <Reveal key={number} delay={index ? `reveal-delay-${Math.min(index, 3)}` : ""} className="border-b border-[#10202b]/20 py-7 pr-6 md:border-r md:px-6 lg:border-b-0 lg:px-8 first:pl-0 last:border-r-0">
                <p className="text-sm font-black text-[#c86400]">{number}</p>
                <h3 className="mt-10 text-2xl font-black tracking-[-0.055em]">{title}</h3>
                <p className="mt-3 max-w-[15rem] text-sm leading-6 text-[#10202b]/65">{text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
      <Calculator openChat={openChat} />
      <section id="our-role" className="bg-[#ffb321] px-5 py-20 text-[#10202b] sm:px-8 lg:px-12 lg:py-24">
        <div className="mx-auto max-w-7xl">
          <Reveal className="grid gap-9 lg:grid-cols-[1fr_1fr] lg:items-end">
            <div>
              <p className="eyebrow text-[#10202b]/65">Our role</p>
              <h2 className="mt-4 text-5xl font-black leading-[0.93] tracking-[-0.08em] sm:text-6xl lg:text-7xl">Responsible Retailers.</h2>
            </div>
            <p className="max-w-lg text-lg leading-7 text-[#10202b]/75">We design and coordinate the complete system. While we use trusted electrical subcontractors for physical roof work, your contract and warranties are directly with us.</p>
          </Reveal>
          <div className="mt-14 grid gap-x-12 gap-y-10 border-t border-[#10202b]/25 pt-8 md:grid-cols-2 lg:grid-cols-4">
            {[
              ["Direct Contract", "We contract directly with you and remain fully accountable for the system, terms and completion."],
              ["Licensed Crews", "Physical wiring is completed strictly by licensed electricians and accredited service providers."],
              ["HBCF Protection", "For NSW jobs over $20,000, we arrange the required Home Building Compensation cover before payment."],
              ["Total Support", "We coordinate grid connection, rebates, STCs and provide performance and workmanship warranties."],
            ].map(([title, text], index) => (
              <Reveal key={title} delay={index ? `reveal-delay-${Math.min(index, 3)}` : ""}>
                <p className="text-4xl font-black tracking-[-0.07em]">0{index + 1}</p>
                <h3 className="mt-4 text-base font-black">{title}</h3>
                <p className="mt-3 max-w-[16rem] text-sm leading-6 text-[#10202b]/70">{text}</p>
              </Reveal>
            ))}
          </div>
          <Reveal className="mt-14 grid gap-8 border-t border-[#10202b]/25 pt-7 md:grid-cols-[1fr_auto] md:items-center">
            <p className="max-w-2xl text-sm leading-6 text-[#10202b]/75"><strong className="text-[#10202b]">Our Retailer Promise:</strong> we ensure all subcontractors hold active licences and qualifications. Your final contract clearly specifies the system, materials, prices and installer credentials.</p>
            <LegalLink page="retailer" openLegal={openLegal} className="inline-flex w-fit items-center gap-2 border-b border-[#10202b] pb-1.5 text-sm font-black">
              Read our Retailer terms <Icon name="up" className="h-4 w-4" />
            </LegalLink>
          </Reveal>
        </div>
      </section>
      <section className="bg-[#f8f4e9] px-5 py-20 sm:px-8 lg:px-12 lg:py-24">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.72fr_1.28fr] lg:items-start">
          <Reveal>
            <p className="eyebrow text-[#c86400]">NSW Customer checklist</p>
            <h2 className="mt-4 text-5xl font-black leading-[0.94] tracking-[-0.08em] sm:text-6xl">Four checks before you pay.</h2>
            <p className="mt-6 max-w-sm leading-7 text-[#10202b]/65">We prepare your preliminary range. A final proposal should always confirm these details.</p>
          </Reveal>
          <div className="grid border-t border-[#10202b]/20 md:grid-cols-2">
            <Reveal className="border-b border-[#10202b]/20 py-7 pr-6 md:border-r md:pr-8">
              <p className="text-sm font-black text-[#c86400]">01 / Retailer Contract</p>
              <h3 className="mt-4 text-xl font-black">Who is contracting?</h3>
              <p className="mt-3 text-sm leading-6 text-[#10202b]/65">Ensure the contract is directly with us as your principal retailer, explaining the complete scope and price.</p>
            </Reveal>
            <Reveal delay="reveal-delay-1" className="border-b border-[#10202b]/20 py-7 md:pl-8">
              <p className="text-sm font-black text-[#c86400]">02 / NSW Licence</p>
              <h3 className="mt-4 text-xl font-black">Are they licensed?</h3>
              <p className="mt-3 text-sm leading-6 text-[#10202b]/65">Confirm that electrical wiring and roof installations are completed under valid NSW contractor licences.</p>
            </Reveal>
            <Reveal delay="reveal-delay-2" className="border-b border-[#10202b]/20 py-7 pr-6 md:border-r md:border-b-0 md:pr-8">
              <p className="text-sm font-black text-[#c86400]">03 / Safe Deposits</p>
              <h3 className="mt-4 text-xl font-black">Is the deposit protected?</h3>
              <p className="mt-3 text-sm leading-6 text-[#10202b]/65">NSW deposits are capped at 10%. We never ask for a deposit over 10% or accept payment on this website.</p>
            </Reveal>
            <Reveal delay="reveal-delay-3" className="py-7 md:pl-8">
              <p className="text-sm font-black text-[#c86400]">04 / CCEW certificate</p>
              <h3 className="mt-4 text-xl font-black">What paperwork do you get?</h3>
              <p className="mt-3 text-sm leading-6 text-[#10202b]/65">Receive your Certificate of Compliance for Electrical Work (CCEW) signed by the supervisor immediately after install.</p>
            </Reveal>
          </div>
        </div>
      </section>
      <section id="faq" className="bg-[#10202b] px-5 py-20 text-white sm:px-8 lg:px-12 lg:py-24">
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[0.8fr_1.2fr]">
          <Reveal>
            <p className="eyebrow text-[#ffbc38]">Clear answers</p>
            <h2 className="mt-4 text-5xl font-black leading-[0.94] tracking-[-0.08em] sm:text-6xl">Questions worth asking.</h2>
            <p className="mt-7 max-w-sm leading-7 text-white/65">A solar design should start with the facts. Check the terms before you make a decision.</p>
          </Reveal>
          <Reveal delay="reveal-delay-1" className="border-t border-white/20">
            {faqs.map(([question, answer]) => (
              <details key={question} className="group border-b border-white/20">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-8 py-5 text-left">
                  <span className="text-lg font-black tracking-[-0.035em]">{question}</span>
                  <span className="text-2xl font-light text-[#ffbc38] transition-transform group-open:rotate-45">+</span>
                </summary>
                <p className="max-w-2xl pb-5 text-sm leading-6 text-white/65">{answer}</p>
              </details>
            ))}
          </Reveal>
        </div>
      </section>
      <section className="relative overflow-hidden bg-[#1a2c38] px-5 py-20 text-white sm:px-8 lg:px-12 lg:py-24">
        <div className="absolute -left-20 top-[-6rem] opacity-50"><Sun /></div>
        <div className="relative mx-auto grid max-w-7xl gap-10 lg:grid-cols-[1fr_0.8fr] lg:items-end">
          <Reveal>
            <p className="eyebrow text-[#ffbc38]">Prepare your design</p>
            <h2 className="mt-4 max-w-3xl text-5xl font-black leading-[0.91] tracking-[-0.08em] sm:text-6xl lg:text-7xl">See your preliminary design in 30 seconds.</h2>
          </Reveal>
          <Reveal delay="reveal-delay-2" className="border-t border-white/20 pt-7">
            <p className="max-w-md text-lg leading-7 text-white/65">Use our Aussie AI solar guide to calculate your indicative range. We will prepare your direct written quote once you request a formal proposal.</p>
            <button type="button" onClick={openChat} className="mt-8 inline-flex items-center bg-[#ffb321] px-6 py-4 text-sm font-black text-[#10202b] hover:bg-[#ffc34b]">
              Start my layout <Icon name="up" className="ml-3 h-4 w-4" />
            </button>
          </Reveal>
        </div>
      </section>
      <footer className="bg-[#10202b] px-5 pb-8 pt-14 text-white sm:px-8 lg:px-12">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-10 border-b border-white/15 pb-12 md:grid-cols-2 lg:grid-cols-[1.35fr_0.8fr_0.8fr_0.8fr]">
            <div>
              <Logo light />
              <p className="mt-5 max-w-xs text-sm leading-6 text-white/60">Solar designs, retail contracts and coordination for NSW homes.</p>
              <p className="mt-5 text-xs font-bold uppercase tracking-[0.12em] text-[#ffbc38]">{SERVICE_AREA} only</p>
            </div>
            <div>
              <p className="footer-label">Explore</p>
              <a href="#how-it-works">How it works</a>
              <a href="#layout">Layout tool</a>
              <a href="#our-role">Our role</a>
              <a href="#faq">FAQ</a>
            </div>
            <div>
              <p className="footer-label">Legal</p>
              <LegalLink page="privacy" openLegal={openLegal}>Privacy notice</LegalLink>
              <LegalLink page="terms" openLegal={openLegal}>Website terms</LegalLink>
              <LegalLink page="retailer" openLegal={openLegal}>Retailer terms</LegalLink>
              <LegalLink page="marketing" openLegal={openLegal}>Marketing &amp; payments</LegalLink>
            </div>
            <div>
              <p className="footer-label">Useful checks</p>
              <a href="https://www.nsw.gov.au/housing-and-construction/building-or-renovating-a-home/during-building-process/guide-to-solar-panels" target="_blank" rel="noreferrer">NSW solar guide</a>
              <a href="https://www.nsw.gov.au/housing-and-construction/compliance-and-regulation/check-a-builder-or-tradesperson-licence" target="_blank" rel="noreferrer">Check a NSW licence</a>
              <a href="https://www.oaic.gov.au/privacy/your-privacy-rights" target="_blank" rel="noreferrer">Privacy rights</a>
            </div>
          </div>
          <div className="flex flex-col gap-3 py-6 text-xs text-white/40 sm:flex-row sm:justify-between">
            <p>Copyright 2026 {BRAND}. All rights reserved.</p>
            <p>Verified legal entity, ABN, address and licence details to be added before public launch.</p>
          </div>
        </div>
      </footer>
      <LegalCentre active={legalPage} openLegal={openLegal} closeLegal={closeLegal} />
      <ChatWidget openLegal={openLegal} />
    </main>
  );
}
