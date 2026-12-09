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
  const text = await res.text();
  const data = (() => {
    try {
      return text ? JSON.parse(text) : {};
    } catch {
      return { message: text };
    }
  })();
  if (!res.ok) {
    const raw = Array.isArray(data.message) ? data.message.join(", ") : data.message || text;
    const message = String(raw || `Request failed (${res.status})`);
    if (/cannot post/i.test(message)) {
      throw new Error("Payment API is not running. Start the Helloeveez API on port 4000 and try Book & Pay again.");
    }
    throw new Error(message);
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

export async function createWebsiteBooking(body: {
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
  enquiry?: boolean;
}) {
  return publicFetch("/public/bookings", {
    method: "POST",
    body: JSON.stringify(body),
  }) as Promise<{
    id: string;
    status: string;
    estimatedAmount?: number;
    message: string;
    verificationUrl?: string;
    enquiry?: boolean;
  }>;
}

export async function submitWebsiteKyc(
  bookingId: string,
  phone: string,
  documents: { documentType: string; documentNumber?: string; blobUrl: string }[],
) {
  return publicFetch(`/public/bookings/${encodeURIComponent(bookingId)}/kyc`, {
    method: "POST",
    body: JSON.stringify({ phone, documents }),
  }) as Promise<{ id: string; status: string; kycStatus: string; message: string }>;
}

export async function confirmWebsitePayment(bookingId: string, phone: string) {
  return publicFetch(`/public/bookings/${encodeURIComponent(bookingId)}/paid`, {
    method: "POST",
    body: JSON.stringify({ phone }),
  }) as Promise<{ id: string; status: string; whatsappSent: boolean; verificationUrl?: string; message: string }>;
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
