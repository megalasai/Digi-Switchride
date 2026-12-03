import type { Metadata } from "next";
import { PageBanner, Photo } from "@/components/Photo";
import { WhatsAppForm } from "@/components/WhatsAppForm";
import { SITE } from "@/lib/site";

export const metadata: Metadata = { title: "Service & support" };

export default function ServicePage() {
  return (
    <div>
      <PageBanner
        title="Service & support"
        subtitle={`EV repairs, maintenance appointments and roadside assistance in ${SITE.city} from helloeveez.`}
        crumb="Service"
      />
      <section className="mx-auto max-w-6xl px-4 py-16">
        <div className="grid gap-5 md:grid-cols-3">
          {[
            ["EV repairs and maintenance", "Diagnostics, preventive service and genuine parts."],
            ["Service appointment booking", "Pick a slot; helloeveez confirms on WhatsApp."],
            ["Roadside assistance", "Call or WhatsApp for breakdown support in Bengaluru."],
          ].map(([title, text]) => (
            <article key={title} className="rounded-3xl bg-white p-6 shadow-sm">
              <h2 className="text-xl font-semibold">{title}</h2>
              <p className="mt-2 text-slate-600">{text}</p>
            </article>
          ))}
        </div>
      </section>
      <section className="mx-auto grid max-w-6xl gap-10 px-4 pb-16 lg:grid-cols-2">
        <Photo src="/images/why-ev.jpg" alt="helloeveez service" className="h-[360px] rounded-[2rem]" />
        <div>
          <h2 className="mb-4 text-2xl font-bold">Book a service appointment</h2>
          <WhatsAppForm
            topic="service appointment"
            extraFields={[
              { name: "Vehicle", label: "Vehicle", placeholder: "Registration / model" },
              { name: "Preferred time", label: "Preferred time", placeholder: "Date and time" },
            ]}
          />
          <a href={`tel:${SITE.phoneTel}`} className="mt-4 inline-flex font-semibold text-green-800">
            Roadside assistance: {SITE.phoneDisplay}
          </a>
        </div>
      </section>
    </div>
  );
}
