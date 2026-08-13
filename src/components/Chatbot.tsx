import { useEffect, useRef, useState } from "react";
import { cn } from "../utils/cn";
import { config } from "../config";

type Role = "bot" | "user" | "typing";
type Msg = {
  id: string;
  role: Role;
  text?: string;
  node?: React.ReactNode;
};

type Stage =
  | "opening"
  | "awaiting"
  | "crunching"
  | "quoted"
  | "contacting"
  | "done";

export type QuoteInput = { bill: number; roof: string; postcode: string };
export type ContactInput = { name: string; contact: string };

const ROOFS = [
  { id: "Colorbond", label: "Colorbond / metal" },
  { id: "Tile",      label: "Tile" },
  { id: "Slate",     label: "Slate / heritage" },
  { id: "Flat",      label: "Flat / low-slope" },
];

export function Chatbot({ open, setOpen }: { open: boolean; setOpen: (b: boolean) => void }) {
  const [stage, setStage] = useState<Stage>("opening");
  const [messages, setMessages] = useState<Msg[]>([]);
  const [started, setStarted] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);
  // Keep the quote answers so we can email them with the lead
  const quoteRef = useRef<QuoteInput | null>(null);

  // Performance Fix: Auto-scroll ONLY when a new message is added, not on keystrokes
  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;
    el.scrollTo({ top: el.scrollHeight, behavior: "smooth" });
  }, [messages.length, stage]);

  // Kick off greeting on first open
  useEffect(() => {
    if (open && !started) {
      setStarted(true);
      pushTyping(600, () => {
        addBot("G'day! I'm Sunny 🌞 — reckon I can give ya a ballpark solar quote in about 30 seconds.");
        setTimeout(() => {
          pushTyping(500, () => {
            addBot("Just need a few quick details — no funny business, no spam, no sales call afterwards.");
            setMessages((m) => [...m, {
              id: `form-${Date.now()}`,
              role: "bot",
              node: <QuickQuoteForm onSubmit={handleQuoteSubmit} />,
            }]);
            setStage("awaiting");
          });
        }, 300);
      });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open]);

  function pushTyping(delay: number, after: () => void) {
    const id = `typing-${Date.now()}-${Math.random()}`;
    setMessages((m) => [...m, { id, role: "typing" }]);
    setTimeout(() => {
      setMessages((m) => m.filter((x) => x.id !== id));
      after();
    }, delay);
  }

  function addBot(text: string, node?: React.ReactNode) {
    setMessages((m) => [...m, { id: `m-${Date.now()}-${Math.random()}`, role: "bot", text, node }]);
  }
  
  function addUser(text: string) {
    setMessages((m) => [...m, { id: `u-${Date.now()}-${Math.random()}`, role: "user", text }]);
  }

  function handleQuoteSubmit(data: QuoteInput) {
    quoteRef.current = data;
    addUser(`$${data.bill}/mo · ${data.roof} · ${data.postcode}`);
    setStage("crunching");
    pushTyping(800, () => {
      addBot("Righto, crunching the numbers for your place...");
      pushTyping(1000, () => {
        const quoteResult = calculateQuote(data);
        addBot("Here ya go 👇", <QuoteCard quote={quoteResult} input={data} />);
        setStage("quoted");
        setTimeout(() => {
          pushTyping(800, () => {
            setMessages((m) => [...m, {
              id: `cta-${Date.now()}`,
              role: "bot",
              node: <FollowUpPrompt onSendDetails={handleSendDetails} onNoThanks={handleNoThanks} />,
            }]);
          });
        }, 400);
      });
    });
  }

  function handleSendDetails() {
    addUser("Yeah, send me the details");
    setStage("contacting");
    pushTyping(500, () => {
      addBot("Legend. Drop your name + email or mobile and I'll send the full breakdown — including every NSW rebate you qualify for.");
      pushTyping(400, () => {
        setMessages((m) => [...m, {
          id: `priv-${Date.now()}`,
          role: "bot",
          node: <PrivacyNotice />,
        }]);
        setMessages((m) => [...m, {
          id: `cform-${Date.now()}`,
          role: "bot",
          node: <ContactForm onSubmit={handleContactSubmit} />,
        }]);
      });
    });
  }

  function handleNoThanks() {
    addUser("Nah, I'm good thanks");
    setStage("done");
    pushTyping(600, () => {
      addBot("No worries at all. Your numbers are up above whenever you want another look — just hit restart if you'd like to try a different bill. Cheers! ☀️");
    });
  }

  async function handleContactSubmit(data: ContactInput) {
    addUser(`${data.name} · ${data.contact}`);
    setStage("done");

    const q = quoteRef.current;
    const est = q ? calculateQuote(q) : null;

    // Actually deliver the lead
    const delivered = await sendLead(data, q, est);

    pushTyping(700, () => {
      if (delivered) {
        addBot(
          `Too easy, ${data.name.split(" ")[0]}. That's landed with the team — we'll be in touch within ${config.sla.quoteResponse} with your full breakdown. Cheers! ☀️`,
        );
      } else {
        // Never silently swallow a lead — give them a way through
        addBot(
          "Hmm, my inbox connection dropped out just then — sorry about that. Easiest fix: email us direct and we'll pick it up straight away.",
        );
        setMessages((m) => [...m, {
          id: `fallback-${Date.now()}`,
          role: "bot",
          node: <EmailFallback data={data} quote={q} est={est} />,
        }]);
      }

      if (config.stripePaymentLink && delivered) {
        setTimeout(() => {
          addBot(
            `If you're already keen to lock in a slot, you can grab a ${config.stripeDepositLabel} right now — fully refundable any time before your site survey.`,
          );
          setMessages((m) => [...m, {
            id: `stripe-${Date.now()}`,
            role: "bot",
            node: <StripeCta />,
          }]);
        }, 400);
      }
    });
  }

  function reset() {
    setStage("opening");
    setMessages([]);
    setStarted(false);
  }

  return (
    <>
      {/* Floating toggle */}
      <button
        onClick={() => setOpen(!open)}
        aria-label={open ? "Close chat" : "Open Sunny chatbot"}
        className={cn(
          "fixed z-50 right-4 sm:right-6 bottom-4 sm:bottom-6 group",
          "flex items-center gap-3 rounded-full shadow-2xl",
          "bg-solar-500 hover:bg-solar-400 text-ink-950 font-semibold",
          "px-4 py-3 sm:py-3.5 transition-all",
          "shadow-[0_20px_50px_-10px_rgba(255,122,26,0.6)]",
          open && "opacity-0 pointer-events-none translate-y-2",
        )}
      >
        <SunFace className="h-6 w-6" />
        <span className="text-sm">Ask Sunny — 30-second quote</span>
        <span className="hidden sm:inline-flex items-center justify-center h-5 min-w-5 px-1.5 rounded-full bg-ink-950 text-solar-500 text-[10px] font-bold">
          30s
        </span>
      </button>

      {/* Chat panel */}
      <div
        className={cn(
          "fixed z-50 right-3 sm:right-6 bottom-3 sm:bottom-6",
          // Performance Fix: use svh (small viewport height) to avoid Safari address bar jumping issues
          "w-[calc(100vw-1.5rem)] sm:w-[420px] h-[calc(100svh-1.5rem)] sm:h-[680px] max-h-[760px]",
          "flex flex-col rounded-3xl overflow-hidden border border-white/10",
          "bg-ink-900 shadow-[0_40px_100px_-20px_rgba(0,0,0,0.8)]",
          "transition-all duration-300 origin-bottom-right",
          open ? "opacity-100 scale-100 pointer-events-auto" : "opacity-0 scale-95 pointer-events-none",
        )}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-4 py-3 bg-gradient-to-b from-solar-500/20 to-transparent border-b border-white/5 shrink-0">
          <div className="flex items-center gap-3">
            <div className="relative">
              <SunFace className="h-9 w-9" />
              <span className="absolute -bottom-0.5 -right-0.5 h-3 w-3 rounded-full bg-ok border-2 border-ink-900" />
            </div>
            <div>
              <div className="text-sm font-bold text-white leading-tight">Sunny</div>
              <div className="text-[11px] text-ink-300">Your Aussie solar mate · online</div>
            </div>
          </div>
          <div className="flex items-center gap-1">
            <button
              onClick={reset}
              className="h-8 w-8 inline-flex items-center justify-center rounded-lg text-ink-300 hover:text-white hover:bg-white/5 transition-colors"
              aria-label="Restart"
              title="Start over"
            >
              <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M3 12a9 9 0 0115.5-6.4L21 8" /><path d="M21 3v5h-5" />
                <path d="M21 12a9 9 0 01-15.5 6.4L3 16" /><path d="M3 21v-5h5" />
              </svg>
            </button>
            <button
              onClick={() => setOpen(false)}
              className="h-8 w-8 inline-flex items-center justify-center rounded-lg text-ink-300 hover:text-white hover:bg-white/5 transition-colors"
              aria-label="Close"
            >
              <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                <path d="M6 6l12 12M18 6L6 18" />
              </svg>
            </button>
          </div>
        </div>

        {/* Body */}
        <div ref={scrollRef} className="flex-1 overflow-y-auto px-4 py-5 space-y-3 bg-ink-950/40">
          {messages.map((m) => <MessageBubble key={m.id} msg={m} />)}
          {messages.length === 0 && (
            <div className="text-center text-ink-400 text-sm py-8">Sayin' g'day…</div>
          )}
        </div>

        {/* Footer — only shows during done/awaiting to hint at restart */}
        {stage === "done" && (
          <div className="shrink-0 px-4 py-2.5 border-t border-white/5 bg-ink-900 flex items-center justify-between">
            <div className="text-[11px] text-ink-400">All done, legend 🤝</div>
            <button
              onClick={reset}
              className="text-xs text-solar-400 hover:text-solar-300 underline underline-offset-2 transition-colors"
            >
              Start a new quote
            </button>
          </div>
        )}
      </div>
    </>
  );
}

/* ─────────────────────────────────────────────────────────── */
function MessageBubble({ msg }: { msg: Msg }) {
  if (msg.role === "typing") {
    return (
      <div className="flex items-end gap-2 max-w-[85%]">
        <SunFace className="h-7 w-7 shrink-0" />
        <div className="bubble-bot bg-ink-800 px-4 py-3 flex items-center gap-1.5">
          <span className="dot h-1.5 w-1.5 rounded-full bg-ink-300" />
          <span className="dot h-1.5 w-1.5 rounded-full bg-ink-300" />
          <span className="dot h-1.5 w-1.5 rounded-full bg-ink-300" />
        </div>
      </div>
    );
  }
  if (msg.role === "user") {
    return (
      <div className="flex justify-end">
        <div className="bubble-user bg-solar-500 text-ink-950 font-medium px-4 py-2.5 max-w-[85%] text-sm">
          {msg.text}
        </div>
      </div>
    );
  }
  return (
    <div className="space-y-2">
      {msg.text && (
        <div className="flex items-end gap-2 max-w-[92%]">
          <SunFace className="h-7 w-7 shrink-0" />
          <div className="bubble-bot bg-ink-800 text-white px-4 py-2.5 text-sm leading-relaxed">
            {msg.text}
          </div>
        </div>
      )}
      {msg.node && <div className={msg.text ? "pl-9" : ""}>{msg.node}</div>}
    </div>
  );
}

/* ─────────────────────────────────────────────────────────── */
// Performance Fix: Localized state prevents Chatbot re-renders when sliding/typing
function QuickQuoteForm({ onSubmit }: { onSubmit: (data: QuoteInput) => void }) {
  const [local, setLocal] = useState<QuoteInput>({ bill: 280, roof: "Tile", postcode: "" });
  const [error, setError] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (submitted) return;
    if (!local.postcode || local.postcode.trim().length < 3) {
      setError("Please enter a valid NSW postcode");
      return;
    }
    setError("");
    setSubmitted(true);
    onSubmit(local);
  };

  return (
    <form
      onSubmit={handleSubmit}
      className={cn(
        "rounded-2xl border border-solar-500/30 bg-gradient-to-b from-ink-900 to-ink-950 overflow-hidden max-w-[320px] transition-opacity",
        submitted && "opacity-60 pointer-events-none"
      )}
    >
      <div className="px-4 py-2.5 bg-solar-500/15 border-b border-solar-500/20 flex items-center justify-between">
        <div className="text-[10px] uppercase tracking-widest text-solar-300 font-bold">
          Quick quote
        </div>
        <div className="text-[10px] text-ink-300 font-mono tabular">~30 seconds</div>
      </div>
      <div className="p-4 space-y-4">
        {/* Bill */}
        <div>
          <div className="flex items-baseline justify-between mb-1.5">
            <label className="text-xs font-semibold text-white">Monthly power bill</label>
            <span className="font-mono text-base font-bold text-solar-500 tabular">${local.bill}</span>
          </div>
          <input
            type="range" min={100} max={800} step={10}
            value={local.bill}
            onChange={(e) => setLocal({ ...local, bill: parseInt(e.target.value) })}
            className="os-range w-full"
            disabled={submitted}
          />
          <div className="flex justify-between text-[10px] text-ink-400 mt-0.5 font-mono tabular">
            <span>$100</span><span>$800+</span>
          </div>
        </div>

        {/* Roof */}
        <div>
          <label className="text-xs font-semibold text-white block mb-1.5">Roof type</label>
          <div className="grid grid-cols-2 gap-1.5">
            {ROOFS.map((r) => (
              <button
                key={r.id}
                type="button"
                disabled={submitted}
                onClick={() => setLocal({ ...local, roof: r.id })}
                className={cn(
                  "text-left rounded-lg border px-2.5 py-1.5 text-xs transition-all",
                  local.roof === r.id
                    ? "border-solar-500 bg-solar-500/10 text-white ring-1 ring-solar-500/40"
                    : "border-white/10 bg-white/[0.02] text-ink-200 hover:border-white/20",
                )}
              >
                {r.label}
              </button>
            ))}
          </div>
        </div>

        {/* Postcode */}
        <div>
          <div className="flex items-center justify-between mb-1.5">
            <label className="text-xs font-semibold text-white block">Postcode</label>
            {error && <span className="text-[10px] text-red-400 font-semibold">{error}</span>}
          </div>
          <input
            type="text"
            inputMode="numeric"
            maxLength={4}
            placeholder="e.g. 2000"
            value={local.postcode}
            onChange={(e) => {
              setError("");
              setLocal({ ...local, postcode: e.target.value.replace(/[^0-9]/g, "") });
            }}
            disabled={submitted}
            // Performance Fix: text-base (16px) prevents iOS Safari from forcibly zooming in when you tap the input
            className="w-full bg-ink-800 rounded-lg px-3 py-2 text-base sm:text-sm text-white placeholder:text-ink-400 outline-none border border-white/5 focus:border-solar-500/60 font-mono tabular transition-colors"
          />
          <div className="text-[10px] text-ink-400 mt-1">For your STC rebate zone (NSW)</div>
        </div>

        <button
          type="submit"
          disabled={submitted}
          className="btn-press w-full rounded-full bg-solar-500 hover:bg-solar-400 text-ink-950 font-bold text-sm py-2.5 flex items-center justify-center gap-1.5 transition-colors"
        >
          Show me the numbers
          <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
            <path d="M5 12h14" /><path d="M13 5l7 7-7 7" />
          </svg>
        </button>
      </div>
    </form>
  );
}

/* ─────────────────────────────────────────────────────────── */
function QuoteCard({ quote, input }: { quote: any; input: QuoteInput }) {
  return (
    <div className="rounded-2xl border border-solar-500/40 bg-gradient-to-b from-ink-900 to-ink-950 overflow-hidden max-w-[300px]">
      <div className="px-4 py-3 bg-solar-500/15 border-b border-solar-500/20">
        <div className="flex items-center justify-between">
          <div className="text-[10px] uppercase tracking-widest text-solar-300 font-bold">
            Your ballpark (AUD, inc. GST)
          </div>
          <div className="text-[9px] text-ink-300">indicative</div>
        </div>
        <div className="text-xs text-ink-200 mt-0.5 truncate">
          Postcode {input.postcode} · {input.roof} · ${input.bill}/mo
        </div>
      </div>
      <div className="p-4 space-y-3">
        <div>
          <div className="text-[11px] text-ink-300 uppercase tracking-wider">Recommended system</div>
          <div className="font-mono text-2xl font-black text-white tabular">
            {quote.systemKw} <span className="text-sm font-bold text-ink-300">kW</span>
          </div>
          <div className="text-[10px] text-ink-400 mt-0.5">~{quote.panels} panels</div>
        </div>
        <div className="space-y-1 font-mono text-xs tabular">
          <div className="flex justify-between text-ink-300">
            <span>Gross price (inc. GST)</span>
            <span>${quote.gross.toLocaleString("en-AU")}</span>
          </div>
          <div className="flex justify-between text-ok">
            <span>Less: STC rebate</span>
            <span>− ${quote.stc.toLocaleString("en-AU")}</span>
          </div>
          <div className="pt-2 border-t border-white/5 flex justify-between items-baseline">
            <span className="text-[11px] text-white uppercase tracking-wider font-sans">You pay after STC</span>
            <span className="text-solar-500 font-black text-base">
              ${quote.low.toLocaleString("en-AU")}–${quote.high.toLocaleString("en-AU")}
            </span>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-3 pt-2 border-t border-white/5">
          <div>
            <div className="text-[11px] text-ink-300 uppercase tracking-wider">Annual savings</div>
            <div className="font-mono text-sm font-bold text-white tabular">
              ${quote.annualSavings.toLocaleString("en-AU")}
            </div>
          </div>
          <div>
            <div className="text-[11px] text-ink-300 uppercase tracking-wider">Break-even</div>
            <div className="font-mono text-sm font-bold text-white tabular">
              {quote.payback} yrs
            </div>
          </div>
        </div>
        <div className="text-[10px] text-ink-400 pt-1 leading-relaxed">
          Based on typical NSW production & tariffs. Refined after site survey.
        </div>
      </div>
    </div>
  );
}

/* ─────────────────────────────────────────────────────────── */
function FollowUpPrompt({ onSendDetails, onNoThanks }: { onSendDetails: () => void; onNoThanks: () => void }) {
  const [clicked, setClicked] = useState(false);

  return (
    <div className={cn(
      "rounded-2xl border border-white/10 bg-ink-800 p-3.5 max-w-[300px] space-y-3 transition-opacity",
      clicked && "opacity-50 pointer-events-none"
    )}>
      <div className="text-sm text-white leading-relaxed">
        Want the full breakdown — including every NSW rebate you qualify for — sent to your inbox?
      </div>
      <div className="flex gap-2">
        <button
          onClick={() => { setClicked(true); onSendDetails(); }}
          className="btn-press flex-1 rounded-full bg-solar-500 text-ink-950 text-xs font-bold px-3 py-2 hover:bg-solar-400"
        >
          Yeah, send it
        </button>
        <button
          onClick={() => { setClicked(true); onNoThanks(); }}
          className="btn-press flex-1 rounded-full border border-white/15 text-ink-200 text-xs font-semibold px-3 py-2 hover:bg-white/5"
        >
          Nah, cheers
        </button>
      </div>
      <div className="text-[10px] text-ink-400 leading-relaxed">
        No spam, no sales call. Just the numbers.
      </div>
    </div>
  );
}

/* ─────────────────────────────────────────────────────────── */
function PrivacyNotice() {
  return (
    <div className="max-w-[300px] rounded-xl border border-white/10 bg-ink-800/60 p-3 text-[10px] leading-relaxed text-ink-300">
      <div className="flex items-center gap-1.5 mb-1 text-solar-400 font-semibold uppercase tracking-widest">
        <svg viewBox="0 0 24 24" className="h-2.5 w-2.5" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
          <rect x="3" y="11" width="18" height="10" rx="2" /><path d="M7 11V7a5 5 0 0110 0v4" />
        </svg>
        Privacy note
      </div>
      {config.brandLegal} (ABN {config.abn}) collects your contact details only to send
      your quote. We store it in Australia, never sell it, and you can delete it any
      time — email <span className="text-solar-300">{config.privacyEmail}</span>.
      <a href="#/privacy" className="block mt-1.5 text-solar-400 underline underline-offset-2">
        Full Privacy Policy →
      </a>
    </div>
  );
}

/* ─────────────────────────────────────────────────────────── */
function ContactForm({ onSubmit }: { onSubmit: (data: ContactInput) => void }) {
  const [local, setLocal] = useState<ContactInput>({ name: "", contact: "" });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (submitted) return;
    setSubmitted(true);
    onSubmit(local);
  };

  return (
    <form
      onSubmit={handleSubmit}
      className={cn(
        "rounded-2xl border border-white/10 bg-ink-800 p-3.5 max-w-[300px] space-y-2.5 transition-opacity",
        submitted && "opacity-60 pointer-events-none"
      )}
    >
      <input
        autoFocus
        value={local.name}
        onChange={(e) => setLocal({ ...local, name: e.target.value })}
        placeholder="Your name"
        disabled={submitted}
        // Performance Fix: text-base prevents iOS Safari from forcibly zooming
        className="w-full bg-ink-900 rounded-lg px-3 py-2 text-base sm:text-sm text-white placeholder:text-ink-400 outline-none border border-white/5 focus:border-solar-500/60 transition-colors"
      />
      <input
        value={local.contact}
        onChange={(e) => setLocal({ ...local, contact: e.target.value })}
        placeholder="Email or mobile"
        disabled={submitted}
        className="w-full bg-ink-900 rounded-lg px-3 py-2 text-base sm:text-sm text-white placeholder:text-ink-400 outline-none border border-white/5 focus:border-solar-500/60 transition-colors"
      />
      <button
        type="submit"
        disabled={!local.name || !local.contact || submitted}
        className="btn-press w-full rounded-full bg-solar-500 text-ink-950 font-bold text-sm py-2 disabled:opacity-40 disabled:cursor-not-allowed hover:bg-solar-400 transition-colors"
      >
        Send me the breakdown
      </button>
    </form>
  );
}

/* ─────────────────────────────────────────────────────────── */
function StripeCta() {
  return (
    <a
      href={config.stripePaymentLink}
      target="_blank"
      rel="noopener"
      className="group block max-w-[280px] rounded-2xl border border-solar-500/40 bg-gradient-to-br from-solar-500/20 via-ink-900 to-ink-950 p-4 hover:border-solar-500/70 transition-colors"
    >
      <div className="flex items-center justify-between mb-2">
        <div className="text-[10px] uppercase tracking-widest text-solar-300 font-bold">
          Reserve your slot
        </div>
        <StripeLogo className="h-5 w-auto" />
      </div>
      <div className="text-white font-semibold leading-snug">
        Lock in your install date
      </div>
      <div className="text-ink-300 text-xs mt-0.5">
        {config.stripeDepositLabel}
      </div>
      <div className="mt-3 inline-flex items-center gap-1.5 rounded-full bg-solar-500 text-ink-950 text-xs font-bold px-3 py-1.5 group-hover:bg-solar-400 transition-colors">
        Pay securely
        <svg viewBox="0 0 24 24" className="h-3 w-3" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
          <path d="M5 12h14" /><path d="M13 5l7 7-7 7" />
        </svg>
      </div>
      <div className="mt-3 flex items-center gap-2 text-[10px] text-ink-400">
        <svg viewBox="0 0 24 24" className="h-3 w-3" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <rect x="3" y="11" width="18" height="10" rx="2" /><path d="M7 11V7a5 5 0 0110 0v4" />
        </svg>
        256-bit TLS · refundable anytime before survey
      </div>
    </a>
  );
}

function StripeLogo({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 60 25" className={className} aria-label="Stripe" role="img">
      <path
        fill="#635BFF"
        d="M59.64 14.28h-8.06c.19 1.93 1.6 2.55 3.2 2.55 1.64 0 2.96-.37 4.05-.95v3.32a12.3 12.3 0 0 1-4.56.85c-4.05 0-6.83-2.11-6.83-7.06 0-4.44 2.52-7.13 6.12-7.13 3.6 0 6.08 2.64 6.08 7.08v1.34zm-5.98-5.07c-1.26 0-2.19.95-2.19 2.48h4.32c0-1.53-.87-2.48-2.13-2.48zm-11.07 4.95v5.7h-4.2V6.2h5.64l-.04 3.18h-.06c-.54-1.16-1.7-1.63-2.96-1.63-.32 0-.62.03-.88.1v3.62c.34-.09.7-.14 1.1-.14 1.5 0 2.4.94 2.4 2.83zm-11.3-7.96v13.7h-4.2V6.2h4.2zm-7.86 9.08c0 1.82.96 2.45 2.55 2.45.92 0 1.8-.14 2.7-.4v3.22c-1.03.38-2.34.56-3.63.56-3.97 0-5.83-2.06-5.83-6.48V6.2h3.6l-.04 3.18h2.65v3.2h-2.65v2.7zm-7.88-3.2c0 2.65-1.6 4.4-4.2 4.4-1.26 0-2.15-.45-2.72-1.2v4.58h-4.2V6.2h4.2v1.1c.57-.82 1.46-1.3 2.72-1.3 2.6 0 4.2 1.75 4.2 4.4v2.68zm-4.2-2.5c-1.54 0-2.72 1.1-2.72 2.74 0 1.64 1.18 2.74 2.72 2.74 1.54 0 2.72-1.1 2.72-2.74 0-1.64-1.18-2.74-2.72-2.74zM1.42 16.34l.02-3.75c0-3.9 2.36-6.73 6.66-6.73 1.4 0 2.72.32 3.88.87l-1.08 3.28a6.8 6.8 0 0 0-2.68-.62c-1.86 0-2.68.83-2.68 2.18v1.34h5.44v3.43H1.42z"
      />
    </svg>
  );
}

function SunFace({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 40" className={className} aria-hidden>
      <defs>
        <radialGradient id="sf" cx="50%" cy="45%" r="55%">
          <stop offset="0" stopColor="#FFE0A8" />
          <stop offset="1" stopColor="#FF7A1A" />
        </radialGradient>
      </defs>
      <g stroke="#FF7A1A" strokeWidth="1.5" strokeLinecap="round" opacity="0.8">
        <line x1="20" y1="3" x2="20" y2="7" />
        <line x1="20" y1="33" x2="20" y2="37" />
        <line x1="3" y1="20" x2="7" y2="20" />
        <line x1="33" y1="20" x2="37" y2="20" />
      </g>
      <circle cx="20" cy="20" r="11" fill="url(#sf)" />
      <circle cx="16.5" cy="18.5" r="1.3" fill="#0A0B0E" />
      <circle cx="23.5" cy="18.5" r="1.3" fill="#0A0B0E" />
      <path d="M15 23 Q20 26.5 25 23" stroke="#0A0B0E" strokeWidth="1.5" strokeLinecap="round" fill="none" />
    </svg>
  );
}

/* ─────────────────────────────────────────────────────────────
   LEAD DELIVERY
   Posts the completed quote + contact details to Web3Forms, which
   forwards them to the inbox configured at web3forms.com.
   Returns false if it fails so the UI can offer a mailto fallback —
   a lead should never disappear silently.
   ───────────────────────────────────────────────────────────── */
async function sendLead(
  contact: ContactInput,
  quote: QuoteInput | null,
  est: ReturnType<typeof calculateQuote> | null,
): Promise<boolean> {
  if (!config.web3formsKey) {
    console.warn(
      "[OpenSolar] No web3formsKey set in src/config.ts — this lead was NOT delivered:",
      { contact, quote },
    );
    return false;
  }

  try {
    const res = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify({
        access_key: config.web3formsKey,
        subject: `New solar quote — ${contact.name} (${quote?.postcode ?? "NSW"})`,
        from_name: "OpenSolar Energy website",
        // Lead details
        Name: contact.name,
        Contact: contact.contact,
        Postcode: quote?.postcode ?? "—",
        "Monthly bill": quote ? `$${quote.bill}` : "—",
        "Roof type": quote?.roof ?? "—",
        // Estimate we showed them
        "System size": est ? `${est.systemKw} kW (~${est.panels} panels)` : "—",
        "Gross price (inc GST)": est ? `$${est.gross.toLocaleString("en-AU")}` : "—",
        "STC rebate": est ? `$${est.stc.toLocaleString("en-AU")}` : "—",
        "Net after STC": est
          ? `$${est.low.toLocaleString("en-AU")}–$${est.high.toLocaleString("en-AU")}`
          : "—",
        "Est. annual savings": est ? `$${est.annualSavings.toLocaleString("en-AU")}` : "—",
        "Est. payback": est ? `${est.payback} years` : "—",
        Submitted: new Date().toLocaleString("en-AU", { timeZone: "Australia/Sydney" }),
        Source: `${config.domain} — Sunny chatbot`,
      }),
    });
    const json = await res.json();
    return Boolean(json?.success);
  } catch (err) {
    console.error("[OpenSolar] Lead delivery failed:", err);
    return false;
  }
}

/* Fallback shown if delivery fails — pre-fills an email so the lead survives */
function EmailFallback({
  data, quote, est,
}: {
  data: ContactInput;
  quote: QuoteInput | null;
  est: ReturnType<typeof calculateQuote> | null;
}) {
  const body = [
    `Name: ${data.name}`,
    `Contact: ${data.contact}`,
    `Postcode: ${quote?.postcode ?? ""}`,
    `Monthly bill: $${quote?.bill ?? ""}`,
    `Roof type: ${quote?.roof ?? ""}`,
    est ? `Estimated system: ${est.systemKw} kW` : "",
    est ? `Estimated net after STC: $${est.low.toLocaleString("en-AU")}–$${est.high.toLocaleString("en-AU")}` : "",
    "",
    "Please send me the full breakdown.",
  ].filter(Boolean).join("\n");

  const href = `mailto:${config.email}?subject=${encodeURIComponent(
    `Solar quote request — ${data.name}`,
  )}&body=${encodeURIComponent(body)}`;

  return (
    <a
      href={href}
      className="btn-press inline-flex items-center gap-2 rounded-full bg-solar-500 hover:bg-solar-400 text-ink-950 font-bold text-sm px-5 py-2.5 max-w-[280px]"
    >
      Email it to us instead
      <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
        <path d="M5 12h14" /><path d="M13 5l7 7-7 7" />
      </svg>
    </a>
  );
}

/* ─────────────────────────────────────────────────────────── */
function calculateQuote(input: QuoteInput) {
  const rate = 0.33;
  const productionPerKw = 1500;
  const installCostPerW = 1.55;
  const stcPerW = 0.40;

  const annualKwh = (input.bill / rate) * 12;
  const systemKw = Math.max(3, Math.min(13.5, (annualKwh * 0.85) / productionPerKw));

  const roofMult =
    input.roof === "Colorbond" ? 0.97 :
    input.roof === "Slate"     ? 1.18 :
    input.roof === "Flat"      ? 1.08 : 1.00;

  const gross = Math.round(systemKw * 1000 * installCostPerW * roofMult);
  const stc = Math.round(systemKw * 1000 * stcPerW);
  const net = gross - stc;
  const low = Math.round(net * 0.96);
  const high = Math.round(net * 1.06);
  const annualSavings = Math.round(systemKw * productionPerKw * rate * 0.85);
  const payback = Math.round((net / annualSavings) * 10) / 10;
  const panels = Math.ceil(systemKw / 0.44);

  return {
    systemKw: Math.round(systemKw * 10) / 10,
    low, high, gross, stc, net, annualSavings, payback, panels,
  };
}
