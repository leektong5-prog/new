import { useEffect } from "react";
import { config } from "../config";
import { SunMark } from "./Nav";

export type LegalPageId = "privacy" | "terms" | "warranty" | "complaints";

export function LegalPage({ page, onBack }: { page: LegalPageId; onBack: () => void }) {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
  }, [page]);

  return (
    <div className="min-h-screen bg-ink-950 text-ink-100">
      {/* header */}
      <header className="sticky top-0 z-40 bg-ink-950/90 backdrop-blur-md border-b border-white/5">
        <div className="mx-auto max-w-4xl px-5 sm:px-8 h-16 flex items-center justify-between">
          <button onClick={onBack} className="inline-flex items-center gap-2 text-sm text-ink-200 hover:text-white">
            <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M19 12H5" /><path d="M12 19l-7-7 7-7" />
            </svg>
            Back to {config.brandShort}
          </button>
          <div className="flex items-center gap-2.5">
            <SunMark className="h-6 w-6" />
            <span className="text-sm font-bold tracking-tight text-white">
              Open<span className="text-solar-500">Solar</span> Energy
            </span>
          </div>
        </div>
      </header>

      <article className="mx-auto max-w-3xl px-5 sm:px-8 py-12 sm:py-16">
        <div className="text-xs font-semibold tracking-[0.22em] text-solar-500 uppercase mb-4">
          {page === "privacy" && "Privacy Policy"}
          {page === "terms" && "Terms & Conditions"}
          {page === "warranty" && "Warranty"}
          {page === "complaints" && "Complaints & Dispute Resolution"}
        </div>
        <h1 className="text-3xl sm:text-4xl font-black tracking-tight text-white mb-3">
          {page === "privacy" && "Privacy Policy"}
          {page === "terms" && "Terms & Conditions"}
          {page === "warranty" && "Warranty & Consumer Guarantees"}
          {page === "complaints" && "Complaints & Dispute Resolution"}
        </h1>
        <p className="text-sm text-ink-400 mb-10 font-mono tabular">
          Last updated {new Date().toLocaleDateString("en-AU", { year: "numeric", month: "long", day: "numeric" })} · Applies to {config.domain}
        </p>

        <div className="prose-legal">
          {page === "privacy" && <Privacy />}
          {page === "terms" && <Terms />}
          {page === "warranty" && <Warranty />}
          {page === "complaints" && <Complaints />}
        </div>

        <div className="mt-14 pt-8 border-t border-white/5 text-xs text-ink-400 space-y-1 font-mono tabular">
          <div>{config.brandLegal} · ABN {config.abn}</div>
          {config.cecRetailerAccreditation && <div>CEC Retailer Accreditation: {config.cecRetailerAccreditation}</div>}
          <div>Solar retailer · Installs by CEC-accredited contractors</div>
          <div>{config.postalAddress}</div>
          <div>{config.email}{config.phone.display ? ` · ${config.phone.display}` : ""}</div>
        </div>
      </article>
    </div>
  );
}

/* ───────────────────────────────────────────────────────────── */
function Section({ n, title, children }: { n: string; title: string; children: React.ReactNode }) {
  return (
    <section className="mb-10">
      <h2 className="text-xl font-bold text-white mb-3 flex items-baseline gap-3">
        <span className="font-mono text-sm text-solar-500 tabular">{n}</span>
        <span>{title}</span>
      </h2>
      <div className="text-ink-200/90 leading-relaxed space-y-3">{children}</div>
    </section>
  );
}

/* ───────────────────────────────────────────────────────────── */
function Privacy() {
  return (
    <>
      <p className="text-ink-200/90 leading-relaxed mb-8">
        {config.brandLegal} ("we", "us", "our") is committed to protecting your personal
        information under the <em>Privacy Act 1988</em> (Cth) and the 13 Australian
        Privacy Principles (APPs). This policy explains what we collect, why, how we
        use it, and your rights.
      </p>

      <Section n="01" title="Who we are">
        <p>{config.brandLegal} (solar retailer)</p>
        <p>ABN {config.abn}</p>
        {config.cecRetailerAccreditation && <p>CEC Retailer Accreditation {config.cecRetailerAccreditation}</p>}
        <p>{config.postalAddress}</p>
        <p>Privacy Officer: <a href={`mailto:${config.privacyEmail}`} className="text-solar-400 underline">{config.privacyEmail}</a></p>
      </Section>

      <Section n="02" title="What personal information we collect">
        <p>We collect only what's needed to quote, design, install, and service your solar system:</p>
        <ul className="list-disc pl-5 space-y-1">
          <li>Contact details (name, email, phone, address)</li>
          <li>Property information (roof type, orientation, shading, NMI)</li>
          <li>Energy usage data (your retailer bills, smart-meter data with your consent)</li>
          <li>Payment details (processed via Stripe — we don't store card numbers)</li>
          <li>Photos of your property (with consent) for design and compliance</li>
          <li>For STC assignment: identification documents required by the Clean Energy Regulator</li>
        </ul>
      </Section>

      <Section n="03" title="How we collect it">
        <p>Directly from you (quote form, chatbot, phone, email, site survey), from your energy retailer with your consent, and from publicly available sources (e.g. satellite imagery for roof assessment).</p>
      </Section>

      <Section n="04" title="Why we collect it (purposes)">
        <ul className="list-disc pl-5 space-y-1">
          <li>Prepare an accurate quote and system design</li>
          <li>Process your order, payment, and financing</li>
          <li>Apply for the STC rebate and grid-connection approvals on your behalf</li>
          <li>Install and commission your system</li>
          <li>Ongoing monitoring, warranty, and after-sales support</li>
          <li>Comply with CEC, Clean Energy Regulator, and state licensing obligations</li>
          <li>With your consent, send you product updates and referral offers</li>
        </ul>
      </Section>

      <Section n="05" title="Who we share it with">
        <p>We only disclose personal information where necessary to deliver your install, or where required by law:</p>
        <ul className="list-disc pl-5 space-y-1">
          <li>Your energy distributor and retailer (grid connection)</li>
          <li>Clean Energy Regulator (STC assignment and compliance)</li>
          <li>Clean Energy Council (accreditation audits)</li>
          <li>State regulators (electrical safety inspections)</li>
          <li>Stripe (payments) — PCI-DSS Level 1 certified</li>
          <li>Our financing partners (only if you apply for finance)</li>
          <li>Panel/inverter manufacturers (warranty registration)</li>
        </ul>
        <p>We do <strong>not</strong> sell, rent, or trade your personal information.</p>
      </Section>

      <Section n="06" title="Cross-border disclosure">
        <p>Some service providers (e.g. Stripe, Google Workspace) may store data on servers outside Australia. We take reasonable steps to ensure recipients handle data consistent with the APPs.</p>
      </Section>

      <Section n="07" title="How we keep it secure">
        <p>Encrypted in transit (TLS 1.3) and at rest, role-based access, audit logs, and annual security reviews. Physical files are stored in locked facilities and destroyed after the retention period.</p>
      </Section>

      <Section n="08" title="Data retention">
        <p>We retain records for 7 years (tax and consumer-law obligations), and for the life of the warranty (up to 25 years) for panels and inverters. You can request deletion of non-regulatory data at any time.</p>
      </Section>

      <Section n="09" title="Your rights (APP 12 & 13)">
        <ul className="list-disc pl-5 space-y-1">
          <li>Request access to the personal information we hold about you</li>
          <li>Request correction of inaccurate or outdated information</li>
          <li>Opt out of marketing communications at any time</li>
          <li>Lodge a complaint with us, or with the OAIC (see Section 10)</li>
        </ul>
        <p>Email <a href={`mailto:${config.privacyEmail}`} className="text-solar-400 underline">{config.privacyEmail}</a> — we respond within 30 days.</p>
      </Section>

      <Section n="10" title="Cookies & analytics">
        <p>We use essential cookies (session, security) and privacy-respecting analytics (e.g. Plausible) that do not set cookies or collect personal identifiers. No third-party ad trackers.</p>
      </Section>

      <Section n="11" title="Changes to this policy">
        <p>We may update this policy from time to time. The current version is always posted at <a href={`https://${config.domain}/#/privacy`} className="text-solar-400 underline">{config.domain}/#/privacy</a>.</p>
      </Section>

      <Section n="12" title="Office of the Australian Information Commissioner">
        <p>If you're not satisfied with our response to a privacy complaint:</p>
        <p>OAIC — <a href="https://www.oaic.gov.au" className="text-solar-400 underline">oaic.gov.au</a> · 1300 363 992 · enquiries@oaic.gov.au</p>
      </Section>
    </>
  );
}

/* ───────────────────────────────────────────────────────────── */
function Terms() {
  return (
    <>
      <p className="text-ink-200/90 leading-relaxed mb-8">
        These Terms & Conditions ("Terms") govern your use of {config.domain} and any
        solar system quote, reservation, or installation by {config.brandLegal}
        ("we", "us"). By requesting a quote or paying a reservation deposit, you accept
        these Terms.
      </p>

      <Section n="01" title="Who we are">
        <p>{config.brandLegal}, ABN {config.abn}. We are a solar retailer; installation is performed by independent CEC-accredited electrical contractors who hold their own state electrical contractor licences and insurance. {config.installerStatement}</p>
      </Section>

      <Section n="02" title="Quotes & pricing">
        <ul className="list-disc pl-5 space-y-1">
          <li>All prices on this site and in quotes are in Australian dollars and <strong>include GST</strong> unless explicitly stated otherwise.</li>
          <li>Quotes are valid for 30 days from issue and are subject to site survey.</li>
          <li>STC rebate amounts shown are indicative, calculated at the prevailing deeming rate and STC spot price, and are applied as a point-of-sale discount. Final STC value is locked at the date of installation.</li>
          <li>Final contract price is agreed in writing after site survey and before installation begins.</li>
        </ul>
      </Section>

      <Section n="03" title="Reservation deposit">
        <ul className="list-disc pl-5 space-y-1">
          <li>The {config.stripeDepositLabel} reserves an installation slot.</li>
          <li>The deposit is <strong>fully refundable</strong> at any time before your site survey is completed, no questions asked. Request a refund by emailing {config.email}.</li>
          <li>After the site survey, the deposit is credited toward your contract price and becomes subject to the cancellation terms in your installation contract.</li>
          <li>Deposits are processed via Stripe Pty Ltd under their standard terms.</li>
        </ul>
      </Section>

      <Section n="04" title="Our role — solar retailer">
        <p>{config.brand} is a <strong>solar retailer</strong>. We custom design your system, prepare your quote, manage your project, and hold the contract with you. <strong>Installation is performed by independent CEC-accredited electrical contractors</strong> engaged by us on a per-job basis.</p>
        <p>Before any contractor installs on your roof, we verify they hold:</p>
        <ul className="list-disc pl-5 space-y-1">
          <li>Current CEC Grid-Connect Solar PV Installer accreditation</li>
          <li>A current NSW Electrical Contractor Licence (or equivalent in other states)</li>
          <li>Public-liability insurance of at least $10 million</li>
          <li>Workers' compensation insurance (where required)</li>
        </ul>
        <p>We remain the contracting party responsible to you under the Australian Consumer Law for the goods and services supplied, regardless of the subcontracting arrangement.</p>
      </Section>

      <Section n="05" title="Installation contract">
        <p>A separate written Installation Agreement is signed after the site survey and before installation. That Agreement governs the install itself (scope, timelines, payment schedule, variations). In the event of a conflict, the Installation Agreement prevails.</p>
      </Section>

      <Section n="06" title="Your obligations">
        <ul className="list-disc pl-5 space-y-1">
          <li>Provide accurate information about your property, energy usage, and any existing electrical work.</li>
          <li>Ensure reasonable site access on installation day.</li>
          <li>Disclose any asbestos, structural defects, or heritage overlays before installation.</li>
          <li>Obtain body-corporate approval if required (units, townhouses).</li>
        </ul>
      </Section>

      <Section n="07" title="Consumer guarantees (Australian Consumer Law)">
        <p><strong>Nothing in these Terms excludes, restricts or modifies</strong> any consumer guarantee, right, or remedy conferred on you by the <em>Competition and Consumer Act 2010</em> (Cth) or any State or Territory law that cannot lawfully be excluded.</p>
        <p>Our goods come with guarantees that cannot be excluded under the Australian Consumer Law. You are entitled to a replacement or refund for a major failure and for compensation for any other reasonably foreseeable loss or damage. You are also entitled to have the goods repaired or replaced if the goods fail to be of acceptable quality and the failure does not amount to a major failure.</p>
      </Section>

      <Section n="08" title="Limitation of liability (to the extent permitted by law)">
        <p>To the maximum extent permitted by law, our total liability for any claim arising from these Terms or your installation is limited to the contract price of the installation. We are not liable for indirect, consequential, or economic loss except where such loss is reasonably foreseeable and not excluded by law.</p>
      </Section>

      <Section n="09" title="Cooling-off & cancellation">
        <p>For installations arranged at your home following an unsolicited approach (door-to-door or telemarketing), you have a 10-business-day cooling-off period under the ACL. For online-initiated sales (including this site), the statutory cooling-off period does not automatically apply — however, your reservation deposit remains fully refundable until the site survey is completed.</p>
      </Section>

      <Section n="10" title="Intellectual property">
        <p>System designs, diagrams, proposals, and content on this site are © {config.brandLegal}. You may use the quote and design documents for your personal installation decision, but may not resell or redistribute them.</p>
      </Section>

      <Section n="11" title="Disputes & governing law">
        <p>These Terms are governed by the laws of {config.governingLawState}, Australia. You and we submit to the non-exclusive jurisdiction of its courts. Before litigation, both parties agree to attempt good-faith resolution via our complaints process (see <a href="#/complaints" className="text-solar-400 underline">Complaints page</a>).</p>
      </Section>

      <Section n="12" title="Changes to these Terms">
        <p>We may update these Terms. The current version is always at <a href={`https://${config.domain}/#/terms`} className="text-solar-400 underline">{config.domain}/#/terms</a>. Your continued use of the site after changes constitutes acceptance.</p>
      </Section>
    </>
  );
}

/* ───────────────────────────────────────────────────────────── */
function Warranty() {
  return (
    <>
      <p className="text-ink-200/90 leading-relaxed mb-8">
        Every installation from {config.brand} is covered by manufacturer warranties
        on the equipment, our own workmanship warranty, and — critically — your
        non-excludable rights under the Australian Consumer Law (ACL).
      </p>

      <div className="rounded-xl border border-solar-500/30 bg-solar-500/5 p-5 mb-10 text-sm text-ink-100 leading-relaxed">
        <strong className="text-white block mb-1">Australian Consumer Law notice</strong>
        Our goods and services come with guarantees that cannot be excluded under the ACL.
        The warranties below are <em>in addition to</em> — not a replacement for — those
        statutory rights.
      </div>

      <Section n="01" title="Panel warranty">
        <ul className="list-disc pl-5 space-y-1">
          <li><strong>Product warranty:</strong> 15 years (REC) or 25 years (Qcells) against manufacturing defects.</li>
          <li><strong>Performance warranty:</strong> 25 years — minimum 92% output at year 1, declining no more than 0.25% per year thereafter (min. 86% at year 25).</li>
          <li>Administered by {config.brandShort} on your behalf; manufacturer is the warrantor of last resort.</li>
        </ul>
      </Section>

      <Section n="02" title="Inverter warranty">
        <ul className="list-disc pl-5 space-y-1">
          <li>Microinverters (Enphase IQ8): 12-year standard, extendable to 25 years.</li>
          <li>String inverters (Fronius, SMA, SolarEdge): 10-year standard, extendable.</li>
          <li>Batteries (Tesla Powerwall 3, BYD): 10 years / 37.8 MWh throughput, whichever comes first.</li>
        </ul>
      </Section>

      <Section n="03" title="Workmanship warranty">
        <p>A <strong>10-year workmanship warranty</strong> is provided by the CEC-accredited installation contractor we engage for your job, and is <strong>backed by {config.brandShort} as the contracting retailer</strong>. This covers installation defects including roof penetrations, mounting, cabling, and electrical connections. If the original installer is no longer available, {config.brandShort} will arrange repair or replacement via another CEC-accredited contractor at our cost during this period.</p>
      </Section>

      <Section n="04" title="What's not covered">
        <ul className="list-disc pl-5 space-y-1">
          <li>Damage from storms, hail beyond IEC 61215 test rating, fire, flood, or other acts of God (covered by your home insurance).</li>
          <li>Damage from third-party work on your roof after installation.</li>
          <li>Normal degradation within the performance-warranty tolerance.</li>
          <li>Systems modified without our written consent.</li>
        </ul>
      </Section>

      <Section n="05" title="Making a warranty claim">
        <ol className="list-decimal pl-5 space-y-1">
          <li>Contact us: <a href={`mailto:${config.email}`} className="text-solar-400 underline">{config.email}</a> or {config.phone.display}.</li>
          <li>Provide your installation reference and a description/photos of the issue.</li>
          <li>We acknowledge within {config.sla.complaintAcknowledgement} and schedule an inspection within {config.sla.serviceCallout} (urgent electrical issues: next business day).</li>
          <li>If covered, repair/replacement is at our cost (including labour and travel within our service area).</li>
        </ol>
      </Section>

      <Section n="06" title="Transfer of warranty">
        <p>Manufacturer warranties and our workmanship warranty transfer automatically to the new owner if you sell your home — at no cost. Just notify us so we can update the monitoring account.</p>
      </Section>

      <Section n="07" title="ACCC contact">
        <p>If you believe your consumer-guarantee rights have not been met:</p>
        <p>ACCC — <a href="https://www.accc.gov.au" className="text-solar-400 underline">accc.gov.au</a> · 1300 302 502</p>
      </Section>
    </>
  );
}

/* ───────────────────────────────────────────────────────────── */
function Complaints() {
  return (
    <>
      <p className="text-ink-200/90 leading-relaxed mb-8">
        We take complaints seriously and aim to resolve them quickly, fairly, and
        informally wherever possible. Here's how the process works.
      </p>

      <Section n="01" title="How to complain">
        <p>Any of these channels works — written complaints are easier for us to track, but phone is fine too:</p>
        <ul className="list-disc pl-5 space-y-1">
          <li>Email: <a href={`mailto:${config.complaintsEmail}`} className="text-solar-400 underline">{config.complaintsEmail}</a></li>
          <li>Phone: {config.phone.display} (ask for the complaints team)</li>
          <li>Post: {config.postalAddress} — Attn: Complaints</li>
        </ul>
        <p>Please include your name, address, installation date (or quote reference), and a description of the issue and what outcome you're seeking.</p>
      </Section>

      <Section n="02" title="Our response times">
        <ul className="list-disc pl-5 space-y-1">
          <li><strong>Acknowledgement:</strong> within {config.sla.complaintAcknowledgement}</li>
          <li><strong>Investigation & written response:</strong> within {config.sla.complaintResolution}</li>
          <li><strong>Urgent electrical issues:</strong> next business day — regardless of office hours, call {config.phone.display}.</li>
        </ul>
      </Section>

      <Section n="03" title="What we'll do">
        <p>We'll investigate, talk to you if we need more information, and give you a written outcome including any remedy (repair, replacement, refund, or compensation) we're offering. If you're not satisfied with the outcome, we'll explain why and point you to the external escalation options below.</p>
      </Section>

      <Section n="04" title="Escalation — if we can't resolve it">
        <p>If we haven't resolved your complaint within {config.sla.complaintResolution}, or you're not satisfied with the outcome, you can escalate to:</p>
        <div className="space-y-4">
          <div>
            <strong className="text-white">NSW Fair Trading</strong>
            <p className="text-sm">Your first port of call for NSW consumer disputes, electrical work, and home-building issues.</p>
            <p className="text-sm"><a href="https://www.fairtrading.nsw.gov.au" className="text-solar-400 underline">fairtrading.nsw.gov.au</a> · 13 32 20</p>
          </div>
          <div>
            <strong className="text-white">Clean Energy Council (CEC)</strong>
            <p className="text-sm">For complaints about CEC-accredited installers, installer conduct, and solar product issues.</p>
            <p className="text-sm"><a href="https://www.cleanenergycouncil.org.au" className="text-solar-400 underline">cleanenergycouncil.org.au</a> · 1300 720 428</p>
          </div>
          <div>
            <strong className="text-white">Energy & Water Ombudsman NSW (EWON)</strong>
            <p className="text-sm">For grid-connection, feed-in-tariff, and retailer disputes in NSW.</p>
            <p className="text-sm"><a href="https://www.ewon.com.au" className="text-solar-400 underline">ewon.com.au</a> · 1800 246 545</p>
          </div>
          <div>
            <strong className="text-white">NSW Resources Regulator (electrical safety)</strong>
            <p className="text-sm">For urgent electrical safety concerns — SafeWork NSW · 13 10 50</p>
          </div>
          <div>
            <strong className="text-white">ACCC</strong>
            <p className="text-sm">For misleading conduct, consumer-guarantee, or competition issues — <a href="https://www.accc.gov.au" className="text-solar-400 underline">accc.gov.au</a> · 1300 302 502</p>
          </div>
          <div>
            <strong className="text-white">OAIC</strong>
            <p className="text-sm">For privacy complaints — <a href="https://www.oaic.gov.au" className="text-solar-400 underline">oaic.gov.au</a> · 1300 363 992</p>
          </div>
        </div>
      </Section>

      <Section n="05" title="No detriment">
        <p>You will not be treated less favourably for making a complaint in good faith. Making a complaint does not affect your statutory warranties or consumer-guarantee rights.</p>
      </Section>

      <Section n="06" title="Record-keeping">
        <p>We keep a record of every complaint, the investigation steps, and the outcome for 7 years, consistent with our privacy policy and regulatory obligations.</p>
      </Section>
    </>
  );
}
