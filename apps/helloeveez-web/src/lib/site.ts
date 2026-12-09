export const SITE = {
  name: "helloeveez",
  shortName: "helloeveez",
  legalName: "Hello EV Solutions",
  tagline: "Smart Mobility for a Sustainable Future",
  origin: "https://helloeveez.com",
  phoneDisplay: "+91 861 859 86 83",
  phoneTel: "+918618598683",
  email: "info@helloeveez.com",
  city: "Bengaluru",
  region: "Bengaluru, Karnataka",
  hours: "Monday – Saturday, 9:00 AM – 7:00 PM",
  whatsapp: "https://wa.me/918618598683",
  whatsappNumber: "918618598683",
  upiId: "helloeveezpvtltd@nyes",
  upiName: "HELLOEVEEZ PVT LTD",
  androidApk: "/app/helloeveez.apk",
  /** App Store or TestFlight when published. Empty uses this site's /app page. */
  iosAppUrl: (process.env.NEXT_PUBLIC_IOS_APP_URL || "").trim(),
};

export function upiPayHref(amount?: number, note?: string) {
  const params = new URLSearchParams({
    pa: SITE.upiId,
    pn: SITE.upiName,
    cu: "INR",
  });
  if (amount && amount > 0) params.set("am", amount.toFixed(2));
  if (note) params.set("tn", note.slice(0, 50));
  return `upi://pay?${params.toString()}`;
}

export const API_BASE =
  typeof window === "undefined"
    ? process.env.NEXT_PUBLIC_API_URL?.trim() || "http://127.0.0.1:4000/api/v1"
    : "/api/v1";

export const TENANT_SLUG = process.env.NEXT_PUBLIC_TENANT_SLUG?.trim() || "helloeveez";

/** App Platform mounts this site under a path on the admin hostname. Empty on helloeveez.com. */
export const BASE_PATH = (process.env.NEXT_PUBLIC_BASE_PATH || "").trim().replace(/\/$/, "");

export function asset(path: string) {
  const normalized = path.startsWith("/") ? path : `/${path}`;
  return `${BASE_PATH}${normalized}`;
}

export function pagePath(href: string) {
  if (!href.startsWith("/")) return href;
  if (!BASE_PATH) return href;
  if (href === BASE_PATH || href.startsWith(`${BASE_PATH}/`)) return href;
  if (href === "/") return `${BASE_PATH}/`;
  return `${BASE_PATH}${href}`;
}

export function whatsappHref(text: string) {
  return `${SITE.whatsapp}?text=${encodeURIComponent(text)}`;
}

function publicOrigin() {
  if (typeof window !== "undefined") return window.location.origin;
  return SITE.origin;
}

function isAppleStoreUrl(url: string) {
  return /apps\.apple\.com|testflight\.apple\.com/i.test(url);
}

export function androidAppShareUrl() {
  return `${publicOrigin()}${asset(SITE.androidApk)}`;
}

export function iosAppShareUrl() {
  if (SITE.iosAppUrl && isAppleStoreUrl(SITE.iosAppUrl)) return SITE.iosAppUrl;
  return `${publicOrigin()}${pagePath("/app")}`;
}

export function appLinksMessage() {
  return [
    "Helloeveez apps",
    "",
    "For Ride, please download the Helloeveez app and register your profile.",
    "",
    `Android: ${androidAppShareUrl()}`,
    `iOS: ${iosAppShareUrl()}`,
    "",
    "Android: open the link on your phone and allow install from the browser.",
    "iOS: open the link on iPhone.",
  ].join("\n");
}

/** WhatsApp chat with optional Indian mobile number, prefilled with text. */
export function whatsappToNumberHref(phone: string, text: string) {
  const digits = phone.replace(/\D/g, "");
  const intl = digits.length === 10 ? `91${digits}` : digits.replace(/^0+/, "");
  if (intl.length >= 10) {
    return `https://wa.me/${intl}?text=${encodeURIComponent(text)}`;
  }
  return `https://wa.me/?text=${encodeURIComponent(text)}`;
}

export type PublicPlan = {
  id: string;
  name: string;
  charges: number;
  durationDays: number;
  billingFrequency: string;
  eligibility?: string | null;
  terms?: string | null;
};

export const FALLBACK_PLANS: PublicPlan[] = [
  {
    id: "daily",
    name: "Daily rental",
    charges: 350,
    durationDays: 1,
    billingFrequency: "Daily",
    eligibility: "Personal commute and trial rides in Bengaluru",
    terms: "Battery swapping included. Helmet provided.",
  },
  {
    id: "weekly",
    name: "Weekly rental",
    charges: 1800,
    durationDays: 7,
    billingFrequency: "Weekly",
    eligibility: "Delivery partners and short contracts in Bengaluru",
    terms: "Free maintenance during the rental week.",
  },
  {
    id: "monthly",
    name: "Monthly rental",
    charges: 5999,
    durationDays: 30,
    billingFrequency: "Monthly",
    eligibility: "Riders and small fleets in Bengaluru",
    terms: "Unlimited battery swaps. Own-it path available after 200 days.",
  },
  {
    id: "fleet",
    name: "Fleet / business",
    charges: 0,
    durationDays: 30,
    billingFrequency: "Monthly",
    eligibility: "Logistics, campus and corporate fleets in Bengaluru",
    terms: "Custom pricing from helloeveez. Includes service and swap network access.",
  },
];

export const PLAN_PHOTOS: Record<string, string> = {
  daily: "/images/scooter.png",
  weekly: "/images/charging.png",
  monthly: "/images/why-ev.jpg",
  fleet: "/images/about-company.jpg",
};

export function planPhoto(plan: PublicPlan) {
  const key = plan.id.toLowerCase();
  if (PLAN_PHOTOS[key]) return PLAN_PHOTOS[key];
  const freq = plan.billingFrequency.toLowerCase();
  if (freq.includes("day") || freq.includes("daily")) return PLAN_PHOTOS.daily;
  if (freq.includes("week")) return PLAN_PHOTOS.weekly;
  if (freq.includes("month")) return PLAN_PHOTOS.monthly;
  return PLAN_PHOTOS.fleet;
}
