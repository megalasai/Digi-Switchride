import { SITE, asset, whatsappHref } from "@/lib/site";

export function androidDownloadHref() {
  return asset(SITE.androidApk);
}

export function iosDownloadHref() {
  if (SITE.iosAppUrl) return SITE.iosAppUrl;
  return whatsappHref("Hi Helloeveez, please send me the iOS app (TestFlight) for iPhone.");
}

function AndroidButton({ className }: { className?: string }) {
  return (
    <a href={androidDownloadHref()} download="helloeveez.apk" className={className}>
      Download Android
    </a>
  );
}

function IosButton({ className }: { className?: string }) {
  const href = iosDownloadHref();
  const store = Boolean(SITE.iosAppUrl);
  return (
    <a href={href} className={className} {...(store ? { target: "_blank", rel: "noreferrer" } : {})}>
      Download iOS
    </a>
  );
}

const greenBtn = "btn-green justify-center";
const outlineBtn =
  "inline-flex items-center justify-center rounded-full border border-green-800 px-6 py-3 font-semibold text-green-950 hover:bg-green-50";

export function GetTheApp({
  variant = "banner",
}: {
  variant?: "banner" | "cards" | "buttons";
}) {
  if (variant === "buttons") {
    return (
      <div className="flex flex-wrap gap-3">
        <AndroidButton className={greenBtn} />
        <IosButton className={outlineBtn} />
      </div>
    );
  }

  if (variant === "cards") {
    return (
      <div className="grid gap-6 md:grid-cols-2">
        <article id="android" className="rounded-3xl border border-green-100 bg-white p-8 text-left shadow-sm">
          <p className="text-sm font-semibold uppercase tracking-widest text-green-600">Android</p>
          <h3 className="mt-2 text-xl font-bold text-green-950">Helloeveez for Android</h3>
          <p className="mt-3 text-sm text-slate-600">
            Book rides, pay with UPI and manage your EV. After download, open the APK and allow install from this browser if asked.
          </p>
          <AndroidButton className={`${greenBtn} mt-6`} />
        </article>
        <article id="ios" className="rounded-3xl border border-green-100 bg-white p-8 text-left shadow-sm">
          <p className="text-sm font-semibold uppercase tracking-widest text-green-600">iPhone</p>
          <h3 className="mt-2 text-xl font-bold text-green-950">Helloeveez for iOS</h3>
          <p className="mt-3 text-sm text-slate-600">
            {SITE.iosAppUrl
              ? "Install from the App Store or TestFlight on your iPhone."
              : "Tap Download iOS to request the iPhone app. We will send a TestFlight install link you can open on your iPhone."}
          </p>
          <IosButton className={`${outlineBtn} mt-6`} />
        </article>
      </div>
    );
  }

  return (
    <div className="rounded-3xl border border-green-100 bg-green-50 p-5 text-center">
      <p className="text-sm font-semibold text-green-900">Book and ride in the Helloeveez app</p>
      <p className="mt-1 text-sm text-slate-600">Available for Android and iOS.</p>
      <div className="mt-4 flex flex-wrap justify-center gap-3">
        <AndroidButton className={greenBtn} />
        <IosButton className={outlineBtn} />
      </div>
    </div>
  );
}
