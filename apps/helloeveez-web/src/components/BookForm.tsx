"use client";

import { FormEvent, Suspense, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { AppLink as Link } from "@/components/AppLink";
import { createWebsiteBooking, fetchPublicPlans } from "@/lib/api";
import { SupportLinks } from "@/components/SupportLinks";
import { GetTheApp } from "@/components/GetTheApp";
import { UpiPay } from "@/components/UpiPay";
import { WebsiteKycForm } from "@/components/WebsiteKycForm";
import { FALLBACK_PLANS, PublicPlan, SITE } from "@/lib/site";

function bookingTypeFromPlan(plan: PublicPlan | undefined) {
  const freq = plan?.billingFrequency || "";
  if (freq === "Weekly" || freq === "Daily" || freq === "Hourly" || freq === "Monthly") return freq;
  if ((plan?.durationDays || 0) <= 1) return "Daily";
  if ((plan?.durationDays || 0) <= 7) return "Weekly";
  return "Monthly";
}

export function BookForm() {
  return (
    <Suspense fallback={<div className="rounded-3xl bg-white p-6 text-sm text-slate-500">Loading plans…</div>}>
      <BookFormFields />
    </Suspense>
  );
}

function BookFormFields() {
  const search = useSearchParams();
  const preset = search.get("plan") || "";
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [paid, setPaid] = useState<{ amount: number; name: string; bookingId?: string; phone?: string } | null>(null);
  const [paymentDone, setPaymentDone] = useState(false);
  const [plans, setPlans] = useState<PublicPlan[]>(FALLBACK_PLANS);
  const [planId, setPlanId] = useState(preset);

  useEffect(() => {
    fetchPublicPlans().then((items) => {
      setPlans(items);
      setPlanId((current) => current || preset || items[0]?.id || "");
    });
  }, [preset]);

  const selected = plans.find((p) => p.id === planId);
  const payable = Boolean(selected?.charges);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    const form = new FormData(event.currentTarget);
    if (!payable) {
      setError("This plan needs a custom quote. Use WhatsApp, call, or Contact us.");
      return;
    }
    setLoading(true);
    try {
      const fullName = String(form.get("fullName") || "");
      const phone = String(form.get("phone") || "");
      const created = await createWebsiteBooking({
        fullName,
        phone,
        email: String(form.get("email") || ""),
        city: String(form.get("city") || SITE.city) || undefined,
        bookingType: bookingTypeFromPlan(selected),
        planId: selected?.id,
        planName: selected?.name,
        startDate: String(form.get("startDate") || "") || undefined,
        vehiclePreference: String(form.get("vehiclePreference") || "") || undefined,
        notes: String(form.get("notes") || "") || undefined,
      });
      setPaid({
        amount: selected?.charges || 0,
        name: selected?.name || "helloeveez rental",
        bookingId: created.id,
        phone,
      });
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not start booking");
    } finally {
      setLoading(false);
    }
  }

  if (paid) {
    return (
      <div className="grid gap-4">
        <p className="text-sm font-semibold text-green-800">
          {paymentDone
            ? "Payment recorded. Upload KYC and submit the booking request."
            : "Booking received. Pay with UPI, then upload KYC and submit the request."}
        </p>
        <UpiPay
          amount={paid.amount}
          note={paid.name}
          bookingId={paid.bookingId}
          phone={paid.phone}
          onPaid={() => setPaymentDone(true)}
        />
        {paymentDone && paid.bookingId && paid.phone ? (
          <WebsiteKycForm bookingId={paid.bookingId} phone={paid.phone} />
        ) : (
          <p className="text-sm text-slate-600">After you pay, tap “I have paid” to unlock KYC upload.</p>
        )}
        <GetTheApp />
        <SupportLinks />
      </div>
    );
  }

  return (
    <div className="grid gap-4">
      <GetTheApp />
    <form onSubmit={onSubmit} className="grid gap-4 rounded-3xl border border-green-100 bg-white p-6 shadow-lg shadow-green-950/5 md:grid-cols-2">
      <label className="grid gap-1 text-sm md:col-span-2">
        Available plan
        <select
          name="planId"
          value={planId}
          onChange={(e) => setPlanId(e.target.value)}
          className="rounded-xl border border-slate-200 px-3 py-2"
        >
          {plans.map((plan) => (
            <option key={plan.id} value={plan.id}>
              {plan.name} · {plan.charges ? `₹${plan.charges.toLocaleString("en-IN")}` : "Custom"} · {plan.durationDays} days
            </option>
          ))}
        </select>
      </label>
      <label className="grid gap-1 text-sm">
        Full name
        <input required name="fullName" className="rounded-xl border border-slate-200 px-3 py-2" />
      </label>
      <label className="grid gap-1 text-sm">
        Mobile number
        <input required name="phone" inputMode="tel" placeholder="8618598683" className="rounded-xl border border-slate-200 px-3 py-2" />
      </label>
      <label className="grid gap-1 text-sm">
        Email
        <input required type="email" name="email" className="rounded-xl border border-slate-200 px-3 py-2" />
      </label>
      <label className="grid gap-1 text-sm">
        City
        <input name="city" defaultValue={SITE.city} className="rounded-xl border border-slate-200 px-3 py-2" />
      </label>
      <label className="grid gap-1 text-sm">
        Preferred start
        <input type="date" name="startDate" className="rounded-xl border border-slate-200 px-3 py-2" />
      </label>
      <label className="grid gap-1 text-sm">
        Vehicle preference
        <input name="vehiclePreference" placeholder="Delivery bike, commuter scooter…" className="rounded-xl border border-slate-200 px-3 py-2" />
      </label>
      <label className="grid gap-1 text-sm md:col-span-2">
        Notes
        <textarea name="notes" rows={3} className="rounded-xl border border-slate-200 px-3 py-2" />
      </label>
      {error ? <p className="md:col-span-2 text-sm text-red-600">{error}</p> : null}
      <p className="md:col-span-2 text-sm font-semibold text-green-900">Payment: UPI QR ({SITE.upiId}). After payment you will upload KYC and submit the request.</p>
      <div className="md:col-span-2">
        <UpiPay amount={selected?.charges || undefined} note={selected?.name} />
      </div>
      <button disabled={loading || !payable} className="btn-green md:col-span-2 justify-center disabled:opacity-60">
        {loading ? "Saving booking…" : payable ? `Confirm booking${selected?.charges ? ` · ₹${selected.charges.toLocaleString("en-IN")}` : ""}` : "Contact us for this plan"}
      </button>
      <p className="md:col-span-2 text-sm text-slate-600">
        Need information only?{" "}
        <Link href="/enquire" className="font-semibold text-green-800">
          Send an enquiry with no payment
        </Link>
        .
      </p>
      <SupportLinks className="md:col-span-2" />
    </form>
    </div>
  );
}
