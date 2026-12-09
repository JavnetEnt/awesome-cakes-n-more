"use client";

import { useState } from "react";
import Image from "next/image";
import { Menu, X, Phone } from "lucide-react";
import { BUSINESS_INFO } from "@/data/businessData";

const NAV_LINKS = [
  { label: "Cakes & Pastries", href: "#menu" },
  { label: "10-Week Training", href: "#training" },
  { label: "Surprise Events", href: "#surprises" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-blush-200 bg-white/95 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
       <a href="#" className="flex items-center gap-3.5">
          <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-2xl border-2 border-plum-900 bg-black shadow-sm">
           <Image
  src="/images/logo.png"
  alt={BUSINESS_INFO.name}
  fill
  sizes="80px"
  className="object-contain"
/>
          </div>
          <div>
            <span className="block font-[family-name:var(--font-display)] text-xl font-extrabold leading-tight text-plum-900">
              AWESOME
            </span>
            <span className="mt-0.5 inline-block rounded-full bg-plum-800 px-3 py-0.5 text-xs font-semibold text-white">
              Cakes &ldquo;N&rdquo; More
            </span>
          </div>
        </a>

        <nav className="hidden items-center gap-8 md:flex">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-semibold text-plum-950 transition hover:text-plum-700"
            >
              {link.label}
            </a>
          ))}
          <a
            href="#training"
            className="rounded-full bg-plum-900 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-plum-800"
          >
            Enroll for Jan 2027
          </a>
        </nav>

        <button
          onClick={() => setOpen(!open)}
          aria-label="Toggle Menu"
          className="rounded-lg p-2 text-plum-900 md:hidden"
        >
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {open && (
        <div className="border-t border-blush-200 bg-white px-4 py-4 md:hidden">
          <div className="flex flex-col space-y-3">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="rounded-lg px-3 py-2 text-base font-semibold text-plum-900 hover:bg-blush-100"
              >
                {link.label}
              </a>
            ))}
            <a
              href={`tel:${BUSINESS_INFO.primaryPhone}`}
              className="flex items-center justify-center gap-2 rounded-full bg-plum-900 px-4 py-2.5 text-sm font-semibold text-white"
            >
              <Phone className="h-4 w-4" /> Call {BUSINESS_INFO.primaryPhone}
            </a>
          </div>
        </div>
      )}
    </header>
  );
}