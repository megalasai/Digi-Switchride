"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { SITE } from "@/lib/site";

const links = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About Us" },
  { href: "/solutions", label: "Our Solutions" },
  { href: "/why-ev", label: "Why EV" },
  { href: "/contact", label: "Contact Us" },
];

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-[#052e16]/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3">
        <Link href="/" className="flex items-center gap-3">
          <Image src="/logo.png" alt={SITE.name} width={48} height={48} className="h-12 w-12 rounded-full bg-white object-contain p-1" />
          <span className="hidden text-sm font-semibold tracking-wide text-white sm:block">{SITE.shortName}</span>
        </Link>
        <nav className="hidden items-center gap-6 md:flex">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`text-sm ${pathname === link.href ? "font-semibold text-lime-300" : "text-white/80 hover:text-white"}`}
            >
              {link.label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-3">
          <a href={`tel:${SITE.phoneTel}`} className="hidden rounded-full bg-white/10 px-3 py-2 text-xs text-white lg:inline">
            {SITE.phoneDisplay}
          </a>
          <Link href="/book" className="rounded-full bg-lime-400 px-4 py-2 text-sm font-semibold text-green-950 hover:bg-lime-300">
            Book EV
          </Link>
          <button type="button" className="text-white md:hidden" onClick={() => setOpen((v) => !v)} aria-label="Menu">
            {open ? "Close" : "Menu"}
          </button>
        </div>
      </div>
      {open ? (
        <div className="space-y-2 border-t border-white/10 px-4 py-4 md:hidden">
          {links.map((link) => (
            <Link key={link.href} href={link.href} className="block text-white" onClick={() => setOpen(false)}>
              {link.label}
            </Link>
          ))}
        </div>
      ) : null}
    </header>
  );
}
