import { API_BASE, FALLBACK_PLANS, PublicPlan, TENANT_SLUG } from "./site";

async function publicFetch(path: string, init?: RequestInit) {
  const res = await fetch(`${API_BASE}${path}${path.includes("?") ? "&" : "?"}tenantSlug=${encodeURIComponent(TENANT_SLUG)}`, {
    ...init,
    headers: {
      "Content-Type": "application/json",
      "X-Tenant-Slug": TENANT_SLUG,
      ...(init?.headers || {}),
    },
    cache: "no-store",
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    const message = Array.isArray(data.message) ? data.message.join(", ") : data.message;
    throw new Error(message || `Request failed (${res.status})`);
  }
  return data;
}

export async function fetchPublicPlans(): Promise<PublicPlan[]> {
  try {
    const data = await publicFetch("/public/plans");
    const items = Array.isArray(data.items) ? (data.items as PublicPlan[]) : [];
    return items.length ? items : FALLBACK_PLANS;
  } catch {
    return FALLBACK_PLANS;
  }
}

export async function startPayuCheckout(body: {
  kind: "rental" | "store";
  fullName: string;
  phone: string;
  email: string;
  city?: string;
  bookingType?: string;
  startDate?: string;
  vehiclePreference?: string;
  notes?: string;
  planId?: string;
  planName?: string;
  amount?: number;
  items?: { name: string; qty: number; price: number }[];
  address?: string;
  gstin?: string;
  coupon?: string;
}) {
  return publicFetch("/public/checkout", {
    method: "POST",
    body: JSON.stringify(body),
  }) as Promise<{ id: string; checkoutUrl: string; amount: number; invoiceNumber: string; message: string }>;
}
