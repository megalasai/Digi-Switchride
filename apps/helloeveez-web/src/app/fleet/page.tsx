import type { Metadata } from "next";
import { PageBanner, Photo } from "@/components/Photo";
import { WhatsAppForm } from "@/components/WhatsAppForm";
import { SITE } from "@/lib/site";

export const metadata: Metadata = { title: "Business & fleet" };

export default function FleetPage() {
  return (
    <div>
      <PageBanner
        title="Business and fleet solutions"
        subtitle={`Electric scooters on rent for delivery, gig and campus fleets in ${SITE.city}. Quotes come only from helloeveez (${SITE.origin}).`}
        crumb="Fleet"
      />
      <section className="mx-auto grid max-w-6xl items-start gap-10 px-4 py-16 lg:grid-cols-2">
        <div>
          <h2 className="text-3xl font-bold">Scooter on rent. Battery on swap.</h2>
          <p className="mt-4 text-slate-600">
            helloeveez supplies swap-ready two-wheelers in Bengaluru for quick commerce, food delivery, last-mile logistics
            and rider operators. Monthly rental or own-it after 200 days. Handover and service are through helloeveez in {SITE.city}.
          </p>
          <ul className="mt-6 grid gap-3">
            {[
              "Pilot a small batch on your Bengaluru routes",
              "Battery swapping on the helloeveez network",
              "Maintenance and roadside support from helloeveez",
              "Custom fleet pricing — no other city or brand footprint",
            ].map((item) => (
              <li key={item} className="rounded-xl bg-green-50 px-4 py-3">{item}</li>
            ))}
          </ul>
          <Photo src="/images/about-company.jpg" alt="helloeveez fleet" className="mt-8 h-56 rounded-[1.5rem]" />
        </div>
        <div>
          <h2 className="mb-4 text-2xl font-bold">Get a fleet quote</h2>
          <WhatsAppForm
            topic="fleet quote"
            extraFields={[
              { name: "Company", label: "Company", placeholder: "Company name" },
              { name: "Fleet size", label: "Fleet size", placeholder: "e.g. 10 scooters" },
              { name: "Plan", label: "Plan", placeholder: "Monthly rental or own-it" },
            ]}
          />
        </div>
      </section>
    </div>
  );
}
