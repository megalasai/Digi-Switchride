import { AppLink as Link } from "@/components/AppLink";
import { SiteImage } from "@/components/SiteImage";
import { SITE } from "@/lib/site";

export function Footer() {
  return (
    <>
      <div className="fixed bottom-4 right-3 z-40 flex flex-col gap-2 sm:bottom-5 sm:right-5">
        <a href={SITE.whatsapp} target="_blank" rel="noreferrer" className="rounded-full bg-[#25D366] px-3 py-2 text-xs font-semibold text-white shadow-lg sm:px-4 sm:text-sm">
          WhatsApp
        </a>
        <a href={`tel:${SITE.phoneTel}`} className="rounded-full bg-green-700 px-3 py-2 text-xs font-semibold text-white shadow-lg sm:px-4 sm:text-sm">
          Call now
        </a>
      </div>
      <footer className="bg-[#0f2a1c] text-white">
        <div className="mx-auto grid max-w-6xl gap-10 px-4 py-14 md:grid-cols-4">
          <div>
            <SiteImage src="/logo.png" alt="" width={64} height={64} className="mb-4 h-16 w-16 rounded-2xl bg-white object-contain p-1" />
            <p className="text-sm text-white/70">Smart Mobility. Sustainable Future.</p>
            <p className="mt-3 text-sm text-white/60">{SITE.origin}</p>
            <p className="text-sm text-white/60">Business and service area: {SITE.region}</p>
          </div>
          <div>
            <h3 className="mb-4 font-semibold">Quick links</h3>
            <ul className="space-y-2 text-sm text-white/75">
              <li><Link href="/">Home</Link></li>
              <li><Link href="/plans">Rent</Link></li>
              <li><Link href="/store">Store</Link></li>
              <li><Link href="/battery">Battery</Link></li>
              <li><Link href="/fleet">Fleet</Link></li>
              <li><Link href="/service">Service</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="mb-4 font-semibold">helloeveez</h3>
            <ul className="space-y-2 text-sm text-white/75">
              <li><Link href="/about">About</Link></li>
              <li><Link href="/why-ev">Why EV</Link></li>
              <li><Link href="/contact">Contact</Link></li>
              <li><Link href="/enquire">Enquiry (no payment)</Link></li>
              <li><Link href="/account">Account</Link></li>
              <li><Link href="/app">Download Android & iOS</Link></li>
              <li><Link href="/app#android">Android app</Link></li>
              <li><Link href="/app#ios">iOS app</Link></li>
            </ul>
          </div>
          <div className="text-sm text-white/75">
            <h3 className="mb-4 font-semibold text-white">Contact</h3>
            <p>{SITE.phoneDisplay}</p>
            <p>{SITE.email}</p>
            <p>{SITE.city}</p>
            <p>{SITE.hours}</p>
          </div>
        </div>
        <p className="border-t border-white/10 py-4 text-center text-xs text-white/50">© 2026 helloeveez · {SITE.origin}. All rights reserved.</p>
      </footer>
    </>
  );
}
