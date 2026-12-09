"use client";

import { FormEvent, useState } from "react";
import { AppLink as Link } from "@/components/AppLink";
import { SupportLinks } from "@/components/SupportLinks";
import { createWebsiteBooking } from "@/lib/api";
import { SITE } from "@/lib/site";

export function EnquiryForm() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [done, setDone] = useState("");

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    const form = new FormData(event.currentTarget);
    setLoading(true);
    try {
      const created = await createWebsiteBooking({
        fullName: String(form.get("fullName") || ""),
        phone: String(form.get("phone") || ""),
        email: String(form.get("email") || ""),
        city: String(form.get("city") || SITE.city) || undefined,
        vehiclePreference: String(form.get("vehiclePreference") || "") || undefined,
        notes: String(form.get("notes") || "") || undefined,
        enquiry: true,
      });
      setDone(created.message);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not send enquiry");
    } finally {
      setLoading(false);
    }
  }

  if (done) {
    return (
      <div className="grid gap-3 rounded-3xl border border-green-100 bg-white p-6 shadow-sm">
        <p className="text-sm font-semibold text-green-800">{done}</p>
        <SupportLinks />
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="grid gap-4 rounded-3xl border border-green-100 bg-white p-6 shadow-lg shadow-green-950/5 md:grid-cols-2">
      <p className="md:col-span-2 text-sm text-slate-600">
        Send an enquiry with no payment. To book an EV, pay with UPI and upload KYC on the{" "}
        <Link href="/book" className="font-semibold text-green-800">
          Book EV
        </Link>{" "}
        page.
      </p>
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
      <label className="grid gap-1 text-sm md:col-span-2">
        Vehicle preference
        <input name="vehiclePreference" placeholder="Delivery bike, commuter scooter…" className="rounded-xl border border-slate-200 px-3 py-2" />
      </label>
      <label className="grid gap-1 text-sm md:col-span-2">
        What do you need?
        <textarea required name="notes" rows={4} className="rounded-xl border border-slate-200 px-3 py-2" />
      </label>
      {error ? <p className="md:col-span-2 text-sm text-red-600">{error}</p> : null}
      <button disabled={loading} className="btn-green md:col-span-2 justify-center disabled:opacity-60">
        {loading ? "Sending enquiry…" : "Send enquiry (no payment)"}
      </button>
      <SupportLinks className="md:col-span-2" />
    </form>
  );
}
