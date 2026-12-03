import type { Metadata } from "next";
import { AppLink as Link } from "@/components/AppLink";
import { PageBanner, Photo } from "@/components/Photo";
import { SITE } from "@/lib/site";

export const metadata: Metadata = { title: "About Us" };

const services = [
  ["EV bike rentals", "Daily, weekly, monthly and long-term electric bike rental solutions."],
  ["Fleet leasing", "Corporate EV fleet solutions for logistics, delivery and commercial businesses."],
  ["Vehicle refurbishment", "Professional restoration, repair, repainting and complete quality inspection."],
  ["Maintenance & service", "Preventive maintenance, diagnostics, repairs and emergency breakdown support."],
  ["Battery solutions", "Battery inspection, repair, replacement and battery health management."],
  ["Spare parts", "Supply of genuine EV spare parts and premium accessories."],
  ["Fleet operations", "Maintenance, inspection and operational support for OEMs and fleet owners."],
  ["Buy • Sell • Exchange", "Certified refurbished electric two-wheelers with quality assurance."],
];

export default function AboutPage() {
  return (
    <div>
      <PageBanner title="About helloeveez" subtitle="Driving the future with smart electric mobility solutions." crumb="About us" />
      <section className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-16 lg:grid-cols-2">
        <Photo src="/images/about-company.jpg" alt="helloeveez team and fleet" className="h-[380px] rounded-[2rem]" />
        <div>
          <p className="text-sm font-semibold uppercase tracking-widest text-green-600">Who we are</p>
          <h2 className="mt-2 text-4xl font-bold">Driving India’s electric mobility revolution</h2>
          <p className="mt-4 text-slate-600">
            helloeveez is a modern electric mobility company dedicated to making sustainable transportation affordable,
            accessible and reliable. We specialise in EV bike rentals, fleet management, refurbishment, maintenance and
            complete after-sales support for individuals, businesses, delivery partners and fleet operators in Bengaluru
            ({SITE.origin}).
          </p>
          <p className="mt-4 text-slate-600">
            Our mission is to accelerate EV adoption with high-quality services, innovative ownership models and dependable
            customer support.
          </p>
        </div>
      </section>
      <section className="bg-white py-16">
        <div className="mx-auto max-w-6xl px-4">
          <h2 className="text-3xl font-bold">Business activities</h2>
          <div className="mt-8 grid gap-4 md:grid-cols-4">
            {services.map(([title, text]) => (
              <article key={title} className="rounded-2xl border border-green-100 p-5">
                <h3 className="font-semibold">{title}</h3>
                <p className="mt-2 text-sm text-slate-600">{text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
      <section className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-16 lg:grid-cols-2">
        <div>
          <p className="text-sm font-semibold uppercase tracking-widest text-green-600">Why helloeveez</p>
          <h2 className="text-3xl font-bold">Your trusted electric mobility partner</h2>
          <ul className="mt-6 grid gap-3">
            {[
              "Affordable EV rental plans",
              "Certified refurbished electric vehicles",
              "Professional maintenance and repairs",
              "Corporate fleet management",
              "Genuine spare parts",
              "Customer-centric support",
            ].map((item) => (
              <li key={item} className="rounded-xl bg-green-50 px-4 py-3">{item}</li>
            ))}
          </ul>
          <Link href="/contact" className="btn-green mt-8">Contact us</Link>
        </div>
        <Photo src="/images/why-us.jpg" alt="Why choose Hello EV" className="h-[420px] rounded-[2rem]" />
      </section>
    </div>
  );
}
