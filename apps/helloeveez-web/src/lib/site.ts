export const SITE = {
  name: "Hello EV Solutions",
  shortName: "HelloEVEZZ",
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
