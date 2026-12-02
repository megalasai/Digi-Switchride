import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = { title: "Our Solutions" };

export default function SolutionsPage() {
  return (
    <div>
      <section className="hero-mesh py-16 text-white">
        <div className="mx-auto max-w-6xl px-4">
          <p className="text-sm text-white/70">Home / Solutions</p>
          <h1 className="mt-3 text-4xl font-semibold">Complete electric mobility solutions</h1>
        </div>
      </section>
      <section className="mx-auto max-w-6xl px-4 py-16">
        <div className="grid gap-6 md:grid-cols-2">
          {[
            ["EV bike rentals", "Flexible rental packages for personal and commercial riders."],
            ["Corporate fleet leasing", "Scale delivery and staff mobility without owning a petrol fleet."],
            ["EV refurbishment", "Certified restoration so every vehicle is ride-ready."],
            ["Service & maintenance", "Scheduled service plus breakdown support."],
            ["Battery solutions", "Health checks, replacement and swapping support."],
            ["Genuine spare parts", "Parts and accessories for everyday operations."],
            ["Fleet operations", "Inspection and operational support for OEMs and fleet owners."],
            ["Buy • Sell • Exchange", "Certified refurbished two-wheelers with quality assurance."],
          ].map(([title, text]) => (
            <article key={title} className="rounded-3xl bg-white p-6 shadow-sm">
              <h2 className="text-xl font-semibold">{title}</h2>
              <p className="mt-2 text-slate-600">{text}</p>
            </article>
          ))}
        </div>
        <div className="mt-16">
          <p className="text-sm font-semibold uppercase tracking-widest text-green-700">Process</p>
          <h2 className="mt-2 text-3xl font-semibold">How our service works</h2>
          <div className="mt-8 grid gap-4 md:grid-cols-4">
            {[
              ["Choose your service", "Select your required EV solution or rental package."],
              ["Book online", "Complete the booking form — it is sent into MoventraX."],
              ["Vehicle delivery", "Receive your EV or schedule a service appointment."],
              ["Ongoing support", "Enjoy continuous maintenance and customer support."],
            ].map(([title, text]) => (
              <article key={title} className="rounded-2xl border border-green-100 p-5">
                <h3 className="font-semibold">{title}</h3>
                <p className="mt-2 text-sm text-slate-600">{text}</p>
              </article>
            ))}
          </div>
        </div>
        <Link href="/book" className="mt-10 inline-block rounded-full bg-green-700 px-6 py-3 font-semibold text-white">
          Book online
        </Link>
      </section>
    </div>
  );
}
