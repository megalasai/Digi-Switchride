import type { Metadata } from "next";
import { AppLink as Link } from "@/components/AppLink";
import { PageBanner, Photo } from "@/components/Photo";

export const metadata: Metadata = { title: "Our Solutions" };

export default function SolutionsPage() {
  return (
    <div>
      <PageBanner title="Complete electric mobility solutions" subtitle="Rental, fleet, battery swapping and after-sales under one roof." crumb="Solutions" />
      <section className="mx-auto max-w-6xl px-4 py-16">
        <div className="mb-12 overflow-hidden rounded-[2rem]">
          <Photo src="/images/battery-network.png" alt="helloeveez solutions" className="h-72" />
        </div>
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
        <div className="mt-16 grid items-center gap-10 lg:grid-cols-2">
          <Photo src="/images/battery-swap1.png" alt="Service process" className="h-[340px] rounded-[2rem]" />
          <div>
            <p className="text-sm font-semibold uppercase tracking-widest text-green-600">Process</p>
            <h2 className="mt-2 text-3xl font-bold">How our service works</h2>
            <div className="mt-6 space-y-4">
              {[
                ["Choose your service", "Select your required EV solution or rental package."],
                ["Book online", "Complete the form and Book & Pay. Questions: WhatsApp, call or Contact us."],
                ["Vehicle delivery", "Receive your EV or schedule a service appointment."],
                ["Ongoing support", "Enjoy continuous maintenance and customer support."],
              ].map(([title, text]) => (
                <article key={title} className="rounded-2xl border border-green-100 p-5">
                  <h3 className="font-semibold">{title}</h3>
                  <p className="mt-2 text-sm text-slate-600">{text}</p>
                </article>
              ))}
            </div>
            <Link href="/book" className="btn-green mt-8">Book online</Link>
          </div>
        </div>
      </section>
    </div>
  );
}
