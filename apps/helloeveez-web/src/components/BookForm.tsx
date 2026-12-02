"use client";

import { FormEvent, useState } from "react";
import { submitWebsiteBooking } from "@/lib/api";

export function BookForm() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setSuccess("");
    const form = new FormData(event.currentTarget);
    setLoading(true);
    try {
      const result = await submitWebsiteBooking({
        fullName: String(form.get("fullName") || ""),
        phone: String(form.get("phone") || ""),
        email: String(form.get("email") || "") || undefined,
        city: String(form.get("city") || "") || "Bengaluru",
        bookingType: String(form.get("bookingType") || "Monthly"),
        startDate: String(form.get("startDate") || "") || undefined,
        vehiclePreference: String(form.get("vehiclePreference") || "") || undefined,
        notes: String(form.get("notes") || "") || undefined,
      });
      setSuccess(result.message || "Booking sent to MoventraX.");
      event.currentTarget.reset();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not send booking");
    } finally {
      setLoading(false);
    }
  }

  return (
    <form onSubmit={onSubmit} className="grid gap-4 rounded-3xl bg-white p-6 shadow-xl shadow-green-950/10 md:grid-cols-2">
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
        <input type="email" name="email" className="rounded-xl border border-slate-200 px-3 py-2" />
      </label>
      <label className="grid gap-1 text-sm">
        City
        <input name="city" defaultValue="Bengaluru" className="rounded-xl border border-slate-200 px-3 py-2" />
      </label>
      <label className="grid gap-1 text-sm">
        Plan
        <select name="bookingType" defaultValue="Monthly" className="rounded-xl border border-slate-200 px-3 py-2">
          <option value="Daily">Daily rental</option>
          <option value="Weekly">Weekly rental</option>
          <option value="Monthly">Monthly rental</option>
          <option value="Hourly">Hourly</option>
        </select>
      </label>
      <label className="grid gap-1 text-sm">
        Preferred start
        <input type="date" name="startDate" className="rounded-xl border border-slate-200 px-3 py-2" />
      </label>
      <label className="grid gap-1 text-sm md:col-span-2">
        Vehicle preference
        <input name="vehiclePreference" placeholder="Delivery bike, commuter scooter…" className="rounded-xl border border-slate-200 px-3 py-2" />
      </label>
      <label className="grid gap-1 text-sm md:col-span-2">
        Notes
        <textarea name="notes" rows={3} className="rounded-xl border border-slate-200 px-3 py-2" />
      </label>
      {error ? <p className="md:col-span-2 text-sm text-red-600">{error}</p> : null}
      {success ? <p className="md:col-span-2 text-sm text-green-700">{success}</p> : null}
      <button disabled={loading} className="md:col-span-2 rounded-full bg-green-700 px-6 py-3 font-semibold text-white hover:bg-green-800 disabled:opacity-60">
        {loading ? "Sending to MoventraX…" : "Book your EV"}
      </button>
    </form>
  );
}
