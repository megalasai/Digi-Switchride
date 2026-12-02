import Image from "next/image";
import Link from "next/link";
import { SITE } from "@/lib/site";

export function Footer() {
  return (
    <>
      <div className="fixed bottom-5 right-5 z-40 flex flex-col gap-2">
        <a href={SITE.whatsapp} target="_blank" rel="noreferrer" className="rounded-full bg-green-500 px-4 py-2 text-sm font-semibold text-white shadow-lg">
          WhatsApp
        </a>
        <a href={`tel:${SITE.phoneTel}`} className="rounded-full bg-green-950 px-4 py-2 text-sm font-semibold text-white shadow-lg">
          Call now
        </a>
      </div>
      <footer className="bg-green-950 text-white">
        <div className="mx-auto grid max-w-6xl gap-8 px-4 py-12 md:grid-cols-4">
          <div>
            <Image src="/logo.png" alt="" width={56} height={56} className="mb-3 h-14 w-14 rounded-full bg-white object-contain p-1" />
            <p className="text-sm text-white/70">Smart Mobility. Sustainable Future.</p>
          </div>
          <div>
            <h3 className="mb-3 font-semibold">Quick links</h3>
            <ul className="space-y-2 text-sm text-white/80">
              <li><Link href="/">Home</Link></li>
              <li><Link href="/about">About</Link></li>
              <li><Link href="/why-ev">Why EV</Link></li>
              <li><Link href="/contact">Contact</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="mb-3 font-semibold">Solutions</h3>
            <ul className="space-y-2 text-sm text-white/80">
              <li>Battery swapping</li>
              <li>EV leasing</li>
              <li>Fleet</li>
            </ul>
          </div>
          <div className="text-sm text-white/80">
            <h3 className="mb-3 font-semibold text-white">Contact</h3>
            <p>{SITE.phoneDisplay}</p>
            <p>{SITE.email}</p>
            <p>{SITE.city}</p>
          </div>
        </div>
        <p className="border-t border-white/10 py-4 text-center text-xs text-white/50">© 2026 Hello EV Solutions. All rights reserved.</p>
      </footer>
    </>
  );
}
