// ──────────────────────────────────────────────────────────────
// OpenSolar Energy — Australian site configuration
// Solar retailer model: we design/sell; CEC-accredited contractors install.
// ──────────────────────────────────────────────────────────────

export const config = {
  // ── Brand ─────────────────────────────────────────────────
  brand: "OpenSolar Energy",
  brandShort: "OpenSolar",
  brandLegal: "OpenSolar Energy",

  // ── Domain / SEO ──────────────────────────────────────────
  domain: "opensolars.com",
  siteUrl: "https://opensolars.com",
  tagline: "Own your power. Cut your bill by up to 90%.",
  description:
    "OpenSolar Energy — NSW solar retailer. We design your system and manage your project end-to-end; installation by CEC-accredited electrical contractors. Free quote in under 2 minutes.",
  ogImage: "https://opensolars.com/og.jpg",

  // ── Stripe checkout ───────────────────────────────────────
  // [OPTIONAL] Create a Payment Link: https://dashboard.stripe.com/payment-links
  // Until filled in, all Stripe CTAs are hidden automatically.
  stripePaymentLink: "",
  stripeDepositLabel: "$99 refundable reservation (inc. GST)",
  currency: "AUD",

  // ── AU Business Credentials ───────────────────────────────
  // Your ABN is set. Retailer-specific credentials below.
  abn: "19 905 422 981",
  acn: "",

  // CEC Retailer Accreditation (optional but strongly recommended — see note
  // in chat). If/when you get this, fill it in and the "CEC Accredited Retailer"
  // badge appears automatically.
  cecRetailerAccreditation: "",

  // We're a retailer, not an installer — no electrical contractor licence needed
  // on our side. The subcontracted installers carry their own licences.

  // ── Installer network statement (shown in footer + Terms) ──
  // This is the honest, ACCC-safe way to describe your model.
  installerStatement:
    "Installation is performed by independent CEC-accredited electrical contractors engaged by OpenSolar Energy. Each contractor holds their own state electrical licence and public-liability insurance.",

  serviceStates: ["NSW"],
  governingLawState: "NSW",

  // ── Contact ───────────────────────────────────────────────
  phone: {
    display: "",
    href: "",
  },
  email: "hello@opensolars.com",
  complaintsEmail: "complaints@opensolars.com",
  privacyEmail: "privacy@opensolars.com",
  postalAddress: "Sydney, NSW 2000",
  hours: "Mon–Sat, 7am–7pm AEST",

  // ── Social ────────────────────────────────────────────────
  social: {
    x: "",
    instagram: "",
    youtube: "",
    linkedin: "",
  },

  // ── LEAD CAPTURE (⚠️ REQUIRED — leads are lost without this) ──
  // The chatbot collects name + email but CANNOT deliver it anywhere
  // until you paste a free Web3Forms access key below.
  //
  // Setup takes 60 seconds, no credit card:
  //   1. Go to https://web3forms.com
  //   2. Enter the inbox you want leads sent to (e.g. hello@opensolars.com)
  //   3. They email you an Access Key — paste it here
  //
  // Every completed chatbot quote then lands in your inbox with the
  // customer's name, contact, postcode, bill, roof type and full estimate.
  web3formsKey: "efcf684a-441a-4001-99d1-e132d252b81b",

  // ── TESTIMONIALS ──────────────────────────────────────────
  // ⚠️ LEGAL: Publishing invented testimonials breaches s18 of the Australian
  //    Consumer Law (misleading conduct). The ACCC actively prosecutes this.
  //
  //    This array is EMPTY on purpose. While empty, the site shows a factual
  //    "Our commitments" section instead — so nothing looks unfinished.
  //
  //    Add real customers here (with their written permission) and the
  //    testimonials section switches on automatically.
  //
  // Shape to use:
  // {
  //   quote: "What the customer actually said.",
  //   name: "Sarah M.",
  //   loc: "Penrith, NSW",
  //   system: "6.6 kW · REC Alpha",
  //   savings: "$1,840 saved in year 1",
  // },
  testimonials: [] as Array<{
    quote: string;
    name: string;
    loc: string;
    system: string;
    savings: string;
  }>,

  // ── Compliance copy constants ─────────────────────────────
  compliance: {
    gstIncluded: true,
    savingsDisclaimer:
      "Savings estimates are indicative only, based on typical NSW usage and production data. Actual savings depend on your roof, orientation, shading, usage patterns, and retailer tariff. We confirm your exact numbers before you sign.",
    stcDisclaimer:
      "STC (Small-scale Technology Certificate) rebate value is calculated at the current deeming rate and spot price, applied as a point-of-sale discount. Final value may vary slightly at install date.",
    savingsMaxClaim: "up to",
  },

  sla: {
    quoteResponse: "24 hours",
    complaintAcknowledgement: "2 business days",
    complaintResolution: "20 business days",
    serviceCallout: "5 business days",
  },
} as const;

// ── Helpers ────────────────────────────────────────────────
export function formatAUD(n: number, { showGst = true }: { showGst?: boolean } = {}) {
  const s = n.toLocaleString("en-AU", { style: "currency", currency: "AUD", maximumFractionDigits: 0 });
  return showGst ? `${s} inc. GST` : s;
}

export const hasStripe = Boolean(config.stripePaymentLink);
export const hasLeadCapture = Boolean(config.web3formsKey);
export const hasTestimonials = config.testimonials.length > 0;
export const hasCecRetailer = Boolean(config.cecRetailerAccreditation);
export const hasPhone = Boolean(config.phone.display && config.phone.href);
export const activeSocials = (
  Object.entries(config.social) as [keyof typeof config.social, string][]
).filter(([, url]) => Boolean(url));
