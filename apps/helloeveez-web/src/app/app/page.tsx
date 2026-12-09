import type { Metadata } from "next";
import { PageBanner } from "@/components/Photo";
import { SITE, asset } from "@/lib/site";

export const metadata: Metadata = { title: "Download the Helloeveez app" };

export default function AppDownloadPage() {
  const apk = asset("/app/helloeveez.apk");
  return (
    <div>
      <PageBanner
        title="Helloeveez rider app"
        subtitle="Book, ride, pay with UPI and manage your EV from your Android phone."
        crumb="App"
      />
      <section className="mx-auto max-w-xl px-4 py-16 text-center">
        <h2 className="text-2xl font-bold">Get the Android app</h2>
        <p className="mt-3 text-slate-600">
          Install the Helloeveez APK on Android. After download, open the file and allow install from this browser if asked.
        </p>
        <a href={apk} download="helloeveez.apk" className="btn-green mt-8 inline-flex">
          Download Helloeveez app
        </a>
        <p className="mt-6 text-sm text-slate-500">
          Android only for now. Need help? WhatsApp or call {SITE.phoneDisplay}.
        </p>
      </section>
    </div>
  );
}
