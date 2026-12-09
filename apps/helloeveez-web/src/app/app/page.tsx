import type { Metadata } from "next";
import { PageBanner } from "@/components/Photo";
import { GetTheApp } from "@/components/GetTheApp";
import { SITE } from "@/lib/site";

export const metadata: Metadata = { title: "Download the Helloeveez app" };

export default function AppDownloadPage() {
  return (
    <div>
      <PageBanner
        title="Helloeveez rider apps"
        subtitle="Download Helloeveez for Android or iOS. Book, ride, pay with UPI and manage your EV from your phone."
        crumb="Apps"
      />
      <section className="mx-auto max-w-4xl px-4 py-16">
        <h2 className="mb-8 text-center text-2xl font-bold">Download Android or iOS</h2>
        <GetTheApp variant="cards" />
        <p className="mt-8 text-center text-sm text-slate-500">
          Need help installing? WhatsApp or call {SITE.phoneDisplay}.
        </p>
      </section>
    </div>
  );
}
