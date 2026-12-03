"use client";

import { FormEvent } from "react";
import { SITE, whatsappHref } from "@/lib/site";

export function WhatsAppForm({
  topic,
  extraFields = [],
}: {
  topic: string;
  extraFields?: { name: string; label: string; placeholder?: string }[];
}) {
  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const lines = [`helloeveez ${topic} from ${SITE.origin}`];
    for (const [key, value] of form.entries()) {
      if (String(value).trim()) lines.push(`${key}: ${String(value)}`);
    }
    window.open(whatsappHref(lines.join("\n")), "_blank", "noopener,noreferrer");
  }

  return (
    <form onSubmit={onSubmit} className="grid gap-3 rounded-3xl bg-white p-6 shadow-sm">
      <input required name="Name" placeholder="Full name" className="rounded-xl border px-3 py-2" />
      <input required name="Phone" placeholder="Mobile" className="rounded-xl border px-3 py-2" />
      <input name="Email" type="email" placeholder="Email" className="rounded-xl border px-3 py-2" />
      {extraFields.map((field) => (
        <input key={field.name} name={field.name} placeholder={field.placeholder || field.label} className="rounded-xl border px-3 py-2" />
      ))}
      <textarea name="Details" rows={3} placeholder="Tell helloeveez what you need" className="rounded-xl border px-3 py-2" />
      <button className="btn-green justify-center">Ask on WhatsApp</button>
      <p className="text-xs text-slate-500">For queries only. Rentals and store checkout use PayU. {SITE.city} only.</p>
    </form>
  );
}
