import Link from "next/link";
import { BookForm } from "@/components/BookForm";

const features = [
  { title: "Affordable", text: "Daily payments" },
  { title: "Unlimited", text: "Battery swapping" },
  { title: "Free", text: "Maintenance" },
  { title: "Go green", text: "Zero emission" },
];

const floating = [
  { title: "Low cost ownership", text: "Save more with low running cost" },
  { title: "Reliable performance", text: "Built for everyday use" },
  { title: "Eco friendly", text: "Clean energy solution" },
  { title: "Easy ownership", text: "Own it in 200 days" },
  { title: "24/7 support", text: "We're always here" },
];

export default function HomePage() {
  return (
    <div>
      <section className="hero-mesh text-white">
        <div className="mx-auto grid max-w-6xl gap-10 px-4 py-20 md:grid-cols-2 md:items-center">
          <div>
            <p className="mb-3 text-sm uppercase tracking-[0.3em] text-lime-300">Hello EV Solutions</p>
            <h1 className="text-5xl font-semibold leading-tight md:text-6xl">
              Ride today.
              <br />
              <span className="text-lime-300">And own it.</span>
            </h1>
            <p className="mt-4 max-w-md text-lg text-white/75">Smart mobility for a sustainable future.</p>
            <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-4">
              {features.map((item) => (
                <div key={item.title} className="rounded-2xl bg-white/10 p-4 backdrop-blur">
                  <h4 className="font-semibold">{item.title}</h4>
                  <p className="text-sm text-white/70">{item.text}</p>
                </div>
              ))}
            </div>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/book" className="rounded-full bg-lime-400 px-6 py-3 font-semibold text-green-950">
                Book your EV now
              </Link>
              <Link href="/why-ev" className="rounded-full border border-white/30 px-6 py-3 font-semibold">
                Explore plans
              </Link>
            </div>
          </div>
          <div className="rounded-[2rem] border border-white/10 bg-white/10 p-6 backdrop-blur">
            <p className="mb-4 text-sm uppercase tracking-widest text-lime-200">Reserve a vehicle</p>
            <BookForm />
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-12">
        <div className="grid gap-4 md:grid-cols-5">
          {floating.map((item) => (
            <article key={item.title} className="rounded-2xl bg-white p-5 shadow-sm">
              <h3 className="font-semibold">{item.title}</h3>
              <p className="mt-1 text-sm text-slate-600">{item.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-16">
        <p className="text-sm font-semibold uppercase tracking-widest text-green-700">How it works</p>
        <h2 className="mt-2 max-w-xl text-4xl font-semibold">Rent. Ride. Swap. Continue your journey.</h2>
        <p className="mt-3 max-w-2xl text-slate-600">
          Experience seamless electric mobility with our smart EV rental and battery swapping ecosystem designed for everyday riders.
        </p>
        <div className="mt-10 grid gap-6 md:grid-cols-4">
          {[
            ["01", "Rent an EV bike", "Choose the EV bike that suits daily travel, business or delivery."],
            ["02", "Ride anywhere", "Ride freely across Bangalore for commute, deliveries or personal travel."],
            ["03", "Swap your battery", "Visit any partner station and replace a discharged battery in minutes."],
            ["04", "Continue your journey", "Get back on the road without waiting hours for charging."],
          ].map(([n, t, d]) => (
            <article key={n} className="rounded-3xl border border-green-100 bg-white p-6">
              <div className="text-3xl font-semibold text-green-700">{n}</div>
              <h3 className="mt-3 text-lg font-semibold">{t}</h3>
              <p className="mt-2 text-sm text-slate-600">{d}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="bg-white py-16">
        <div className="mx-auto max-w-6xl px-4">
          <h2 className="text-3xl font-semibold">Perfect for</h2>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 md:grid-cols-5">
            {["Delivery partners", "Fleet operators", "Businesses", "Students", "Office commuters"].map((item) => (
              <div key={item} className="rounded-2xl bg-green-50 px-4 py-6 text-center font-medium text-green-950">
                {item}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-16">
        <div className="grid gap-10 md:grid-cols-2 md:items-center">
          <div>
            <p className="text-sm font-semibold uppercase tracking-widest text-green-700">Why battery swapping</p>
            <h2 className="mt-2 text-4xl font-semibold">Charge less. Ride more.</h2>
            <p className="mt-4 text-slate-600">
              Battery swapping eliminates long charging times and keeps you moving throughout the day. Our multi-brand
              network of 100+ stations across Bangalore replaces a battery in about two minutes.
            </p>
            <div className="mt-8 grid grid-cols-3 gap-4">
              <div><p className="text-3xl font-semibold">100+</p><p className="text-sm text-slate-500">Swap stations</p></div>
              <div><p className="text-3xl font-semibold">24/7</p><p className="text-sm text-slate-500">Available</p></div>
              <div><p className="text-3xl font-semibold">2 min</p><p className="text-sm text-slate-500">Average swap</p></div>
            </div>
          </div>
          <div className="rounded-[2rem] bg-green-950 p-10 text-white">
            <p className="text-sm uppercase tracking-widest text-lime-300">Battery swapping network</p>
            <h3 className="mt-3 text-3xl font-semibold">Power your ride with multi-brand swapping</h3>
            <p className="mt-4 text-white/70">No charging. No downtime. Just swap and go.</p>
          </div>
        </div>
      </section>

      <section className="bg-green-950 py-16 text-center text-white">
        <h2 className="text-4xl font-semibold">Ready to ride?</h2>
        <p className="mx-auto mt-3 max-w-xl text-white/70">
          Join Bangalore’s smarter EV mobility network and enjoy uninterrupted rides with instant battery swapping.
        </p>
        <Link href="/book" className="mt-8 inline-block rounded-full bg-lime-400 px-8 py-3 font-semibold text-green-950">
          Book your EV today
        </Link>
        <p className="mt-6 text-sm text-lime-200">Ride more • Swap faster • Earn better</p>
      </section>
    </div>
  );
}
