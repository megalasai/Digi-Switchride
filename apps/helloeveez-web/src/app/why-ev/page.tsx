import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = { title: "Why EV" };

export default function WhyEvPage() {
  return (
    <div>
      <section className="hero-mesh py-16 text-white">
        <div className="mx-auto max-w-6xl px-4">
          <p className="text-sm text-white/70">Home / Why EV</p>
          <h1 className="mt-3 text-4xl font-semibold">Why choose electric vehicles?</h1>
          <p className="mt-2 max-w-2xl text-white/75">
            Discover how electric mobility is transforming transportation with cleaner, smarter and more affordable solutions.
          </p>
        </div>
      </section>
      <section className="mx-auto max-w-6xl px-4 py-16">
        <p className="text-sm font-semibold uppercase tracking-widest text-green-700">The future is electric</p>
        <h2 className="mt-2 text-4xl font-semibold">Drive smart. Save more. Protect nature.</h2>
        <p className="mt-4 max-w-3xl text-slate-600">
          Electric vehicles produce zero tailpipe emissions, require less maintenance and offer significant savings on
          fuel and running costs. Choosing EV means investing in a cleaner future.
        </p>
        <div className="mt-10 grid gap-4 md:grid-cols-3">
          {[
            ["Lower running cost", "Spend significantly less on charging compared to petrol or diesel."],
            ["Eco friendly", "Zero tailpipe emissions help reduce air pollution."],
            ["Low maintenance", "Fewer moving parts mean reduced servicing."],
            ["Silent ride", "Smooth, quiet and vibration-free driving."],
            ["Instant torque", "Quick acceleration for an enjoyable ride."],
            ["Sustainable future", "Support renewable energy and cleaner cities."],
          ].map(([title, text]) => (
            <article key={title} className="rounded-2xl bg-white p-5 shadow-sm">
              <h3 className="font-semibold">{title}</h3>
              <p className="mt-2 text-sm text-slate-600">{text}</p>
            </article>
          ))}
        </div>
      </section>
      <section className="bg-white py-16">
        <div className="mx-auto max-w-6xl px-4">
          <h2 className="text-3xl font-semibold">Electric vs petrol bike</h2>
          <div className="mt-6 overflow-x-auto rounded-2xl border border-green-100">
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
        </div>
      </section>
      <section className="mx-auto max-w-6xl px-4 py-16">
        <h2 className="text-3xl font-semibold">Frequently asked questions</h2>
        <div className="mt-6 space-y-4">
          <div className="rounded-2xl bg-white p-5">
            <h3 className="font-semibold">How much can I save with an EV?</h3>
            <p className="mt-2 text-sm text-slate-600">Electric vehicles can reduce running costs by up to 70% compared to petrol bikes.</p>
          </div>
          <div className="rounded-2xl bg-white p-5">
            <h3 className="font-semibold">How long does charging take?</h3>
            <p className="mt-2 text-sm text-slate-600">Charging depends on the battery and charger. Battery swapping is an instant alternative.</p>
          </div>
          <div className="rounded-2xl bg-white p-5">
            <h3 className="font-semibold">Is EV maintenance expensive?</h3>
            <p className="mt-2 text-sm text-slate-600">No. EVs have fewer moving parts and generally require much less maintenance.</p>
          </div>
        </div>
        <Link href="/book" className="mt-8 inline-block rounded-full bg-green-700 px-6 py-3 font-semibold text-white">
          Book your EV today
        </Link>
      </section>
    </div>
  );
}
