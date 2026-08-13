import { SunMark } from "./Nav";
import { config, activeSocials, hasCecRetailer, hasPhone, hasStripe } from "../config";

const SOCIAL_META: Record<string, { label: string; glyph: string }> = {
  x: { label: "X", glyph: "M15.5 3H19l-7.2 8.3L20.5 21H14l-5-6.1L3.3 21H0l7.6-8.8L0 3h6.6l4.5 5.6L15.5 3zm-1.2 16h2L7.8 5H5.7l8.6 14z" },
  instagram: { label: "Instagram", glyph: "IG" },
  youtube: { label: "YouTube", glyph: "YT" },
  linkedin: { label: "LinkedIn", glyph: "in" },
};

export function Footer({ onQuote }: { onQuote: () => void }) {
  return (
    <footer className="relative bg-ink-950 border-t border-white/10">
      {/* CTA band */}
      <div className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-solar-500 via-solar-400 to-amber-300" />
        <div className="absolute inset-0 opacity-30 bg-grid" />
        <div className="relative mx-auto max-w-7xl px-5 sm:px-8 py-14 sm:py-20 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div>
            <h3 className="text-3xl sm:text-5xl font-black text-ink-950 tracking-tight leading-[1.02]">
              Ready to stop renting
              <br />
              your electricity?
            </h3>
            <p className="mt-3 text-ink-950/80 text-base sm:text-lg font-medium">
              Free quote in under 2 minutes. No credit check, no obligation.
            </p>
          </div>
          <div className="flex flex-col sm:flex-row gap-3 shrink-0">
            <button
              onClick={onQuote}
              className="btn-press inline-flex items-center gap-2 rounded-full bg-ink-950 text-white font-semibold px-7 py-4 hover:bg-ink-800"
            >
              Talk to Sunny
              <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M5 12h14" /><path d="M13 5l7 7-7 7" />
              </svg>
            </button>
            {hasStripe && (
              <a
                href={config.stripePaymentLink}
                target="_blank"
                rel="noopener"
                className="btn-press inline-flex items-center gap-2 rounded-full border-2 border-ink-950/40 bg-white/10 text-ink-950 font-semibold px-7 py-4 hover:bg-white/20"
              >
                Reserve with Stripe
              </a>
            )}
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-5 sm:px-8 py-16">
        <div className="grid grid-cols-2 md:grid-cols-5 gap-10">
          <div className="col-span-2">
            <div className="flex items-center gap-2.5">
              <SunMark className="h-7 w-7" />
              <span className="text-[17px] font-bold tracking-tight text-white">
                Open<span className="text-solar-500">Solar</span>
                <span className="ml-1 text-[11px] font-semibold tracking-[0.18em] text-ink-200 uppercase align-middle">Energy</span>
              </span>
            </div>
            <p className="mt-4 text-ink-300 max-w-sm leading-relaxed">
              NSW solar retailer. We custom design your system, manage your project
              end-to-end, and engage CEC-accredited electrical contractors to install —
              so every job is done safely and to Australian Standards.
            </p>

            {/* Credentials — only show what's actually set */}
            <div className="mt-5 rounded-xl border border-white/10 bg-white/[0.02] p-4 space-y-1.5 font-mono text-xs text-ink-200 tabular">
              <div><span className="text-ink-400">Trading as:</span> {config.brandLegal}</div>
              <div><span className="text-ink-400">ABN:</span> {config.abn}</div>
              {config.acn && <div><span className="text-ink-400">ACN:</span> {config.acn}</div>}
              {hasCecRetailer && <div><span className="text-ink-400">CEC Retailer Accred.:</span> {config.cecRetailerAccreditation}</div>}
            </div>

            <a
              href={`https://${config.domain}`}
              className="mt-4 inline-flex items-center gap-1.5 text-sm font-mono text-solar-400 hover:text-solar-300 tabular"
            >
              {config.domain}
              <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M7 17L17 7" /><path d="M8 7h9v9" />
              </svg>
            </a>

            {activeSocials.length > 0 && (
              <div className="mt-6 flex items-center gap-3">
                {activeSocials.map(([key, url]) => {
                  const m = SOCIAL_META[key];
                  return (
                    <SocialIcon key={key} href={url} label={m.label} glyph={m.glyph} isX={key === "x"} />
                  );
                })}
              </div>
            )}
          </div>

          <FooterCol title="Product" links={["How it works", "Savings calculator", "Financing", "Battery storage", "Monitoring app"]} />
          <div>
            <div className="text-xs font-bold tracking-widest uppercase text-white mb-4">Legal</div>
            <ul className="space-y-2.5 text-sm text-ink-300">
              <li><a href="#/privacy" className="hover:text-white">Privacy Policy</a></li>
              <li><a href="#/terms" className="hover:text-white">Terms &amp; Conditions</a></li>
              <li><a href="#/warranty" className="hover:text-white">Warranty</a></li>
              <li><a href="#/complaints" className="hover:text-white">Complaints</a></li>
              <li><a href={`mailto:${config.privacyEmail}`} className="hover:text-white">Privacy enquiries</a></li>
            </ul>
          </div>
          <div>
            <div className="text-xs font-bold tracking-widest uppercase text-white mb-4">
              Service area
            </div>
            <ul className="space-y-1.5 text-sm text-ink-300">
              <li>New South Wales</li>
              <li className="text-ink-400 text-xs mt-2 leading-relaxed">
                Greater Sydney, Newcastle, Wollongong, Central Coast, Blue Mountains, Illawarra, Southern Highlands.
              </li>
            </ul>
            <div className="mt-6 text-xs font-bold tracking-widest uppercase text-white mb-3">
              Contact
            </div>
            <ul className="space-y-1.5 text-sm text-ink-300">
              {hasPhone && (
                <li><a href={config.phone.href} className="hover:text-white">{config.phone.display}</a></li>
              )}
              <li><a href={`mailto:${config.email}`} className="hover:text-white">{config.email}</a></li>
              <li>{config.hours}</li>
            </ul>
          </div>
        </div>

        {/* Installer model disclosure — ACCC-friendly */}
        <div className="mt-14 pt-8 border-t border-white/5">
          <div className="text-xs font-bold tracking-widest uppercase text-white mb-3">
            How installation works
          </div>
          <p className="text-[12px] text-ink-300 leading-relaxed max-w-2xl">
            {config.installerStatement} Every installer we engage holds a current state
            electrical contractor licence and public-liability insurance, which we
            verify on engagement. Installations comply with AS/NZS 3000 (Wiring Rules),
            AS/NZS 5033 (PV array installation), and AS/NZS 4777 (grid-connection). A
            Certificate of Compliance (Electrical Work) is issued on every job.
          </p>
        </div>

        {/* Certifications + copyright */}
        <div className="mt-8 pt-8 border-t border-white/5 flex flex-col lg:flex-row lg:items-start lg:justify-between gap-6">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-ink-300">
            {hasCecRetailer && <CertBadge>CEC Accredited Retailer</CertBadge>}
            <CertBadge>Installs by CEC-accredited contractors</CertBadge>
            {hasStripe && <CertBadge>Stripe-secured checkout</CertBadge>}
            <CertBadge>All prices inc. GST</CertBadge>
            <CertBadge>Consumer guarantees under ACL</CertBadge>
          </div>
          <div className="text-xs text-ink-400 max-w-xl text-left lg:text-right leading-relaxed">
            © {new Date().getFullYear()} {config.brandLegal} (ABN {config.abn}).
            {config.brand} is a solar retailer; installation is performed by
            independent CEC-accredited electrical contractors. All estimates are
            indicative and subject to site survey. STC rebate value calculated at
            the prevailing deeming rate and spot price at install date. Consumer
            guarantees under the Australian Consumer Law cannot be excluded.
            {hasStripe && " Reservations processed securely via Stripe and refundable in full any time before your site survey."}
          </div>
        </div>
      </div>
    </footer>
  );
}

function SocialIcon({ href, label, glyph, isX }: { href: string; label: string; glyph: string; isX?: boolean }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/[0.03] hover:bg-white/[0.06] text-ink-200 text-xs font-bold"
    >
      {isX ? (
        <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" fill="currentColor" aria-hidden>
          <path d={glyph} />
        </svg>
      ) : (
        glyph
      )}
    </a>
  );
}

function FooterCol({ title, links }: { title: string; links: string[] }) {
  return (
    <div>
      <div className="text-xs font-bold tracking-widest uppercase text-white mb-4">{title}</div>
      <ul className="space-y-2.5 text-sm text-ink-300">
        {links.map((l) => (
          <li key={l}><a href="#" className="hover:text-white transition-colors">{l}</a></li>
        ))}
      </ul>
    </div>
  );
}

function CertBadge({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-flex items-center gap-1.5 border border-white/10 bg-white/[0.03] rounded-full px-3 py-1.5 font-semibold text-ink-200">
      <svg viewBox="0 0 24 24" className="h-3.5 w-3.5 text-solar-500" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M9 12l2 2 4-4" /><circle cx="12" cy="12" r="10" />
      </svg>
      {children}
    </span>
  );
}
