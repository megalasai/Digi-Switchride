import type { Metadata } from "next";
import { BookForm } from "@/components/BookForm";
import { PageBanner, Photo } from "@/components/Photo";
import { SITE } from "@/lib/site";

export const metadata: Metadata = { title: "Contact Us" };

export default function ContactPage() {
  return (
    <div>
      <PageBanner title="Contact us" subtitle="Let’s talk about electric mobility." crumb="Contact" />
      <section className="mx-auto grid max-w-6xl gap-10 px-4 py-16 lg:grid-cols-2">
        <div>
          <Photo src="/images/about-company.jpg" alt="helloeveez office" className="mb-6 h-52 rounded-[1.5rem]" />
          <div className="grid gap-4 sm:grid-cols-2">
            {[
              ["Office address", SITE.city],
              ["Phone number", SITE.phoneDisplay],
              ["Email address", SITE.email],
              ["Working hours", SITE.hours],
            ].map(([label, value]) => (
              <div key={label} className="rounded-2xl bg-white p-5 shadow-sm">
                <p className="text-sm text-slate-500">{label}</p>
                <p className="mt-1 text-lg font-semibold">{value}</p>
              </div>
            ))}
          </div>
        </div>
        <div>
          <h2 className="mb-4 text-2xl font-bold">Send us a booking request</h2>
          <BookForm />
        </div>
      </section>
    </div>
  );
}
