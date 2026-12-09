import { AppLink as Link } from "@/components/AppLink";
import { BookImageCta } from "@/components/BookImageCta";
import { SiteImage } from "@/components/SiteImage";
import { Photo } from "@/components/Photo";
import { PlansSection } from "@/components/PlansGrid";
import { SITE } from "@/lib/site";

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
      <section className="relative isolate min-h-[520px] overflow-hidden text-white sm:min-h-[640px]">
        <SiteImage src="/images/charging.png" alt="Electric scooter charging" fill className="object-cover" priority />
        <div className="absolute inset-0 bg-gradient-to-r from-green-950/90 via-green-950/70 to-green-900/25" />
        <div className="relative mx-auto flex min-h-[520px] max-w-6xl items-center px-4 py-16 sm:min-h-[640px] sm:py-24">
          <div className="w-full max-w-xl">
            <p className="text-xs font-semibold uppercase tracking-[0.28em] text-lime-300 sm:text-sm">{SITE.name}</p>
            <h1 className="mt-4 text-3xl font-extrabold leading-[1.15] sm:text-5xl md:text-6xl">
              Ride today.
              <br />
              <span className="text-lime-300">And own it.</span>
            </h1>
            <p className="mt-5 text-base text-white/80 sm:text-lg">Smart mobility for a sustainable future.</p>
            <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-4">
              {features.map((item) => (
                <div key={item.title} className="rounded-2xl bg-white/12 p-3 backdrop-blur-md sm:p-4">
                  <h4 className="text-sm font-semibold sm:text-base">{item.title}</h4>
                  <p className="text-xs text-white/75 sm:text-sm">{item.text}</p>
                </div>
              ))}
            </div>
            <div className="mt-8 grid gap-3 sm:flex sm:flex-wrap">
              <BookImageCta className="w-full max-w-sm" label="Book your EV now" />
              <div className="flex flex-wrap gap-3">
                <Link href="/plans" className="btn-outline">
                  Explore plans
                </Link>
                <Link href="/store" className="btn-outline">
                  EV store
                </Link>
                <Link href="/app" className="btn-outline">
                  Android & iOS apps
                </Link>
                <Link href="/enquire" className="btn-outline">
                  Enquiry (no payment)
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="relative z-10 mx-auto -mt-10 max-w-6xl px-4">
        <div className="grid grid-cols-2 gap-3 rounded-3xl bg-white p-4 shadow-xl shadow-green-950/10 sm:gap-4 md:grid-cols-5">
          {floating.map((item) => (
            <article key={item.title} className="rounded-2xl px-3 py-4">
              <h3 className="font-semibold text-green-950">{item.title}</h3>
              <p className="mt-1 text-sm text-slate-500">{item.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-20">
        <p className="text-sm font-semibold uppercase tracking-widest text-green-600">How it works</p>
        <h2 className="mt-2 max-w-xl text-3xl font-bold sm:text-4xl">Rent. Ride. Swap. Continue your journey.</h2>
        <p className="mt-3 max-w-2xl text-slate-600">
          Experience seamless electric mobility with our smart EV rental and battery swapping ecosystem designed for everyday riders.
        </p>
        <div className="mt-12 grid items-center gap-10 lg:grid-cols-2">
            <Photo src="/images/charging.png" alt="EV bike" className="h-64 rounded-[2rem] sm:h-[420px]" />
          <div className="space-y-6">
            {[
              ["01", "Rent an EV bike", "Choose the EV bike that perfectly suits your daily travel, business or delivery requirements."],
              ["02", "Ride anywhere", "Ride freely across Bangalore for office commute, deliveries, shopping or personal travel."],
              ["03", "Swap your battery", "Visit any partner swapping station and replace your discharged battery with a fully charged one."],
              ["04", "Continue your journey", "Get back on the road in just a few minutes without waiting hours for charging."],
            ].map(([n, t, d]) => (
              <article key={n} className="flex gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-green-500 font-bold text-green-950">{n}</div>
                <div>
                  <h3 className="text-lg font-semibold">{t}</h3>
                  <p className="mt-1 text-sm text-slate-600">{d}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <PlansSection />

      <section className="bg-white py-16">
        <div className="mx-auto max-w-6xl px-4 text-center">
          <p className="text-sm font-semibold uppercase tracking-widest text-green-600">Business in {SITE.city}</p>
          <h2 className="mt-2 text-3xl font-bold sm:text-4xl">Fleet and store, only from helloeveez.com</h2>
          <p className="mx-auto mt-3 max-w-2xl text-slate-600">
            Delivery fleets, battery subscriptions for your own vehicle, spare parts and roadside support — all quoted and
            fulfilled by helloeveez in Bengaluru.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link href="/fleet" className="btn-green">Fleet quote</Link>
            <Link href="/store" className="rounded-full bg-green-950 px-6 py-3 font-semibold text-white">Shop scooters & parts</Link>
            <Link href="/service" className="rounded-full border border-green-700 px-6 py-3 font-semibold text-green-900">Service & roadside</Link>
          </div>
        </div>
      </section>

      <section className="bg-white py-16">
        <div className="mx-auto max-w-6xl px-4">
          <h2 className="text-3xl font-bold">Perfect for</h2>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 md:grid-cols-5">
            {[
              ["Delivery partners", "/images/why-ev.jpg"],
              ["Fleet operators", "/images/battery-network.png"],
              ["Businesses", "/images/about-company.jpg"],
              ["Students", "/images/why-us.jpg"],
              ["Office commuters", "/images/charging.png"],
            ].map(([item, src]) => (
              <article key={item} className="overflow-hidden rounded-2xl bg-green-50 shadow-sm">
                <Photo src={src} alt={item} className="h-28" />
                <p className="px-3 py-4 text-center font-medium text-green-950">{item}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-20">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <div>
            <p className="text-sm font-semibold uppercase tracking-widest text-green-600">Why battery swapping</p>
            <h2 className="mt-2 text-3xl font-bold sm:text-4xl">Charge less. Ride more.</h2>
            <p className="mt-4 text-slate-600">
              Battery swapping eliminates long charging times and keeps you moving throughout the day. Our multi-brand
              network of 100+ stations across Bangalore replaces a battery in about two minutes.
            </p>
            <div className="mt-8 grid grid-cols-3 gap-4">
              <div><p className="text-3xl font-bold text-green-700">100+</p><p className="text-sm text-slate-500">Swap stations</p></div>
              <div><p className="text-3xl font-bold text-green-700">24/7</p><p className="text-sm text-slate-500">Available</p></div>
              <div><p className="text-3xl font-bold text-green-700">2 min</p><p className="text-sm text-slate-500">Average swap</p></div>
            </div>
          </div>
          <Photo src="/images/battery-swap1.png" alt="Battery swap" className="h-64 rounded-[2rem] sm:h-[380px]" />
        </div>
      </section>

      <section className="bg-white py-20">
        <div className="mx-auto max-w-6xl px-4">
          <div className="grid items-center gap-12 lg:grid-cols-2">
            <div>
              <p className="text-sm font-semibold uppercase tracking-widest text-green-600">Battery swapping network</p>
              <h2 className="mt-2 text-3xl font-bold sm:text-4xl">Power your ride with multi-brand swapping</h2>
              <p className="mt-3 font-medium text-green-700">Ride without waiting</p>
              <p className="mt-4 text-slate-600">
                We have partnered with multiple energy companies across Bangalore to provide a fast, reliable battery-swapping
                network. With 100+ stations available across the city, you can replace your battery in minutes and continue
                your journey.
              </p>
              <Link href="/contact" className="btn-green mt-8">Find swap station</Link>
            </div>
            <Photo src="/images/battery-network.png" alt="Swap network" className="h-64 rounded-[2rem] sm:h-[380px]" />
          </div>
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {["100+ stations", "24/7 swapping", "Multi brand energy", "2 minute swap", "No charging wait", "Affordable plans", "Fleet ready", "Reliable supply"].map((item) => (
              <div key={item} className="rounded-2xl border border-green-100 bg-green-50/70 px-4 py-5 font-medium text-green-950">
                {item}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-20">
        <div className="grid overflow-hidden rounded-[2rem] bg-white shadow-lg lg:grid-cols-2">
          <Photo src="/images/earth.jpg" alt="Sustainable mobility" className="h-80 lg:h-auto" />
          <div className="p-8 lg:p-12">
            <p className="text-sm font-semibold uppercase tracking-widest text-green-600">About us</p>
            <h2 className="mt-2 text-3xl font-bold">Powering change. Driving the future.</h2>
            <p className="mt-4 text-slate-600">
              helloeveez is committed to revolutionizing urban mobility through affordable electric scooters,
              battery swapping technology and sustainable transport.
            </p>
            <div className="mt-8 grid grid-cols-2 gap-4">
              <div><p className="text-3xl font-bold">1000+</p><p className="text-sm text-slate-500">Happy riders</p></div>
              <div><p className="text-3xl font-bold">50+</p><p className="text-sm text-slate-500">Swap stations</p></div>
              <div><p className="text-3xl font-bold">0</p><p className="text-sm text-slate-500">Emission</p></div>
              <div><p className="text-3xl font-bold">100%</p><p className="text-sm text-slate-500">Satisfaction</p></div>
            </div>
            <Link href="/about" className="btn-green mt-8">Know more</Link>
          </div>
        </div>
      </section>

      <section className="relative isolate overflow-hidden py-20 text-center text-white">
        <SiteImage src="/images/environment.jpg" alt="" fill className="object-cover" />
        <div className="absolute inset-0 bg-green-950/75" />
        <div className="relative mx-auto max-w-3xl px-4">
          <h2 className="text-3xl font-bold sm:text-4xl">Ready to ride?</h2>
          <p className="mt-3 text-white/80">
            Join Bangalore’s smarter EV mobility network and enjoy uninterrupted rides with instant battery swapping.
          </p>
          <div className="mx-auto mt-8 grid max-w-md justify-items-center gap-4">
            <BookImageCta className="w-full" label="Book your EV today" />
            <Link href="/app" className="btn-outline">Download Android & iOS</Link>
          </div>
          <p className="mt-6 text-sm text-lime-200">Ride more • Swap faster • Earn better</p>
        </div>
      </section>
    </div>
  );
}
