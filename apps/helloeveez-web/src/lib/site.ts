export const SITE = {
  name: "helloeveez",
  shortName: "helloeveez",
  tagline: "Smart Mobility for a Sustainable Future",
  phoneDisplay: "+91 861 859 86 83",
  phoneTel: "+918618598683",
  email: "info@helloeveez.com",
  city: "Bengaluru",
  hours: "Monday – Saturday, 9:00 AM – 7:00 PM",
  whatsapp: "https://wa.me/918618598683",
};

export const API_BASE =
  process.env.NEXT_PUBLIC_API_URL?.trim() ||
  (typeof window === "undefined" ? "http://127.0.0.1:4000/api/v1" : "https://fleetel-switchride-pmxt5.ondigitalocean.app/api/v1");

export const TENANT_SLUG = process.env.NEXT_PUBLIC_TENANT_SLUG?.trim() || "helloeveez";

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
    eligibility: "Personal commute and trial rides",
    terms: "Battery swapping included. Helmet provided.",
  },
  {
    id: "weekly",
    name: "Weekly rental",
    charges: 1800,
    durationDays: 7,
    billingFrequency: "Weekly",
    eligibility: "Delivery partners and short contracts",
    terms: "Free maintenance during the rental week.",
  },
  {
    id: "monthly",
    name: "Monthly rental",
    charges: 5999,
    durationDays: 30,
    billingFrequency: "Monthly",
    eligibility: "Riders and small fleets",
    terms: "Unlimited battery swaps. Own-it path available after 200 days.",
  },
  {
    id: "fleet",
    name: "Fleet / business",
    charges: 0,
    durationDays: 30,
    billingFrequency: "Monthly",
    eligibility: "Logistics, campus and corporate fleets",
    terms: "Custom pricing. Includes service and swap network access.",
  },
];
