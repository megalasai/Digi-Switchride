import { API_BASE, FALLBACK_PLANS, PublicPlan, TENANT_SLUG } from "./site";

export async function fetchPublicPlans(): Promise<PublicPlan[]> {
  try {
    const res = await fetch(`${API_BASE}/public/plans?tenantSlug=${encodeURIComponent(TENANT_SLUG)}`, {
      headers: { "X-Tenant-Slug": TENANT_SLUG },
      cache: "no-store",
    });
    const data = await res.json().catch(() => ({}));
    const items = Array.isArray(data.items) ? (data.items as PublicPlan[]) : [];
    return items.length ? items : FALLBACK_PLANS;
  } catch {
    return FALLBACK_PLANS;
  }
}

export async function submitWebsiteBooking(body: {
  fullName: string;
  phone: string;
  email?: string;
  city?: string;
  bookingType: string;
  startDate?: string;
  vehiclePreference?: string;
  notes?: string;
  planId?: string;
  planName?: string;
}) {
  const res = await fetch(`${API_BASE}/public/bookings?tenantSlug=${encodeURIComponent(TENANT_SLUG)}`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "X-Tenant-Slug": TENANT_SLUG,
    },
    body: JSON.stringify(body),
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    const message = Array.isArray(data.message) ? data.message.join(", ") : data.message;
    throw new Error(message || `Could not send booking (${res.status})`);
  }
  return data as { id: string; status: string; message: string };
}
