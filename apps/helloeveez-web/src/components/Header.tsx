"use client";

import { AppLink as Link } from "@/components/AppLink";
import { SiteImage } from "@/components/SiteImage";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { useCart } from "@/components/CartProvider";
import { SITE } from "@/lib/site";

const links = [
  { href: "/", label: "Home" },
  { href: "/plans", label: "Rent" },
  { href: "/store", label: "Store" },
  { href: "/battery", label: "Battery" },
  { href: "/fleet", label: "Fleet" },
  { href: "/service", label: "Service" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
  { href: "/enquire", label: "Enquiry" },
  { href: "/app", label: "Apps" },
];

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const { lines } = useCart();
  const count = lines.reduce((sum, line) => sum + line.qty, 0);

  return (
    <header className="sticky top-0 z-40 border-b border-slate-100 bg-white/95 shadow-sm backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-2 px-4 py-2 sm:gap-4 sm:py-3">
        <Link href="/" className="flex min-w-0 items-center gap-2 sm:gap-3">
          <SiteImage src="/logo.png" alt={SITE.name} width={52} height={52} className="h-10 w-10 object-contain sm:h-12 sm:w-12" />
          <span className="hidden truncate font-semibold text-green-900 sm:block">{SITE.shortName}</span>
        </Link>
        <nav className="hidden items-center gap-3 xl:flex xl:gap-5">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`text-sm font-medium ${pathname === link.href ? "text-green-600" : "text-slate-600 hover:text-green-700"}`}
            >
              {link.label}
            </Link>
          ))}
        </nav>
        <div className="flex shrink-0 items-center gap-2 sm:gap-3">
          <Link href="/cart" className="hidden text-sm font-semibold text-green-900 sm:inline">
            Cart{count ? ` (${count})` : ""}
          </Link>
          <a href={`tel:${SITE.phoneTel}`} className="hidden items-center rounded-full bg-green-500 px-4 py-2 text-sm font-semibold text-white xl:inline-flex">
            {SITE.phoneDisplay}
          </a>
          <Link href="/app" className="hidden text-sm font-semibold text-green-900 xl:inline">
            Get the app
          </Link>
          <Link href="/book" className="relative h-10 w-24 overflow-hidden rounded-full sm:h-11 sm:w-28">
            <SiteImage src="/images/scooter.png" alt="" width={112} height={44} className="h-full w-full object-cover" />
            <span className="absolute inset-0 flex items-center justify-center bg-green-950/55 text-xs font-bold text-white sm:text-sm">
              Book EV
            </span>
          </Link>
          <button type="button" className="px-1 font-medium text-green-900 xl:hidden" onClick={() => setOpen((v) => !v)}>
            {open ? "Close" : "Menu"}
          </button>
        </div>
      </div>
      {open ? (
        <div className="space-y-2 border-t border-slate-100 px-4 py-4 xl:hidden">
          {links.map((link) => (
            <Link key={link.href} href={link.href} className="block py-1 text-slate-700" onClick={() => setOpen(false)}>
              {link.label}
            </Link>
          ))}
          <Link href="/cart" className="block py-1 sm:hidden" onClick={() => setOpen(false)}>
            Cart{count ? ` (${count})` : ""}
          </Link>
          <Link href="/app" className="block py-1 font-semibold" onClick={() => setOpen(false)}>
            Get the app
          </Link>
        </div>
      ) : null}
    </header>
  );
}
