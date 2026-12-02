import type { Metadata } from "next";
import { BookForm } from "@/components/BookForm";
import { SITE } from "@/lib/site";

export const metadata: Metadata = { title: "Contact Us" };

export default function ContactPage() {
  return (
    <div>
      <section className="hero-mesh py-16 text-white">
        <div className="mx-auto max-w-6xl px-4">
          <p className="text-sm text-white/70">Home / Contact</p>
          <h1 className="mt-3 text-4xl font-semibold">Contact us</h1>
          <p className="mt-2 text-white/75">Let’s talk about electric mobility.</p>
        </div>
      </section>
      <section className="mx-auto grid max-w-6xl gap-10 px-4 py-16 md:grid-cols-2">
        <div className="space-y-6">
          {[
            ["Office address", SITE.city],
            ["Phone number", SITE.phoneDisplay],
            ["Email address", SITE.email],
            ["Working hours", SITE.hours],
          ].map(([label, value]) => (
            <div key={label} className="rounded-2xl bg-white p-5">
              <p className="text-sm text-slate-500">{label}</p>
              <p className="mt-1 text-lg font-semibold">{value}</p>
            </div>
          ))}
        </div>
        <div>
          <h2 className="mb-4 text-2xl font-semibold">Send us a booking request</h2>
          <BookForm />
        </div>
      </section>
    </div>
  );
}
