import type { Metadata } from "next";
import Link from "next/link";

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
      <section className="hero-mesh py-16 text-white">
        <div className="mx-auto max-w-6xl px-4">
          <p className="text-sm text-white/70">Home / About us</p>
          <h1 className="mt-3 text-4xl font-semibold">About Hello EV</h1>
          <p className="mt-2 text-white/75">Driving the future with smart electric mobility solutions.</p>
        </div>
      </section>
      <section className="mx-auto max-w-6xl px-4 py-16">
        <p className="text-sm font-semibold uppercase tracking-widest text-green-700">Who we are</p>
        <h2 className="mt-2 text-4xl font-semibold">Driving India’s electric mobility revolution</h2>
        <p className="mt-4 max-w-3xl text-slate-600">
          HelloEVEZZ is a modern electric mobility company dedicated to making sustainable transportation affordable,
          accessible and reliable. We specialise in EV bike rentals, fleet management, refurbishment, maintenance and
          complete after-sales support for individuals, businesses, delivery partners and fleet operators across India.
        </p>
        <p className="mt-4 max-w-3xl text-slate-600">
          Our mission is to accelerate EV adoption with high-quality services, innovative ownership models and dependable
          customer support.
        </p>
      </section>
      <section className="bg-white py-16">
        <div className="mx-auto max-w-6xl px-4">
          <h2 className="text-3xl font-semibold">Business activities</h2>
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
      <section className="mx-auto max-w-6xl px-4 py-16">
        <h2 className="text-3xl font-semibold">Your trusted electric mobility partner</h2>
        <ul className="mt-6 grid gap-3 md:grid-cols-2">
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
        <Link href="/contact" className="mt-8 inline-block rounded-full bg-green-700 px-6 py-3 font-semibold text-white">
          Contact us
        </Link>
      </section>
    </div>
  );
}
