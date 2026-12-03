import type { Metadata } from "next";
import { AppLink as Link } from "@/components/AppLink";
import { PageBanner, Photo } from "@/components/Photo";

export const metadata: Metadata = { title: "Why EV" };

export default function WhyEvPage() {
  return (
    <div>
      <PageBanner
        title="Why choose electric vehicles?"
        subtitle="Discover how electric mobility is transforming transportation with cleaner, smarter and more affordable solutions."
        crumb="Why EV"
      />
      <section className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-16 lg:grid-cols-2">
        <Photo src="/images/why-ev.jpg" alt="Electric vehicle" className="h-[380px] rounded-[2rem]" />
        <div>
          <p className="text-sm font-semibold uppercase tracking-widest text-green-600">The future is electric</p>
          <h2 className="mt-2 text-4xl font-bold">Drive smart. Save more. Protect nature.</h2>
          <p className="mt-4 text-slate-600">
            Electric vehicles produce zero tailpipe emissions, require less maintenance and offer significant savings on
            fuel and running costs. Choosing EV means investing in a cleaner future.
          </p>
          <Link href="/book" className="btn-green mt-8">Start your EV journey</Link>
        </div>
      </section>
      <section className="bg-white py-16">
        <div className="mx-auto max-w-6xl px-4">
          <h2 className="text-3xl font-bold">Why electric vehicles are better</h2>
          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {[
              ["Lower running cost", "Spend significantly less on charging compared to petrol or diesel."],
              ["Eco friendly", "Zero tailpipe emissions help reduce air pollution."],
              ["Low maintenance", "Fewer moving parts mean reduced servicing."],
              ["Silent ride", "Smooth, quiet and vibration-free driving."],
              ["Instant torque", "Quick acceleration for an enjoyable ride."],
              ["Sustainable future", "Support renewable energy and cleaner cities."],
            ].map(([title, text]) => (
              <article key={title} className="rounded-2xl border border-green-100 p-5">
                <h3 className="font-semibold">{title}</h3>
                <p className="mt-2 text-sm text-slate-600">{text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
      <section className="mx-auto max-w-6xl px-4 py-16">
        <h2 className="text-3xl font-bold">Electric vs petrol bike</h2>
        <div className="mt-6 overflow-x-auto rounded-2xl border border-green-100 bg-white">
          <table className="w-full text-left text-sm">
            <thead className="bg-green-950 text-white">
              <tr>
                <th className="px-4 py-3">Features</th>
                <th className="px-4 py-3">Electric bike</th>
                <th className="px-4 py-3">Petrol bike</th>
              </tr>
            </thead>
            <tbody>
              {[
                ["Fuel cost", "Very low", "High"],
                ["Maintenance", "Low", "High"],
                ["Noise", "Silent", "Loud"],
                ["Emissions", "Zero", "Produces pollution"],
                ["Performance", "Instant torque", "Gear dependent"],
                ["Environment", "Eco friendly", "Polluting"],
              ].map((row) => (
                <tr key={row[0]} className="border-t border-green-50">
                  {row.map((cell) => (
                    <td key={cell} className="px-4 py-3">{cell}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
      <section className="mx-auto grid max-w-6xl items-center gap-10 px-4 pb-16 lg:grid-cols-2">
        <div>
          <p className="text-sm font-semibold uppercase tracking-widest text-green-600">Go green</p>
          <h2 className="mt-2 text-3xl font-bold">Together we can build a cleaner future</h2>
          <p className="mt-4 text-slate-600">
            Every electric vehicle on the road helps reduce greenhouse gas emissions, improves air quality, and decreases
            dependence on fossil fuels.
          </p>
        </div>
        <Photo src="/images/environment.jpg" alt="Green environment" className="h-[320px] rounded-[2rem]" />
      </section>
    </div>
  );
}
