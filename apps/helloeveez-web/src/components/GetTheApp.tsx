"use client";

import { useState } from "react";
import {
  SITE,
  androidAppShareUrl,
  appLinksMessage,
  asset,
  iosAppShareUrl,
  pagePath,
  whatsappToNumberHref,
} from "@/lib/site";

export function androidDownloadHref() {
  return asset(SITE.androidApk);
}

export function iosDownloadHref() {
  if (/apps\.apple\.com|testflight\.apple\.com/i.test(SITE.iosAppUrl)) return SITE.iosAppUrl;
  return pagePath("/app");
}

function AndroidButton({ className }: { className?: string }) {
  return (
    <a href={androidDownloadHref()} download="helloeveez.apk" className={className}>
      Download Android
    </a>
  );
}

function IosButton({ className }: { className?: string }) {
  return (
    <a href={iosDownloadHref()} className={className} target="_blank" rel="noreferrer">
      Download iOS
    </a>
  );
}

const greenBtn = "btn-green justify-center";
const outlineBtn =
  "inline-flex items-center justify-center rounded-full border border-green-800 px-6 py-3 font-semibold text-green-950 hover:bg-green-50";

export function SendAppLinksWhatsApp() {
  const [phone, setPhone] = useState("");

  function send() {
    window.open(whatsappToNumberHref(phone, appLinksMessage()), "_blank", "noopener,noreferrer");
  }

  return (
    <div className="rounded-2xl border border-green-100 bg-white p-4 text-left">
      <p className="text-sm font-semibold text-green-950">Send Android and iOS links on WhatsApp</p>
      <p className="mt-1 text-xs text-slate-500">
        Enter a mobile number to open WhatsApp with both app links, or leave it blank and pick a chat.
      </p>
      <div className="mt-3 flex flex-col gap-2 sm:flex-row">
        <input
          type="tel"
          inputMode="tel"
          autoComplete="tel"
          placeholder="WhatsApp number"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") {
              e.preventDefault();
              send();
            }
          }}
          className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
        />
        <button type="button" onClick={send} className={`${greenBtn} shrink-0 whitespace-nowrap`}>
          Send on WhatsApp
        </button>
      </div>
    </div>
  );
}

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
      <div className="grid gap-6">
        <div className="grid gap-6 md:grid-cols-2">
          <article id="android" className="rounded-3xl border border-green-100 bg-white p-5 text-left shadow-sm sm:p-8">
            <p className="text-sm font-semibold uppercase tracking-widest text-green-600">Android</p>
            <h3 className="mt-2 text-xl font-bold text-green-950">Helloeveez for Android</h3>
            <p className="mt-3 text-sm font-semibold text-green-900">
              For Ride, please download the Helloeveez app and register your profile.
            </p>
            <p className="mt-2 text-sm text-slate-600">
              After download, open the APK and allow install from this browser if asked.
            </p>
            <p className="mt-2 break-all text-xs text-slate-500">{androidAppShareUrl()}</p>
            <AndroidButton className={`${greenBtn} mt-6`} />
          </article>
          <article id="ios" className="rounded-3xl border border-green-100 bg-white p-5 text-left shadow-sm sm:p-8">
            <p className="text-sm font-semibold uppercase tracking-widest text-green-600">iPhone</p>
            <h3 className="mt-2 text-xl font-bold text-green-950">Helloeveez for iOS</h3>
            <p className="mt-3 text-sm font-semibold text-green-900">
              For Ride, please download the Helloeveez app and register your profile.
            </p>
            <p className="mt-2 text-sm text-slate-600">
              Open the iOS link on iPhone. When the App Store listing is live, this button will open it.
            </p>
            <p className="mt-2 break-all text-xs text-slate-500">{iosAppShareUrl()}</p>
            <IosButton className={`${outlineBtn} mt-6`} />
          </article>
        </div>
        <SendAppLinksWhatsApp />
      </div>
    );
  }

  return (
    <div className="rounded-3xl border border-green-100 bg-green-50 p-4 text-center sm:p-5">
      <p className="text-sm font-semibold text-green-900">Book and ride in the Helloeveez app</p>
      <p className="mt-1 text-sm font-medium text-green-800">
        For Ride, please download the Helloeveez app and register your profile.
      </p>
      <p className="mt-1 text-sm text-slate-600">Download Android or iOS, or send both links on WhatsApp.</p>
      <div className="mt-4 grid gap-3 sm:flex sm:flex-wrap sm:justify-center">
        <AndroidButton className={greenBtn} />
        <IosButton className={outlineBtn} />
      </div>
      <div className="mt-4 text-left">
        <SendAppLinksWhatsApp />
      </div>
    </div>
  );
}
