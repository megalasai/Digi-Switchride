import type { Metadata } from "next";
import { PageBanner, Photo } from "@/components/Photo";
import { WhatsAppForm } from "@/components/WhatsAppForm";
import { BATTERY_PLANS } from "@/lib/catalog";
import { SITE } from "@/lib/site";

export const metadata: Metadata = { title: "Battery solutions" };

export default function BatteryPage() {
  return (
    <div>
      <PageBanner
        title="Battery solutions"
        subtitle={`Swap network and subscription plans for helloeveez rentals and for your own vehicle in ${SITE.city}.`}
        crumb="Battery"
      />
      <section className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-16 lg:grid-cols-2">
        <div>
          <p className="text-sm font-semibold uppercase tracking-widest text-green-600">Battery swapping</p>
          <h2 className="mt-2 text-4xl font-bold">Charge less. Ride more in Bengaluru.</h2>
          <p className="mt-4 text-slate-600">
            helloeveez operates a multi-brand swapping network across Bangalore. Replace a discharged battery in about two
            minutes at 100+ stations. This is the helloeveez.com network — not a third-party city or brand.
          </p>
          <div className="mt-8 grid grid-cols-3 gap-4">
            <div><p className="text-3xl font-bold text-green-700">100+</p><p className="text-sm text-slate-500">Stations in Bengaluru</p></div>
            <div><p className="text-3xl font-bold text-green-700">24/7</p><p className="text-sm text-slate-500">Available</p></div>
            <div><p className="text-3xl font-bold text-green-700">2 min</p><p className="text-sm text-slate-500">Average swap</p></div>
          </div>
        </div>
        <Photo src="/images/battery-swap1.png" alt="helloeveez battery swap" className="h-[360px] rounded-[2rem]" />
      </section>
      <section className="bg-white py-16">
        <div className="mx-auto max-w-6xl px-4">
          <h2 className="text-3xl font-bold">Battery subscription plans</h2>
          <p className="mt-3 max-w-2xl text-slate-600">
            If you already own an EV, call helloeveez about a battery subscription for that vehicle. Compatibility is confirmed on {SITE.phoneDisplay}.
          </p>
          <div className="mt-8 grid gap-5 md:grid-cols-3">
            {BATTERY_PLANS.map((plan) => (
              <article key={plan.id} className="rounded-3xl border border-green-100 p-6">
                <h3 className="text-xl font-bold">{plan.name}</h3>
                <p className="mt-3 text-3xl font-extrabold text-green-800">{plan.charges ? `₹${plan.charges.toLocaleString("en-IN")}` : "Included"}</p>
                <p className="mt-3 text-sm text-slate-600">{plan.detail}</p>
                <a href={`tel:${SITE.phoneTel}`} className="btn-green mt-6 justify-center">Call about this plan</a>
              </article>
            ))}
          </div>
        </div>
      </section>
      <section className="mx-auto grid max-w-6xl gap-10 px-4 py-16 lg:grid-cols-2">
        <div>
          <h2 className="text-3xl font-bold">Ask about your own vehicle</h2>
          <p className="mt-3 text-slate-600">For questions, WhatsApp, call or Contact us. Rentals and store checkout use PayU.</p>
        </div>
        <WhatsAppForm
          topic="battery subscription"
          extraFields={[{ name: "Vehicle", label: "Vehicle", placeholder: "Your EV make / model" }]}
        />
      </section>
    </div>
  );
}
